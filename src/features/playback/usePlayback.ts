import { useEffect, useState } from 'react'

export function usePlayback(fps: number, end: number) {
  const [frame, setFrame] = useState(0)
  const [start, setStart] = useState<number | null>(null)

  useEffect(() => {
    if (start === null) return
    // 从起点计算时间，丢帧时也不会越播越慢。
    let request: number
    const tick = () => {
      const next = Math.floor((performance.now() - start) * fps / 1000)
      setFrame(Math.min(next, end))
      if (next < end) request = requestAnimationFrame(tick)
      else setStart(null)
    }
    request = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(request)
  }, [start, fps, end])

  function seek(target: number) {
    setStart(null)
    setFrame(target)
  }

  function toggle() {
    if (start !== null) return setStart(null)
    const from = frame >= end ? 0 : frame
    setFrame(from)
    setStart(performance.now() - from * 1000 / fps)
  }

  return { frame, playing: start !== null, seek, toggle }
}
