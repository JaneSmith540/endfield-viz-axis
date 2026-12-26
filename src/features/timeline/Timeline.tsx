import type { Playback } from '../../core'

export function Timeline({ playback }: { playback: Playback }) {
  const { rotation, frame, end, playing, send } = playback
  const { steps, fps } = rotation
  const seconds = end / fps
  const currentFrame = steps.findLast(step => step.frame <= frame)?.frame
  const position = (at: number) => (at / end * 100) + '%'

  return (
    <section aria-label="示例轴预览">
      <div className="controls">
        <button className="play" disabled={!steps.length} onClick={() => send(playing ? 'pause' : 'play')}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
          {playing ? '暂停' : frame === end ? '重播' : '播放'}
        </button>
        <button className="reset" onClick={() => send('reset')}>重置</button>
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
                    aria-current={step.frame === currentFrame}
                    title={'定位到第 ' + step.frame + ' 帧'}
                    onClick={() => send({ seek: step.frame })}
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
