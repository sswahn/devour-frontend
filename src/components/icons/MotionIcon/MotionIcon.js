function MotionIcon({ size = 24 }) {
  return (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
    <g transform="translate(24, 24) scale(1.25) translate(-24, -24)">
      <g fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="31.2" cy="11.52" r="3.12" stroke="none" />
        <path d="M 28.8 17.28 L 26.4 25.92" strokeWidth="5.28" fill="none" />
        <path d="M 19.92 22.08 L 21.12 18.72 C 21.6 17.52 22.56 17.28 24 17.28 L 29.76 17.28 C 30.96 17.28 31.68 18 32.16 19.2 L 33.6 22.32 L 38.88 22.32" strokeWidth="3.6" fill="none" />
        <path d="M 26.4 25.92 L 33.12 27.6 C 34.32 27.84 34.8 28.8 34.56 30 L 32.16 37.2" strokeWidth="3.84" fill="none" />
        <path d="M 23.76 31.68 L 22.08 33.84 L 18 37.2" strokeWidth="3.84" fill="none" />
        <line x1="8.4" y1="16.8" x2="14.16" y2="16.8" strokeWidth="3.36" />
        <line x1="10.32" y1="21.84" x2="13.2" y2="21.84" strokeWidth="3.36" />
        <line x1="8.4" y1="27.12" x2="16.08" y2="27.12" strokeWidth="3.36" />
      </g>
    </g>
  </svg>
  )
}
export default MotionIcon
