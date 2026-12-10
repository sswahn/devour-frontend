function MotionIcon({ size = 24 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect x="6" y="13" width="3" height="22" rx="1.5" fill="currentColor" opacity="0.3" />
      <rect x="13.5" y="11.5" width="3.5" height="25" rx="1.75" fill="currentColor" opacity="0.6" />
      <path d="M22 12.2C22 10.9 23.4 10.1 24.5 10.8L41.1 22.4C42.1 23.1 42.1 24.9 41.1 25.6L24.5 37.2C23.4 37.9 22 37.1 22 35.8V12.2Z" fill="currentColor" />
    </svg>
  )
}
export default MotionIcon
