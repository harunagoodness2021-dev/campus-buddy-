// Walking directions from an OSRM-compatible service.
// Default: the public OpenStreetMap Germany foot router. It is free but has fair-use limits -
// for production, host your own OSRM or use a commercial routing API and set VITE_ROUTING_URL.
const ROUTING_URL =
  import.meta.env.VITE_ROUTING_URL || 'https://routing.openstreetmap.de/routed-foot/route/v1/foot';

const WALKING_METRES_PER_MINUTE = 80;

/** from / to are [lat, lng]. Resolves to { coords: [[lat, lng], ...], distance (m), minutes }. */
export async function fetchWalkingRoute(from, to) {
  const url = `${ROUTING_URL}/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`;

  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Could not reach the routing service. Check your connection.');
  }
  if (!res.ok) throw new Error('Could not calculate a route right now. Please try again.');

  const data = await res.json();
  const route = data.routes?.[0];
  if (data.code !== 'Ok' || !route) throw new Error('No walking route was found to that place.');

  const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);

  // The router snaps both points to the nearest mapped path. If the building's saved coordinates are off,
  // or OpenStreetMap has no footpath nearby, the snapped point can be far from where we asked for.
  // `gaps` (metres) tells the UI how far, and `links` are the dashed connectors drawn to bridge the gap.
  const [wFrom, wTo] = data.waypoints || [];
  const gaps = { from: wFrom?.distance ?? 0, to: wTo?.distance ?? 0 };
  const links = [];
  if (coords.length) {
    if (gaps.from > 5) links.push([from, coords[0]]);
    if (gaps.to > 5) links.push([coords[coords.length - 1], to]);
  }

  return {
    coords,
    links,
    gaps,
    distance: route.distance + gaps.from + gaps.to,
    minutes: Math.max(1, Math.round((route.distance + gaps.from + gaps.to) / WALKING_METRES_PER_MINUTE)),
  };
}

/** Promise wrapper around the browser geolocation API. Resolves to [lat, lng]. */
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve([pos.coords.latitude, pos.coords.longitude]),
      (err) => reject(new Error(err.message || 'Could not get your location.')),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  });
}

const AREA = 'Nasarawa State University, Keffi, Nigeria';

const COORDS = /^-?\d{1,3}(\.\d+)?\s*,\s*-?\d{1,3}(\.\d+)?$/;

/**
 * What Google Maps is asked to find. In order of preference:
 *  1. building.googleName, set in Admin. It can be the spot's coordinates copied from Google Maps
 *     (like 8.842429, 7.906024) or the exact name Google shows for the place.
 *  2. the building's own name plus the university and town.
 * Coordinates are used exactly as given, so Google cannot match a different place with a similar name.
 */
function searchText(building) {
  const custom = (building.googleName || '').trim();
  if (custom) {
    if (COORDS.test(custom)) return custom.replace(/\s+/g, '');
    return /keffi|nasarawa/i.test(custom) ? custom : `${custom}, Keffi, Nigeria`;
  }
  const name = (building.name || '').trim();
  const hasUni = /nsuk|nasarawa state university/i.test(name);
  return hasUni ? `${name}, Keffi, Nasarawa State, Nigeria` : `${name}, ${AREA}`;
}

/**
 * Opens Google Maps with a SEARCH for the building by name (not by coordinates),
 * so Google shows its own pin, photos and details for that place.
 */
export function googleMapsUrl(building) {
  const params = new URLSearchParams({ api: '1', query: searchText(building) });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * Google Maps walking directions to the building, found by name.
 * Without `origin`, Google starts from the person's current location. origin is [lat, lng].
 */
export function googleDirectionsUrl(building, origin = null, travelmode = 'walking') {
  const params = new URLSearchParams({
    api: '1',
    destination: searchText(building),
    travelmode,
  });
  if (origin) params.set('origin', `${Number(origin[0]).toFixed(6)},${Number(origin[1]).toFixed(6)}`);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
