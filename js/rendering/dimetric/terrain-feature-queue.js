function countSetNeighbors(set, mapWidth, x, y) {
  let count = 0;
  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      if (!dx && !dy) continue;
      if (set.has(((y + dy) * mapWidth) + (x + dx))) count += 1;
    }
  }
  return count;
}

export function collectTerrainFeatures({ map, width, fog, visible, lodLevel, qualityProfile, featureDensityScale, minimalMountainThreshold, decalsEnabled, maxDecals, getCachedWorldFeatureSets, terrainNoise, resolveDimetricNatureVariant, sampleDimetricGroundDecal, resolveBiomeAt, constants }) {
  const { minX, minY, maxX, maxY } = visible;
  const effectiveMinimalMountainThreshold = Math.min(0.98, minimalMountainThreshold);
  const { forestSet, mountainSet, forestIndex, mountainIndex } = getCachedWorldFeatureSets(map);
  const featureMarginTiles = 8;
  const forestAnchors = forestIndex?.queryVisible?.(visible, 8)
    || (Array.isArray(map?.forests) ? map.forests : []);
  const mountainAnchors = mountainIndex?.queryVisible?.(visible, 8)
    || (Array.isArray(map?.mountains) ? map.mountains : []);
  const featureMinX = minX - featureMarginTiles;
  const featureMinY = minY - featureMarginTiles;
  const featureMaxX = maxX + featureMarginTiles;
  const featureMaxY = maxY + featureMarginTiles;
  const overviewForestCount = 0;
  const featureQueue = [];
  const largeMountainCells = new Set();
  let visibleForestCount = 0;
  let visibleMountainCount = 0;
  let decalCount = 0;
  const largeCellWidth = Math.max(1, Math.ceil(width / 2));
  for (const mountain of mountainAnchors) {
    const tx = Number(mountain?.x);
    const ty = Number(mountain?.y);
    if (!Number.isFinite(tx) || !Number.isFinite(ty)) continue;
    if (tx < featureMinX || tx > featureMaxX || ty < featureMinY || ty > featureMaxY) continue;
    const fogLevel = fog ? fog[(ty * width) + tx] : 2;
    if (fogLevel === 0) continue;
    const mNeighbors = countSetNeighbors(mountainSet, width, tx, ty);
    const largeCell = (Math.floor(ty / 2) * largeCellWidth) + Math.floor(tx / 2);
    const largeNoise = terrainNoise(tx * 0.53, ty * 0.47, 7811);
    const isLarge = mNeighbors >= 2 && largeNoise > 0.66 && !largeMountainCells.has(largeCell);
    let allowMountain = true;
    if (!isLarge && lodLevel === 'minimal') {
      const sparse = terrainNoise(tx * 0.61, ty * 0.57, 9961);
      if (sparse < effectiveMinimalMountainThreshold) allowMountain = false;
    }
    if (!allowMountain) continue;
    visibleMountainCount += 1;
    if (isLarge) {
      largeMountainCells.add(largeCell);
      featureQueue.push({
        type: 'mountain_large',
        tx,
        ty,
        fogLevel,
        variant: resolveDimetricNatureVariant({ kind: 'mountain_large', tx, ty, fogLevel }),
      });
    } else {
      featureQueue.push({
        type: 'mountain',
        tx,
        ty,
        fogLevel,
        variant: resolveDimetricNatureVariant({ kind: 'mountain', tx, ty, fogLevel }),
      });
    }
  }

  for (const forest of forestAnchors) {
    const tx = Number(forest?.x);
    const ty = Number(forest?.y);
    if (!Number.isFinite(tx) || !Number.isFinite(ty)) continue;
    if (tx < featureMinX || tx > featureMaxX || ty < featureMinY || ty > featureMaxY) continue;
    const forestDensity = Math.max(0, Math.min(1, Number(constants.WORLD?.FOREST_RENDER_DENSITY_MULT ?? 1)));
    if (forestDensity <= 0) continue;
    if (forestDensity < 1 && terrainNoise(tx * 0.73, ty * 0.91, 7717) > forestDensity) continue;
    const fogLevel = fog ? fog[(ty * width) + tx] : 2;
    if (fogLevel === 0) continue;
    visibleForestCount += 1;
    featureQueue.push({
      type: 'forest',
      tx,
      ty,
      fogLevel,
      variant: resolveDimetricNatureVariant({ kind: 'forest', tx, ty, fogLevel }),
    });
  }

  if (decalsEnabled) {
    for (let ty = minY; ty <= maxY && decalCount < maxDecals; ty += 1) {
      for (let tx = minX; tx <= maxX && decalCount < maxDecals; tx += 1) {
        const tileIndex = (ty * width) + tx;
        const fogLevel = fog ? fog[tileIndex] : 2;
        if (fogLevel === 0) continue;
        const hasMountain = mountainSet.has(tileIndex);
        const hasForest = forestSet.has(tileIndex);
        if (hasMountain || hasForest) continue;
        const biome = resolveBiomeAt(tx, ty);
        const decal = sampleDimetricGroundDecal({
          tx,
          ty,
          biome,
          fogLevel,
          lodLevel,
          qualityLevel: qualityProfile?.level,
          featureDensityScale,
          biomeIds: constants.BIOME,
        });
        if (!decal) continue;
        featureQueue.push({ type: 'ground_decal', tx, ty, fogLevel, decal });
        decalCount += 1;
      }
    }
  }

  return { featureQueue, overviewForestCount, visibleForestCount, visibleMountainCount };
}
