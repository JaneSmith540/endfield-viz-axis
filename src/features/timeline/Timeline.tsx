import type { Rotation } from '../../core'
import { usePlayback } from './usePlayback'

export function Timeline({ rotation }: { rotation: Rotation }) {
  const { steps, fps } = rotation
  const seconds = Math.ceil((steps.at(-1)?.frame ?? 0) / fps) + 2
  const end = seconds * fps
  const { frame, playing, seek, toggle } = usePlayback(fps, end)
  const current = steps.findLast(step => step.frame <= frame)
  const position = (at: number) => (at / end * 100) + '%'

  return (
    <section aria-label="示例轴预览">
      <div className="controls">
        <button className="play" onClick={toggle}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
          {playing ? '暂停' : frame === end ? '重播' : '播放'}
        </button>
        <button className="reset" onClick={() => seek(0)}>重置</button>
        <output>{(frame / fps).toFixed(2)} <small>/ {seconds.toFixed(2)} s</small></output>
      </div>
      <div className="scroll">
        <div className="grid">
          <div className="ruler">
            {Array.from({ length: seconds + 1 }, (_, i) => <span key={i}>{i}s</span>)}
          </div>
          {[0, 1, 2, 3].map(lane => (
            <div className="lane" key={lane} data-lane={lane}>
              <strong>队员 0{lane + 1}</strong>
              <div className="track" style={{ backgroundSize: position(fps) + ' 100%' }}>
                {steps.filter(step => step.lane === lane).map(step => (
                  <button
                    key={step.id}
                    style={{ left: position(step.frame) }}
                    aria-current={step.frame === current?.frame}
                    title={'定位到第 ' + step.frame + ' 帧'}
                    onClick={() => seek(step.frame)}
                  >
                    <kbd>{step.key}</kbd>{step.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="cursorLayer"><i style={{ left: position(frame) }} /></div>
        </div>
      </div>
      <footer>
        <span>点击动作可暂停并定位到对应帧</span>
        <b>{frame} / {end} F</b>
      </footer>
    </section>
  )
}
