import mongoose from 'mongoose';

export const BUILDING_CATEGORIES = [
  'faculty',
  'library',
  'admin',
  'medical',
  'hostel',
  'sports',
  'food',
  'worship',
  'other',
];

const buildingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    category: { type: String, enum: BUILDING_CATEGORIES, required: true, index: true },
    description: { type: String, default: '' },
    lat: { type: Number, required: true, min: -90, max: 90 },
    lng: { type: Number, required: true, min: -180, max: 180 },
    // true while the exact spot is not confirmed; the map then shows an "approximate location" note
    approximate: { type: Boolean, default: false },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    image: { type: String, default: '' },
    hours: { type: String, default: '' },
    facilities: { type: [String], default: [] },
    // Other names people use for this place, used by search and the chatbot ("library", "sick bay"...)
    aliases: { type: [String], default: [] },
    // Optional: where Get Directions sends Google Maps. Coordinates copied from Google Maps ("8.842429, 7.906024") or the name exactly as Google shows it. Empty = search by the building name.
    googleName: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

buildingSchema.index({ name: 'text', description: 'text', aliases: 'text' });

export const Building = mongoose.model('Building', buildingSchema);
