function LoadingSpinner({ size = 48 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"  role="status" width={size} height={size} aria-label="loading">
      <defs>
        <linearGradient id="spinner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <circle cx="25" cy="25" r="20" fill="none" stroke="#e2e8f0" strokeWidth="4" />
      <circle cx="25" cy="25" r="20" fill="none" stroke="url(#spinner-gradient)" strokeWidth="4" strokeLinecap="round" strokeDasharray="90 150" strokeDashoffset="0">
        <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1.4s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="10 150; 95 150; 10 150" keyTimes="0; 0.5; 1" dur="1.4s" repeatCount="indefinite" />
        <animate attributeName="stroke-dashoffset" values="0; -30; -125" keyTimes="0; 0.5; 1" dur="1.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
export default LoadingSpinner


