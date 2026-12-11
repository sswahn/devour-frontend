import MusicIcon from '../../../components/Icons/MusicIcon/MusicIcon'
import styles from './MusicButton.module.css'

function MusicButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }

  return (
    <button id="musicMenu" className={styles.musicButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open music menu">
      <MusicIcon />
    </button>
  )
}

export default MusicButton
