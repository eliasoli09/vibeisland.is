import { useId } from 'react'
import { projectStarBall } from './starGeometry'

const stars = projectStarBall(0).filter((s) => s.depth > -0.1).sort((a, b) => a.depth - b.depth)

/** The star-panelled ball cut off at the edges of the page. */
export function StarBall({ className = '' }: { className?: string }) {
  const id = useId().replaceAll(':', '')
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden="true">
      <defs><radialGradient id={id} cx="30%" cy="20%" r="80%"><stop stopColor="#175fff" /><stop offset=".5" stopColor="#041750" /><stop offset="1" stopColor="#010720" /></radialGradient></defs>
      <circle cx="250" cy="250" r="222" fill={`url(#${id})`} stroke="currentColor" strokeWidth="2" />
      {stars.map((s) => <path key={s.index} d={s.path} fill="currentColor" fillOpacity={s.opacity} stroke="currentColor" strokeWidth="1.5" />)}
    </svg>
  )
}
