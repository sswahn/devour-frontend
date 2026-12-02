function TextStrokeIcon({ size = 24 }) { 
      {/*<svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size} aria-hidden="true">
      <path d="M4 4h16v4h-3V7h-3.5v10H15v3H9v-3h1.5V7H7v1H4V4z" /> 
    </svg> */}
  return ( 
    <svg xmlns="http://w3.org" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 4h16v4.5h-2.5V7h-4v10.5h2V20h-7v-2.5h2V7h-4v1.5H4V4z"/>
    </svg>
  ) 
} 
export default TextStrokeIcon
