<svg width="48" height="48" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" role="status" aria-label="Loading">
  <defs>
    <linearGradient id="spinner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6" />
      <stop offset="100%" stop-color="#6366f1" />
    </linearGradient>
  </defs>

  
  <circle cx="25" cy="25" r="20" fill="none" stroke="#e2e8f0" stroke-width="4" />

  
  <circle cx="25" cy="25" r="20" fill="none" stroke="url(#spinner-gradient)" stroke-width="4" stroke-linecap="round" stroke-dasharray="90 150" stroke-dashoffset="0">
    
    <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1.4s" repeatCount="indefinite" />
    
    <animate attributeName="stroke-dasharray" values="10 150; 95 150; 10 150" keyTimes="0; 0.5; 1" dur="1.4s" repeatCount="indefinite" />
    <animate attributeName="stroke-dashoffset" values="0; -30; -125" keyTimes="0; 0.5; 1" dur="1.4s" repeatCount="indefinite" />
  </circle>
</svg>
