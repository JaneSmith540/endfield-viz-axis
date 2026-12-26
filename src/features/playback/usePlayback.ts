import { useEffect, useState } from 'react'
import type { Playback, PlaybackCommand, Rotation } from '../../core'
import { advance, initialPlayback } from './playback'

export function usePlayback(initial: Rotation): Playback {
  const [state, setState] = useState(() => initialPlayback(initial))
  const { rotation, frame, end, clock } = state

  function send(command: PlaybackCommand | 'tick') {
    const now = performance.now()
    setState(current => advance(current, command, now))
  }

  useEffect(() => {
    if (!clock) return
    function tick() {
      send('tick')
      request = requestAnimationFrame(tick)
    }
    let request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  }, [clock])

  return {
    rotation, frame, end, playing: clock !== null, send,
    setRotation: next => setState(initialPlayback(next)),
  }
}
