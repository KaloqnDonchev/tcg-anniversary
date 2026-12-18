// Small engraved flourish used as a divider. Inherits currentColor.
export default function Ornament({ flip = false, className = '' }) {
  return (
    <svg
      className={`ornament ${className}`}
      viewBox="0 0 120 12"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M0 6 H92" stroke="currentColor" strokeWidth="1" />
      <path d="M96 6 L104 1 L112 6 L104 11 Z" fill="currentColor" />
      <circle cx="117" cy="6" r="2" fill="currentColor" />
      <path d="M70 6 Q80 0 90 6 Q80 12 70 6 Z" fill="none" stroke="currentColor" strokeWidth=".8" />
    </svg>
  )
}
