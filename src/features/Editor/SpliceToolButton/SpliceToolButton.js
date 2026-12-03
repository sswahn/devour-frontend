import ScissorsIcon from '../../../components/Icons/ScissorsIcon/ScissorsIcon'
import styles from './SpliceToolButton.module.css'

function SpliceToolButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }

  return (
    <button id="spliceToolMenu" className={styles.spliceToolButton} onClick={onClick} type="button" aria-label="open splice tool">
      <ScissorsIcon />
    </button>
  )
}

export default SpliceToolButton
