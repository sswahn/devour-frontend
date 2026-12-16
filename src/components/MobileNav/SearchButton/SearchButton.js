import { useRef } from 'react'
import { overlay } from '../../../config'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../Button/Button'
import SearchIcon from '../../Icons/SearchIcon/SearchIcon'

function SearchButton() {
  const buttonRef = useRef(null)
  const { openOverlay } = useOverlay()
  
  const onClick = event => {
    openOverlay(overlay.search, buttonRef.current)
  }
  
  return (
    <Button ref={buttonRef} onClick={onClick} aria-haspopup="dialog">
      <SearchIcon />  
      <span>Search</span>
    </Button>
  )
}

export default SearchButton
