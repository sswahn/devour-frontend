function LineHeightIcon({ size = 24 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size} aria-hidden="true">
      <line x1="6" y1="5" x2="6" y2="19" />
      <polyline points="3.5 7.5 6 5 8.5 7.5" />
      <polyline points="3.5 16.5 6 19 8.5 16.5" />
      <line x1="11" y1="6" x2="21" y2="6" />
      <line x1="11" y1="10" x2="21" y2="10" />
      <line x1="11" y1="14" x2="21" y2="14" />
      <line x1="11" y1="18" x2="21" y2="18" />
    </svg>
  )
}
export default LineHeightIcon
