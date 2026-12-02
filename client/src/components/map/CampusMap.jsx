import LeafletMap from './LeafletMap.jsx';

export { CAMPUS_CENTER } from './mapShared.jsx';

/**
 * The campus map. Always OpenStreetMap (via Leaflet), so the pins and the "Open in Google Maps" links
 * are built from the exact same latitude/longitude and always line up.
 */
export default function CampusMap(props) {
  return <LeafletMap {...props} />;
}
