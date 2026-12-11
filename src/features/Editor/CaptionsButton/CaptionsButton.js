import SubtitleIcon from '../../../components/icons/SubtitleIcon/SubtitleIcon'
import styles from './CaptionsButton.module.css'

function CaptionsButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }
  
  return (
    <button id="captionMenu" className={styles.captionsButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open captions menu">
      <SubtitleIcon />
    </button>
  )
}

export default CaptionsButton
