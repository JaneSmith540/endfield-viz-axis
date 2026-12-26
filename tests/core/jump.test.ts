import assert from 'node:assert/strict'
import { test } from 'node:test'
import { jump } from '../../src/features/playback/jump.ts'
import type { Rotation } from '../../src/core/index.ts'

function cursor(...frames: number[]) {
  const rotation: Rotation = {
    version: 1, fps: 60,
    steps: frames.map((frame, i) => ({ id: String(i), frame, lane: i, key: '1', label: '战技' })),
  }
  const state = { rotation, frame: 0, seek: (frame: number) => { state.frame = frame } }
  return state
}

test('同帧算一步，向前向后都跳到相邻动作帧', () => {
  const state = cursor(0, 30, 30, 90)
  jump(state, 'next')
  assert.equal(state.frame, 30)
  jump(state, 'next')
  assert.equal(state.frame, 90)
  jump(state, 'previous')
  assert.equal(state.frame, 30)
})

test('空轴和边界停在原位', () => {
  for (const state of [cursor(), cursor(0)]) {
    jump(state, 'previous')
    jump(state, 'next')
    assert.equal(state.frame, 0)
  }
})
