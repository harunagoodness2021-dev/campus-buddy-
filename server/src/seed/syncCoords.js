// Usage: npm run sync:coords            (updates buildings that nobody edited in the Admin page)
//        npm run sync:coords -- --force (overwrites the coordinates of every seeded building)
import mongoose from 'mongoose';
import { config } from '../config.js';
import { syncSeedCoordinates } from './coords.js';

const force = process.argv.includes('--force');

try {
  await mongoose.connect(config.mongoUri);
  const changed = await syncSeedCoordinates({ force });
  console.log(changed ? `Updated coordinates for ${changed} building(s).` : 'Coordinates were already up to date.');
} catch (err) {
  console.error('Sync failed:', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
