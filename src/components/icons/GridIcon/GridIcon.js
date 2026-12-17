function GridIcon({ size = 24 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <g stroke={currentColor} stroke-width="6" strokeLinecap="round">
        <line x1="35" y1="10" x2="35" y2="90" />
        <line x1="65" y1="10" x2="65" y2="90" />
        <line x1="10" y1="35" x2="90" y2="35" />
        <line x1="10" y1="65" x2="90" y2="65" />
      </g>
    </svg>
  )
}
export default GridIcon
