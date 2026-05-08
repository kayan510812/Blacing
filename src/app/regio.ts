// Nederlandse regio's op basis van latitude
export const REGIONS = {
  north: {
    minLatitude: 52.5,
    maxLatitude: 53.5,
    centerLatitude: 53.0,
    centerLongitude: 5.8,
    identifier: 'noord',
    color: '❄️',
  },
  middle: {
    minLatitude: 51.8,
    maxLatitude: 52.5,
    centerLatitude: 52.1,
    centerLongitude: 5.2,
    identifier: 'midden',
    color: '🔷',
  },
  south: {
    minLatitude: 50.75,
    maxLatitude: 51.8,
    centerLatitude: 51.3,
    centerLongitude: 5.8,
    identifier: 'zuid',
    color: '☀️',
  },
};

// Functie om regio te bepalen op basis van latitude
export function getRegionArea(latitude: number): string {
  if (latitude >= REGIONS.north.minLatitude && latitude <= REGIONS.north.maxLatitude) {
    return REGIONS.north.identifier;
  }
  if (latitude >= REGIONS.middle.minLatitude && latitude <= REGIONS.middle.maxLatitude) {
    return REGIONS.middle.identifier;
  }
  if (latitude >= REGIONS.south.minLatitude && latitude <= REGIONS.south.maxLatitude) {
    return REGIONS.south.identifier;
  }
  return 'onbekend';
}
