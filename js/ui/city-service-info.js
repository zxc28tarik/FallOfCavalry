import { getCityBuildingDef, listInfrastructureBuildingIds } from '../data/city-building-catalog.js';

// Service buttons and descriptions use actual recorded sources, not only catalogue claims.
export function getRecordedBuildingServices(cityState, parcelId, buildingId) {
  const parcel = cityState?.parcels?.find(p => p.id === parcelId);
  if (!parcel?.buildingIds?.includes(buildingId)) return [];
  const def = getCityBuildingDef(buildingId);
  return (def?.services || []).filter(id => {
    const service = cityState?.services?.[id];
    return service?.available === true &&
      service.sourceParcelIds?.includes(parcelId) &&
      service.sourceBuildingIds?.includes(buildingId);
  });
}

// A recorded installation is not a measurement of service quality or capacity.
export function getInfrastructureStatusRows(infrastructure) {
  const installed = Array.isArray(infrastructure?.installedBuildingIds)
    ? new Set(infrastructure.installedBuildingIds) : null;
  return listInfrastructureBuildingIds().map(id => ({
    id,
    name: getCityBuildingDef(id)?.name || id,
    status: installed === null ? 'unknown' : installed.has(id) ? 'recorded' : 'not-recorded',
  }));
}
