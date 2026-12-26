import { normalizeRotation, type PlaybackCommand, type Rotation } from '../../core/index.ts'

type State = {
  rotation: Rotation
  end: number
  frame: number
  clock: { frame: number; time: number } | null
}

export function initialPlayback(input: Rotation): State {
  const rotation = normalizeRotation(input)
  const { steps, fps } = rotation
  const seconds = Math.ceil((steps.at(-1)?.frame ?? 0) / fps) + 2
  return { rotation, end: seconds * fps, frame: 0, clock: null }
}

export function advance(state: State, command: PlaybackCommand | 'tick', now: number): State {
  const { rotation: { fps, steps }, clock, end } = state
  // 丢帧或窗口最小化后，仍按实际经过时间定位。
  let frame = clock
    ? Math.min(end, clock.frame + Math.floor((now - clock.time) * fps / 1000))
    : state.frame

  switch (command) {
    case 'tick':
      if (frame === state.frame) return state
      return { ...state, frame, clock: frame === end ? null : clock }
    case 'play':
      if (!steps.length || (clock && frame < end)) return state
      if (frame === end) frame = 0
      return { ...state, frame, clock: { frame, time: now } }
    case 'pause':
      break
    case 'reset':
      frame = 0
      break
    case 'previous':
      frame = steps.findLast(step => step.frame < frame)?.frame ?? frame
      break
    case 'next':
      frame = steps.find(step => step.frame > frame)?.frame ?? frame
      break
    default:
      if (!Number.isFinite(command.seek)) return state
      frame = Math.max(0, Math.min(end, Math.floor(command.seek)))
  }
  return { ...state, frame, clock: null }
}
