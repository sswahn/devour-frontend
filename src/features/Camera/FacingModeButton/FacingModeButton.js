import GearIcon from '../../../components/icons/GearIcon/GearIcon'
import styles from './FacingModeButton.module.css'

function FacingModeButton({ facingMode, toggleFacingMode }) {

  const onClick = event => {    
    navigator.vibrate?.(50)
    toggleFacingMode()
  }
  
  return (
    <button className={styles.facingModeButton} onClick={onClick} type="button" aria-label={`use the ${facingMode === 'environment' ? 'back' : 'front'} camera`}>
      {facingMode === 'environment' ? <GearIcon /> : <GearIcon />}
    </button>
  )
}

export default FacingModeButton
