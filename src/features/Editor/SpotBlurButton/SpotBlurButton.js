import UserShieldIcon from '../../../components/icons/UserShieldIcon/UserShieldIcon'
import styles from './SpotBlurButton.module.css'

function SpotBlurButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }

  return (
    <button id="spotBlurMenu" className={styles.spotBlurButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="blur a face">
      <UserShieldIcon />
    </button>
  )
}

export default SpotBlurButton
