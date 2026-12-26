import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import sample from '../examples/rotation.v1.json?raw'
import { parseRotation } from './core'
import { usePlayback } from './features/playback/usePlayback'
import { Timeline } from './features/timeline/Timeline'
import './style.css'

const initial = parseRotation(sample)

function App() {
  const playback = usePlayback(initial)
  const { rotation } = playback
  return <>
    <header>
      <div className="brand"><span aria-hidden="true" />终末地 · 可视化排轴器</div>
      <small>ENDFIELD / VIZ AXIS</small>
    </header>
    <main>
      <div className="eyebrow">DEMO &nbsp; / &nbsp; 01</div>
      <h1>四人连携示例</h1>
      <p>演示数据 · {rotation.steps.length} 个动作 · {rotation.fps} 帧/秒</p>
      <Timeline playback={playback} />
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
