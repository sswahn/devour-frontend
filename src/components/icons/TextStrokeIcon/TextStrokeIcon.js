function TextStrokeIcon({ size = 24 }) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      aria-hidden="true">
      {/* Top crossbar and vertical stem */}
      <path d="M5 5h14M12 5v14" />
      {/* Optional serifs for a classic "T" look */}
      <path d="M5 5v2M19 5v2M9 19h6" />
    </svg>
  )
}

export default TextStrokeIcon;
