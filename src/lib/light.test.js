import { expect, test } from 'vitest';
import { lightAt, moonPhase } from './light.js';
const all = Array.from({ length: 1440 }, (_, m) => lightAt(m / 60)), KEYS = ['zen', 'mid', 'hor', 'cl', 'cs', 'mul', 'sunC'];
test('every minute of the day has valid colors', () => { for (const l of all) for (const k of KEYS) for (const v of l[k]) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); } });
test('light never jumps from one minute to the next, midnight included', () => { all.forEach((l, i) => { const n = all[(i + 1) % 1440]; for (const k of KEYS) l[k].forEach((v, j) => expect(Math.abs(v - n[k][j])).toBeLessThan(0.03)); expect(Math.abs(l.night - n.night)).toBeLessThan(0.03); }); });
test('noon is day and midnight is night', () => { expect(lightAt(12).night).toBe(0); expect(lightAt(0).night).toBe(1); });
test('the moon matches known full and new moons', () => { expect(Math.abs(moonPhase(new Date('2026-12-24T01:28:00Z')) - 0.5)).toBeLessThan(0.04); const n = moonPhase(new Date('2026-12-09T00:52:00Z')); expect(Math.min(n, 1 - n)).toBeLessThan(0.04); });
