export type Clock = { frame: number; start: number | null }
export type ClockAction = 'tick' | 'toggle' | { seek: number }

export function advance(clock: Clock, action: ClockAction, now: number, fps: number, end: number): Clock {
  if (typeof action === 'object') {
    if (!Number.isFinite(action.seek)) return clock
    return { frame: Math.max(0, Math.min(end, Math.floor(action.seek))), start: null }
  }

  if (clock.start === null) {
    if (action === 'tick') return clock
    const frame = clock.frame === end ? 0 : clock.frame
    return { frame, start: now - frame * 1000 / fps }
  }

  // 暂停时也读时钟，避免停在上一次重绘的旧帧。
  const elapsed = Math.floor((now - clock.start) * fps / 1000)
  const frame = Math.min(end, Math.max(clock.frame, elapsed))
  if (action === 'toggle' || frame === end) return { frame, start: null }
  return frame === clock.frame ? clock : { frame, start: clock.start }
}
