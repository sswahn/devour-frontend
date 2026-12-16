import { useRef } from 'react'
import { overlay } from '../../../config'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../Button/Button'
import BellIcon from '../../Icons/BellIcon/BellIcon'
import styles from './NotificationsButton.module.css'

function NotificationsButton() {
  const buttonRef = useRef(null)
  const { openOverlay } = useOverlay()
  
  const onClick = event => {
    openOverlay(overlay.notifications, buttonRef.current)
  }
  
  // dot will need a state or context
  
  return (
    <Button ref={buttonRef} className={styles.notificationsButton} onClick={onClick} aria-haspopup="dialog">
      <BellIcon />
      <span>Inbox</span>
      <div role="status" aria-label="notification indicator" aria-hidden="false"></div>
    </Button>
  )
}

export default NotificationsButton
