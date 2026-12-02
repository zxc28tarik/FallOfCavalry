export function renderTerrainBasePass(ctx, camera, options, terrainStyleProfile) {
  const { map, width, height, fog, terrainCache, terrainMaxCacheBytes, terrainChunkBuildLimit, terrainChunkSize, groundSpriteVariants, baseBiomeLayer, qualityProfile, visible, view, timeMs, resolveBiomeAt, resolvePoliticalOwnerAt, constants, worldToScreen, drawScreenDiamond, factionData, renderDimetricWaterShimmer } = options;
  const { minX, minY, maxX, maxY } = visible;
  {
    const configuredBaseBiomeLayer = baseBiomeLayer?.configure?.({
      map,
      mapWidth: width,
      mapHeight: height,
      resolveBiomeAt,
      groundStylePreset: terrainStyleProfile,
      groundSpriteVariants: groundSpriteVariants || null,
    });

    terrainCache.configure({
      map,
      tileW: view.config.tileW,
      tileH: view.config.tileH,
      chunkSize: Number(terrainChunkSize) || Number(constants.DIMETRIC?.TERRAIN_CHUNK_SIZE) || 16,
      groundStylePreset: terrainStyleProfile,
      groundSpriteVariants: groundSpriteVariants || null,
      maxCacheBytes: Math.max(1, Math.floor(Number(terrainMaxCacheBytes)
        || Number(constants.DIMETRIC?.TERRAIN_MAX_CACHE_BYTES)
        || (96 * 1024 * 1024))),
    });

    const chunkSize = terrainCache.chunkSize;
    const minChunkX = Math.floor(minX / chunkSize);
    const minChunkY = Math.floor(minY / chunkSize);
    const maxChunkX = Math.floor(maxX / chunkSize);
    const maxChunkY = Math.floor(maxY / chunkSize);
    const visibleChunkKeys = new Set();
    for (let cy = minChunkY; cy <= maxChunkY; cy += 1) {
      for (let cx = minChunkX; cx <= maxChunkX; cx += 1) {
        visibleChunkKeys.add(`${cx},${cy}`);
      }
    }
    terrainCache.beginFrame?.({
      visibleKeys: visibleChunkKeys,
      frameBuildLimit: Math.max(1, Math.min(4, Math.floor(Number(terrainChunkBuildLimit) || 4))),
    });

    const chunkDraws = [];
    const missingChunkBounds = [];
    for (let cy = minChunkY; cy <= maxChunkY; cy += 1) {
      for (let cx = minChunkX; cx <= maxChunkX; cx += 1) {
        const chunk = terrainCache.getChunk({
          chunkX: cx,
          chunkY: cy,
          mapWidth: width,
          mapHeight: height,
          resolveBiomeAt,
        });
        if (chunk?.canvas) {
          chunkDraws.push(chunk);
          continue;
        }
        const chunkMinX = Math.max(minX, cx * chunkSize);
        const chunkMinY = Math.max(minY, cy * chunkSize);
        const chunkMaxX = Math.min(maxX, (cx * chunkSize) + chunkSize - 1);
        const chunkMaxY = Math.min(maxY, (cy * chunkSize) + chunkSize - 1);
        if (chunkMaxX >= chunkMinX && chunkMaxY >= chunkMinY) {
          missingChunkBounds.push({
            minX: chunkMinX,
            minY: chunkMinY,
            maxX: chunkMaxX,
            maxY: chunkMaxY,
          });
        }
      }
    }

    for (const missingVisible of missingChunkBounds) {
      configuredBaseBiomeLayer?.drawVisible?.(ctx, camera, {
        visible: missingVisible,
        view,
        worldToScreen,
      });
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (const chunk of chunkDraws) {
      const worldX = chunk.baseX + view.config.originX;
      const worldY = chunk.baseY + view.config.originY;
      const screenX = (worldX - camera.x) * camera.zoom;
      const screenY = (worldY - camera.y) * camera.zoom;
      const drawW = chunk.width * camera.zoom;
      const drawH = chunk.height * camera.zoom;
      if (drawW <= 0 || drawH <= 0) continue;
      ctx.drawImage(chunk.canvas, screenX, screenY, drawW, drawH);
    }
    ctx.restore();
  }

  if (constants.DIMETRIC?.POLITICAL_TINT_ENABLED === true && typeof resolvePoliticalOwnerAt === 'function') {
    ctx.save();
    const halfW = view.config.tileW * camera.zoom * 0.5;
    const halfH = view.config.tileH * camera.zoom * 0.5;
    for (let ty = minY; ty <= maxY; ty += 1) {
      for (let tx = minX; tx <= maxX; tx += 1) {
        const owner = resolvePoliticalOwnerAt(tx, ty);
        if (!owner) continue;
        const factionColors = typeof factionData === 'function' ? factionData(owner) : null;
        const color = Array.isArray(factionColors) ? factionColors[0] : null;
        if (!color) continue;
        const c = worldToScreen(tx, ty, camera, view.config, 0);
        drawScreenDiamond(ctx, c.x, c.y, halfW, halfH);
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.16;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  if (constants.DIMETRIC?.WATER_SHIMMER_ENABLED !== false) {
    renderDimetricWaterShimmer(ctx, camera, view.config, {
      minX,
      minY,
      maxX,
      maxY,
      width,
      height,
      resolveBiomeAt,
      fog,
      qualityProfile,
      timeMs,
    });
  }

  const riverBands = options.createRiverBands(camera.zoom);
  const roadBands = options.createRoadBands(camera.zoom);
  const projectPoint = (tx, ty) => worldToScreen(tx, ty, camera, view.config, 0);
  const drawProjectedPath = (path, bands, boundsPadding = 2) => {
    if (!options.pathIntersectsTileBounds(path, visible, boundsPadding)) return;
    const points = options.projectTilePath(path, projectPoint);
    if (points.length < 2) return;
    options.drawPolylineBands(ctx, points, bands);
  };

  (map.rivers || []).forEach((river) => {
    drawProjectedPath(river, riverBands, 4);
  });

  (map.roads || []).forEach((road) => {
    drawProjectedPath(road?.path, roadBands, 3);
  });

  (map.crossings || []).forEach((crossing) => {
    const tx = Number(crossing?.x);
    const ty = Number(crossing?.y);
    if (!Number.isFinite(tx) || !Number.isFinite(ty)) return;
    if (tx < (minX - 1) || tx > (maxX + 1) || ty < (minY - 1) || ty > (maxY + 1)) return;
    const point = projectPoint(tx, ty);
    options.drawCrossingMarker(ctx, {
      x: point.x,
      y: point.y,
      tileW: view.config.tileW,
      tileH: view.config.tileH,
      zoom: camera.zoom,
    });
  });

  const halfW = view.config.tileW * camera.zoom * 0.5;
  const halfH = view.config.tileH * camera.zoom * 0.5;
  const strongholdFog = terrainStyleProfile === 'stronghold';
  const fogHiddenAlpha = strongholdFog ? 0.46 : 0.92;
  const fogDiscoveredAlpha = strongholdFog ? 0.24 : 0.48;
  if (fog) {
    for (let ty = minY; ty <= maxY; ty += 1) {
      for (let tx = minX; tx <= maxX; tx += 1) {
        const fogLevel = fog[ty * width + tx];
        if (fogLevel > 1) continue;
        const c = worldToScreen(tx, ty, camera, view.config, 0);
        drawScreenDiamond(ctx, c.x, c.y, halfW, halfH);
        ctx.fillStyle = fogLevel === 0
          ? `rgba(0,0,0,${fogHiddenAlpha.toFixed(2)})`
          : `rgba(0,0,0,${fogDiscoveredAlpha.toFixed(2)})`;
        ctx.fill();
      }
    }
  }
}
