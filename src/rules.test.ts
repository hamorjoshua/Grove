import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line } from './content.ts'
import { initial, apply, legal, type State } from './rules.ts'
test('clover matures two seasons later, before work and frost', () => {
  const s = initial({ ...guide, start: [6, 7, 7], weather: [3, 3, 3] })
  const a = apply(s, 3),
    b = apply(a, 3),
    c = apply(b, 0)
  assert.deepEqual(a.stores, [5, 6, 6])
  assert.deepEqual(b.stores, [4, 5, 5])
  assert.deepEqual(c.stores, [8, 4, 5])
  assert.deepEqual(c.seeds, [4])
})
test('canopy planted this season protects water, capped before weather', () => {
  const s = initial({ ...guide, start: [6, 5, 4], weather: [0] })
  assert.deepEqual(apply(s, 2).stores, [3, 5, 8])
  const full: State = { ...s, stores: [12, 10, 7] }
  assert.deepEqual(apply(full, 0).stores, [9, 9, 7])
})
test('exhaustion and final shortfalls lose, sowing closes after 18', () => {
  const empty = initial({ ...guide, start: [3, 6, 2], weather: [0] })
  assert.equal(apply(empty, 3).status, 'lost')
  const s = line.slice(0, 18).reduce(apply, initial(guide))
  assert.ok(!legal(s).includes(3))
  const strict = { ...s, c: { ...s.c, goal: [12, 12, 12] as [number, number, number] } }
  assert.equal(line.slice(18).reduce(apply, strict).status, 'lost')
})
