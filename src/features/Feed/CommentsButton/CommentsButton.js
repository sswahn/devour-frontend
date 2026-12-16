import { useRef } from 'react'
import { overlay } from '../../../config'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../../components/Button/Button'
import MessageIcon from '../../../components/Icons/MessageIcon/MessageIcon'

const count = 5

function CommentsButton({ openComments }) {
  const buttonRef = useRef(null) // using overlay?
  
  const onClick = event => {
    openComments()
  }
  
  return (
    <Button ref={buttonRef} onClick={onClick} aria-label="Comment">
      <MessageIcon />
      <span>{count}</span>
    </Button>
  )
}

export default CommentsButton
