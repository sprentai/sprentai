import { Link } from 'react-router-dom'

export default function Logo({ light = false, stacked = false }) {
  const src = stacked
    ? light
      ? '/logo-light.svg'
      : '/logo.svg'
    : light
      ? '/logo-horizontal-light.svg'
      : '/logo-horizontal.svg'

  return (
    <Link to="/" className={`logo ${light ? 'is-light' : ''} ${stacked ? 'is-stacked' : ''}`} aria-label="SprentAI home">
      <img
        src={src}
        alt="SprentAI"
        width={stacked ? 849 : 1004}
        height={stacked ? 824 : 203}
      />
    </Link>
  )
}
