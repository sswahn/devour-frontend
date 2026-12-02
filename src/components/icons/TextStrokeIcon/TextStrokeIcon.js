function TextStrokeIcon({ size = 24 }) { 
  return ( 
    <svg xmlns="http://w3.org" viewBox="0 0 16 16" style={{ fill: 'none !important' }} stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter" width={size} height={size} aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" d="M2.5 2.5h11v3h-1.5v-1h-2.5v8h1.5v2h-6v-2h1.5v-8h-2.5v1h-1.5v-3z"/>
    </svg>
  ) 
} 
export default TextStrokeIcon
