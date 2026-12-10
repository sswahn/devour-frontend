function SearchIcon({ size = 24 }) {
  return (
    <svg xmlns="http://w3.org/2000/svg" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <defs>
        <mask id="circle-search-cutout-48">
          <rect width="48" height="48" fill="white" />
          <circle cx="22" cy="22" r="7" fill="none" stroke="black" strokeWidth="4" />
          <line x1="32" y1="32" x2="27" y2="27" stroke="black" strokeWidth="4" strokeLinecap="round" />
        </mask>
      </defs>
      <circle cx="24" cy="24" r="20" mask="url(#circle-search-cutout-48)" />
    </svg>
  )
}
export default SearchIcon

