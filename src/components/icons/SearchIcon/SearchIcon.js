function SearchIcon({ size = 32 }) {
  return (
    <svg xmlns="http://w3.org" viewBox="0 0 512 512" width={size} height={size} aria-hidden="true">
      <defs>
        <mask id="circle-search-cutout-512">
          <rect width="512" height="512" fill="white" />
          <circle cx="234.67" cy="234.67" r="74.67" fill="none" stroke="black" stroke-width="42.67" />
          <line x1="341.33" y1="341.33" x2="288" y2="288" stroke="black" stroke-width="42.67" stroke-linecap="round" />
        </mask>
      </defs>
      <circle cx="256" cy="256" r="213.33" mask="url(#circle-search-cutout-512)" />
    </svg>
  )
}
export default SearchIcon

