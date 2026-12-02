import { Building } from '../models/Building.js';
import { buildings } from './data.js';

/**
 * Copies lat / lng / approximate from seed/data.js onto the buildings already in the database (matched by name),
 * so corrected coordinates show up on the map without wiping tasks, chats or other data.
 *
 * By default it only touches buildings nobody has edited since they were seeded (createdAt === updatedAt),
 * so a location an admin fixed in the Admin page is never overwritten. Pass { force: true } to overwrite everything.
 * Buildings that exist in data.js but not yet in the database are added.
 * Updates write straight to the collection so they do not count as an "edit" themselves.
 * Returns how many buildings were changed or added.
 */
export async function syncSeedCoordinates({ force = false } = {}) {
  let changed = 0;
  for (const b of buildings) {
    if (!(await Building.exists({ name: b.name }))) {
      await Building.create(b);
      changed += 1;
      continue;
    }
    const filter = { name: b.name };
    if (!force) filter.$expr = { $eq: ['$createdAt', '$updatedAt'] };
    const res = await Building.collection.updateOne(filter, {
      $set: { lat: b.lat, lng: b.lng, approximate: Boolean(b.approximate) },
    });
    changed += res.modifiedCount;
  }
  return changed;
}
