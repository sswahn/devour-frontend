import SubtitleIcon from '../../../components/icons/SubtitleIcon/SubtitleIcon'
import styles from './CaptionButton.module.css'

function CaptionButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }
  
  return (
    <button id="captionMenu" className={styles.captionButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open caption menu">
      <SubtitleIcon />
    </button>
  )
}

export default CaptionButton
