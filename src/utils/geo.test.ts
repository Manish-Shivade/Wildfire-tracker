import { describe, it, expect } from 'vitest';
import { getLatLng } from './geo';
import type { Geometry } from '../types';

const base = { magnitudeValue: null, magnitudeUnit: null, date: '2024-01-01T00:00:00Z' };

describe('getLatLng', () => {
  it('flips a Point from [lng, lat] to [lat, lng]', () => {
    const g: Geometry = { ...base, type: 'Point', coordinates: [-120, 38] };
    expect(getLatLng(g)).toEqual([38, -120]);
  });

  it('returns the centre of a Polygon outer ring', () => {
    const g: Geometry = {
      ...base,
      type: 'Polygon',
      coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10]]],
    };
    expect(getLatLng(g)).toEqual([5, 5]);
  });

  it('returns null for missing or empty geometry', () => {
    expect(getLatLng(undefined)).toBeNull();
    const g: Geometry = { ...base, type: 'Polygon', coordinates: [[]] };
    expect(getLatLng(g)).toBeNull();
  });
});
