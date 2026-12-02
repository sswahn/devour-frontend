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
      <!-- Centered Play Icon -->
      <path d="M21 15L28.5 19.5L21 24V15Z" fill="currentColor" stroke="none" />
      <!-- Single Short Centered Title Line -->
      <line x1="16" y1="30.5" x2="32" y2="30.5" stroke-width="4.5" />
    </svg>
  )
}
export default TitleCardIcon
