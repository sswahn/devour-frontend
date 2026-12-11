import SpliceVideoIcon from '../../../components/icons/SpliceVideoIcon/SpliceVideoIcon'
import styles from './SpliceToolButton.module.css'

function SpliceToolButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }

  return (
    <button id="spliceToolMenu" className={styles.spliceToolButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open splice tool">
      <SpliceVideoIcon />
    </button>
  )
}

export default SpliceToolButton
