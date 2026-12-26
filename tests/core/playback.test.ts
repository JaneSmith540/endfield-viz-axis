import assert from 'node:assert/strict'
import { test } from 'node:test'
import { advance, initialPlayback } from '../../src/features/playback/playback.ts'

function axis(...frames: number[]) {
  return initialPlayback({
    version: 1, fps: 60,
    steps: frames.map((frame, i) => ({ id: String(i), frame, lane: 0, key: '1', label: '战技' })),
  })
}

test('空轴保留两秒刻度，播放和跳步不推进', () => {
  const empty = axis()
  assert.equal(empty.end, 120)
  for (const action of ['play', 'previous', 'next'] as const) {
    assert.deepEqual(advance(empty, action, 0), empty)
  }
})

test('换轴后按时间排序，同帧保序且只跳一次', () => {
  const state = axis(90, 0, 30, 30)
  assert.equal(state.end, 240)
  assert.deepEqual(state.rotation.steps.map(s => s.id), ['1', '2', '3', '0'])
  const first = advance(state, 'next', 0)
  const second = advance(first, 'next', 0)
  assert.equal(first.frame, 30)
  assert.equal(second.frame, 90)
  assert.equal(advance(second, 'previous', 0).frame, 30)
})

test('按经过时间推进，暂停期间不计时', () => {
  const playing = advance(axis(0, 90), 'play', 100)
  const paused = advance(playing, 'pause', 600)
  assert.equal(paused.frame, 30)
  assert.equal(advance(paused, 'tick', 5000).frame, 30)
  const resumed = advance(paused, 'play', 5000)
  assert.equal(advance(resumed, 'tick', 6000).frame, 90)
  assert.equal(advance(resumed, 'previous', 6100).frame, 90)
})

test('定位会暂停，帧号限制在播放区间', () => {
  const state = advance(axis(0, 90), 'play', 0)
  const paused = advance(state, { seek: 90 }, 500)
  assert.equal(paused.frame, 90)
  assert.equal(paused.clock, null)
  assert.equal(advance(paused, { seek: -1 }, 500).frame, 0)
  assert.equal(advance(paused, { seek: 999 }, 500).frame, state.end)
})

test('到末帧后停止，重播和重置都从零开始', () => {
  const initial = axis(0)
  const ended = advance(advance(initial, 'play', 0), 'tick', 3000)
  assert.equal(ended.frame, initial.end)
  assert.equal(ended.clock, null)
  const replay = advance(ended, 'play', 4000)
  assert.equal(advance(replay, 'tick', 4500).frame, 30)
  assert.deepEqual(advance(replay, 'reset', 4500), initial)
})
