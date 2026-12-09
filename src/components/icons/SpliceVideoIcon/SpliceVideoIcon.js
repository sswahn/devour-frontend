function SpliceVideoIcon({ size = 24 }) {
  return (        
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect width="24" height="24" fill="#ffffff" />
      <rect x="6" y="5" width="13" height="12" rx="2" fill="#000000" />
      <g fill="#ffffff">
        <rect x="7.5" y="6.8" width="2" height="2" rx="0.4" />
        <rect x="7.5" y="10" width="2" height="2" rx="0.4" />
        <rect x="7.5" y="13.2" width="2" height="2" rx="0.4" />
        <rect x="15.5" y="6.8" width="2" height="2" rx="0.4" />
        <rect x="15.5" y="10" width="2" height="2" rx="0.4" />
        <rect x="15.5" y="13.2" width="2" height="2" rx="0.4" />
      </g>
      <path d="M3.5 9.5V18a1.5 1.5 0 0 0 1.5 1.5h9.5" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}
export default SpliceVideoIcon
