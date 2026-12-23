export default function HeroObject() {
  return (
    <svg className="hero__object" viewBox="0 0 420 420" aria-hidden="true">
      <defs>
        <linearGradient id="faceTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f7fa" />
          <stop offset="100%" stopColor="#c5d0d8" />
        </linearGradient>
        <linearGradient id="faceLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7f8d99" />
          <stop offset="100%" stopColor="#4d5b68" />
        </linearGradient>
        <linearGradient id="faceRight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9aa8b4" />
          <stop offset="100%" stopColor="#5d6c79" />
        </linearGradient>
        <filter id="neon">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="210" cy="338" rx="92" ry="16" fill="rgba(70, 200, 220, 0.28)" />
      <g filter="url(#neon)">
        <polygon points="210,58 338,132 210,206 82,132" fill="url(#faceTop)" />
        <polygon points="82,132 210,206 210,334 82,260" fill="url(#faceLeft)" />
        <polygon points="338,132 210,206 210,334 338,260" fill="url(#faceRight)" />
        <polyline
          points="210,58 338,132 338,260 210,334 82,260 82,132 210,58"
          fill="none"
          stroke="#7ef0ff"
          strokeWidth="3"
        />
        <polyline points="210,206 210,334" fill="none" stroke="#7ef0ff" strokeWidth="3" />
        <polyline points="82,132 210,206 338,132" fill="none" stroke="#b8f7ff" strokeWidth="2" />
      </g>
    </svg>
  )
}
