import { test } from 'node:test'
import assert from 'node:assert/strict'
import { board } from './board.ts'
import { initial } from './rules.ts'
import { cases } from './content.ts'

test('a player must ask to compare the post-weather totals', () => {
  const s = initial(cases[0]!)
  assert.doesNotMatch(board(s), /class="projection"/)
  assert.equal(board(s, undefined, true).match(/class="projection"/g)?.length, 4)
  assert.doesNotMatch(board(s, undefined, false), /class="projection"/)
})
