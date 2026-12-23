import { Link } from 'react-router-dom'

export default function Logo({ light = false, stacked = false }) {
  const src = stacked
    ? light
      ? '/logo-light.png'
      : '/logo.png'
    : light
      ? '/logo-horizontal-light.png'
      : '/logo-horizontal.png'

  return (
    <Link to="/" className={`logo ${light ? 'is-light' : ''} ${stacked ? 'is-stacked' : ''}`} aria-label="SprentAI home">
      <img src={src} alt="SprentAI" />
    </Link>
  )
}
