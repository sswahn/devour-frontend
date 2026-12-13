import MobileIcon from '../../../components/icons/MobileIcon/MobileIcon'
import styles from './FacingModeButton.module.css'

function FacingModeButton({ facingMode, toggleFacingMode }) {

  const onClick = event => {    
    navigator.vibrate?.(50)
    toggleFacingMode()
  }
  
  return (
    <button className={styles.facingModeButton} onClick={onClick} type="button" aria-label={`use the ${facingMode === 'environment' ? 'front' : 'back'} camera`}>
      {facingMode === 'environment' ? <GearIcon /> : <MobileIcon />}
    </button>
  )
}

export default FacingModeButton
