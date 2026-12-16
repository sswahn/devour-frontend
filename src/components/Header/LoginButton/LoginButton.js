import { useRef } from 'react'
import { overlay } from '../../../config'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../Button/Button'
import RightToBracketIcon from '../../Icons/RightToBracketIcon/RightToBracketIcon'
import styles from './LoginButton.module.css'

function LoginButton() {
  const buttonRef = useRef(null)
  const { openOverlay } = useOverlay()
  
  const onClick = event => {
    openOverlay(overlay.login, buttonRef.current)  
  }
  
  return (
    <Button ref={buttonRef} onClick={onClick}>
      <RightToBracketIcon />
      <span>Login</span>
    </Button>
  )
}

export default LoginButton
