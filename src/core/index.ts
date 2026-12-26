export type Step = {
  id: string
  frame: number
  lane: number
  label: string
  key: string
}

export type Rotation = {
  version: 1
  fps: 60
  steps: Step[]
}

export type PlaybackCommand = 'play' | 'pause' | 'reset' | 'previous' | 'next' | { seek: number }

export type Playback = {
  rotation: Rotation
  frame: number
  end: number
  playing: boolean
  send: (command: PlaybackCommand) => void
  setRotation: (rotation: Rotation) => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== ''
}

export function normalizeRotation(value: unknown): Rotation {
  if (!isRecord(value) || value.version !== 1) {
    throw new Error('仅支持 version 为 1 的排轴文件')
  }
  if (value.fps !== 60) throw new Error('fps 必须为 60')
  if (!Array.isArray(value.steps)) throw new Error('steps 必须是数组')

  const ids = new Set<string>()
  const steps = Array.from(value.steps, (step: unknown, index): Step => {
    const at = `第 ${index + 1} 步`
    if (!isRecord(step)) throw new Error(`${at}必须是对象`)
    const { id, frame, lane, label, key } = step
    if (!isText(id) || !isText(label) || !isText(key)) {
      throw new Error(`${at}的 id、label 和 key 必须是非空字符串`)
    }
    if (ids.has(id)) throw new Error(`${at}的 id 重复`)
    ids.add(id)
    if (typeof frame !== 'number' || !Number.isInteger(frame) || frame < 0 || frame > 216000) {
      throw new Error(`${at}的 frame 必须是 0 到 216000 的整数`)
    }
    if (typeof lane !== 'number' || !Number.isInteger(lane) || lane < 0 || lane > 3) {
      throw new Error(`${at}的 lane 必须是 0 到 3 的整数`)
    }
    return { id, frame, lane, label, key }
  })

  // 同帧步骤保持用户录入的顺序。
  steps.sort((a, b) => a.frame - b.frame)
  return { version: 1, fps: 60, steps }
}

export function parseRotation(text: string): Rotation {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    throw new Error('排轴文件不是有效的 JSON')
  }
  return normalizeRotation(value)
}

export function serializeRotation(rotation: Rotation): string {
  return JSON.stringify(normalizeRotation(rotation), null, 2)
}
