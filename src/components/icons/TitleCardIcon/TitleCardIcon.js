function TitleCardIcon({ size = 24 }) {
  return (
    <svg 
      xmlns="http://w3.org" 
      viewBox="0 0 48 48" 
      fill="none" 
      stroke="currentColor" 
      stroke-width="3.5" 
      stroke-linecap="round" 
      stroke-linejoin="round" 
      width={size} 
      height={size} 
      aria-hidden="true">
      <!-- Video Frame -->
      <rect x="4" y="8" width="40" height="32" rx="6" />
      
      <!-- Top Caption Line (Split segments) -->
      <line x1="12" y1="26" x2="22" y2="26" />
      <line x1="28" y1="26" x2="36" y2="26" />
      
      <!-- Bottom Caption Line (Split segments) -->
      <line x1="12" y1="33" x2="18" y2="33" />
      <line x1="24" y1="33" x2="36" y2="33" />
    </svg>
  )
}
export default TitleCardIcon
