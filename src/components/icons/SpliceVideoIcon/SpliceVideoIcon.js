function SpliceVideoIcon({ size = 24 }) {
  return (
    <svg xmlns="http://www.w3.org" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect width="48" height="48" fill="#ffffff" />
      <rect x="12" y="10" width="26" height="24" rx="4" fill="#000000" />
      <g fill="#ffffff">
        <rect x="15" y="13.6" width="4" height="4" rx="0.8" />
        <rect x="15" y="20" width="4" height="4" rx="0.8" />
        <rect x="15" y="26.4" width="4" height="4" rx="0.8" />
        <rect x="31" y="13.6" width="4" height="4" rx="0.8" />
        <rect x="31" y="20" width="4" height="4" rx="0.8" />
        <rect x="31" y="26.4" width="4" height="4" rx="0.8" />
      </g>
      <path d="M7 19V36a3 3 0 0 0 3 3h19" fill="none" stroke="#000000" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}
export default SpliceVideoIcon
