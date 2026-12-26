import type { Rotation } from '../../core/index.ts'

type Cursor = { rotation: Rotation; frame: number; seek: (frame: number) => void }

export function jump({ rotation, frame, seek }: Cursor, direction: 'previous' | 'next') {
  const target = direction === 'previous'
    ? rotation.steps.findLast(step => step.frame < frame)
    : rotation.steps.find(step => step.frame > frame)
  seek(target?.frame ?? frame)
}
