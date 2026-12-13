import MotionIcon from '../../../components/icons/MotionIcon/MotionIcon'
import styles from './CrankingButton.module.css'

function CrankingButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }

  return (
    <button id="crankingMenu" className={styles.crankingButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="alter video speed">
      <MotionIcon />
    </button>
  )
}

export default CrankingButton
