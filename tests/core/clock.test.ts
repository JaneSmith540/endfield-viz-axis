import assert from 'node:assert/strict'
import { test } from 'node:test'
import { advance } from '../../src/core/clock.ts'

const playing = { frame: 0, start: 0 }

test('暂停按实际时间定位，继续时不计入暂停时间', () => {
  const paused = advance(playing, 'toggle', 500, 60, 120)
  assert.deepEqual(paused, { frame: 30, start: null })
  const resumed = advance(paused, 'toggle', 5000, 60, 120)
  assert.equal(advance(resumed, 'tick', 5500, 60, 120).frame, 60)
})

test('定位暂停并限制帧号，末帧重播从零开始', () => {
  assert.deepEqual(advance(playing, { seek: -1 }, 100, 60, 120), { frame: 0, start: null })
  const end = advance(playing, 'tick', 3000, 60, 120)
  assert.deepEqual(end, { frame: 120, start: null })
  assert.deepEqual(advance(playing, { seek: 200 }, 100, 60, 120), end)
  assert.deepEqual(advance(end, 'toggle', 4000, 60, 120), { frame: 0, start: 4000 })
})
