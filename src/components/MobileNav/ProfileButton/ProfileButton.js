import { useRef } from 'react'
import { overlay } from '../../../config'
import useSession from '../../../hooks/useSession'
import useProfile from '../../../hooks/useProfile'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../Button/Button'
import UserIcon from '../../Icons/UserIcon/UserIcon'

function ProfileButton() {
  const buttonRef = useRef(null)
  const { session } = useSession()
  const { setUserProfile } = useProfile()
  const { openOverlay } = useOverlay()
  
  const onClick = event => {
    setUserProfile(session.username)
    openOverlay(overlay.profile, buttonRef.current)
  }
  
  return (
    <button ref={buttonRef} onClick={onClick} aria-haspopup="dialog">
      <UserIcon /> 
      <span>Profile</span>
    </button>
  )
}

export default ProfileButton
