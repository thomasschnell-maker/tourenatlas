import test from 'node:test';
import assert from 'node:assert/strict';
import { auditLine, indexWays } from '../../tools/audit-tours.mjs';

const way = (id, name, coordinates) => ({
  type: 'Feature',
  geometry: { type: 'LineString', coordinates },
  properties: { osm_id: id, name, highway: 'path', bicycle: 'no' }
});

test('same warning category merges two OSM ways but keeps only first osm reference', () => {
  const lat = 47;
  const a = way('101', 'Erster Weg', [[10.0000, lat], [10.0015, lat]]);
  const b = way('202', 'Zweiter Weg', [[10.0015, lat], [10.0030, lat]]);
  const result = auditLine([[10.0000, lat], [10.0030, lat]], indexWays([a, b]), 'bike');
  assert.equal(result.findings.length, 1);
  assert.equal(result.findings[0].key, 'radverbot');
  assert.ok(result.findings[0].m >= 200);
  assert.deepEqual(new Set(result.findings[0].names), new Set(['Erster Weg', 'Zweiter Weg']));
  assert.equal(result.findings[0].osm, 'way/101');
  assert.equal(result.findings[0].names.length, 2);
});

test('vertex-only raster index misses a long segment crossing the query cell', () => {
  const lat = 47;
  const sparse = way('303', 'Langer Weg', [[10.0000, lat], [10.0200, lat]]);
  const nearSparse = indexWays([sparse]);
  assert.equal(nearSparse(10.0100, lat).size, 0);

  const densified = way('303', 'Langer Weg', [[10.0000, lat], [10.0100, lat], [10.0200, lat]]);
  const nearDense = indexWays([densified]);
  assert.equal(nearDense(10.0100, lat).size, 1);
});
