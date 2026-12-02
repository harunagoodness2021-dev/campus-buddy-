import { renderToStaticMarkup } from 'react-dom/server';
import { metaFor } from '../../lib/categories.js';

// Approximate centre of the NSUK Keffi campus
export const CAMPUS_CENTER = [8.8423, 7.904];

const cache = new Map();

/** HTML for a round coloured category pin. Pins whose exact spot is unconfirmed get a dashed outline. */
export function pinHtml(category, selected, approximate = false) {
  const key = `${category}:${selected}:${approximate}`;
  if (!cache.has(key)) {
    const { color, Icon } = metaFor(category);
    const svg = renderToStaticMarkup(<Icon size={15} color="#ffffff" strokeWidth={2.6} />);
    cache.set(key, `<div class="cb-pin${selected ? ' is-selected' : ''}${approximate ? ' is-approx' : ''}" style="background:${color}">${svg}</div>`);
  }
  return cache.get(key);
}
