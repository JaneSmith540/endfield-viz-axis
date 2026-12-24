import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parseRotation, serializeRotation, type Rotation } from '../../src/core/index.ts'

const step = { id: 'a', frame: 0, lane: 0, label: '普通攻击', key: 'Q' }
const rotation: Rotation = { version: 1, fps: 60, steps: [step] }

test('示例轴符合 v1，读写后保留全部数据', () => {
  const file = new URL('../../examples/rotation.v1.json', import.meta.url)
  const text = readFileSync(file, 'utf8')
  assert.deepEqual(JSON.parse(serializeRotation(parseRotation(text))), JSON.parse(text))
})

test('按帧排序，同帧保留输入顺序，导出再导入无损且不修改原对象', () => {
  const last = { ...step, id: 'b', frame: 216000, lane: 3 }
  const second = { ...step, id: 'c', lane: 2 }
  const input = { ...rotation, steps: [last, second, step] }
  const expected = { ...rotation, steps: [second, step, last] }
  assert.deepEqual(parseRotation(JSON.stringify(input)), expected)
  const text = serializeRotation(input)
  assert.equal(text, JSON.stringify(expected, null, 2))
  assert.deepEqual(parseRotation(text), expected)
  assert.deepEqual(input.steps, [last, second, step])
})

test('允许空排轴', () => {
  const empty = { ...rotation, steps: [] }
  assert.deepEqual(parseRotation(serializeRotation(empty)), empty)
})

test('拒绝错误 JSON、未知版本、错误帧率或错误结构', () => {
  assert.throws(() => parseRotation('{'), /JSON/)
  for (const invalid of [
    null, {}, { ...rotation, version: 2 }, { ...rotation, fps: '60' },
    { ...rotation, steps: {} }, { ...rotation, steps: [null] },
  ]) {
    assert.throws(() => parseRotation(JSON.stringify(invalid)))
  }
})

test('拒绝重复 id、无效文本、越界或非整数的时间和轨道', () => {
  const duplicate = { ...rotation, steps: [step, step] }
  assert.throws(() => parseRotation(JSON.stringify(duplicate)), /id 重复/)
  assert.throws(() => serializeRotation(duplicate), /id 重复/)
  for (const patch of [
    { id: '' }, { label: ' ' }, { key: 1 },
    { frame: -1 }, { frame: 216001 }, { frame: 1.5 }, { frame: '60' },
    { lane: -1 }, { lane: 4 }, { lane: 1.5 }, { lane: '1' },
  ]) {
    const invalid = { ...rotation, steps: [{ ...step, ...patch }] }
    assert.throws(() => parseRotation(JSON.stringify(invalid)), /第 1 步/)
  }
})
