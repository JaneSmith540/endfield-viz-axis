import { useEffect, useState } from 'react'
import { advance, type Clock, type ClockAction } from '../../core/clock'

export function usePlayback(fps: number, end: number) {
  const [{ frame, start }, setClock] = useState<Clock>({ frame: 0, start: null })

  function send(action: ClockAction) {
    const now = performance.now()
    setClock(clock => advance(clock, action, now, fps, end))
  }

  useEffect(() => {
    if (start === null) return
    function tick() {
      send('tick')
      request = requestAnimationFrame(tick)
    }
    let request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  }, [start, fps, end])

  return {
    frame, playing: start !== null,
    seek: (target: number) => send({ seek: target }),
    toggle: () => send('toggle'),
  }
}
