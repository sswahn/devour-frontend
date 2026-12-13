import MobileScreenButtonIcon from '../../../components/icons/MobileScreenButtonIcon/MobileScreenButtonIcon'
import MobileIcon from '../../../components/icons/MobileIcon/MobileIcon'
import styles from './FacingModeButton.module.css'

function FacingModeButton({ facingMode, setFacingMode }) {

  const onClick = event => {    
    navigator.vibrate?.(50)
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment')
  }
  
  return (
    <button className={styles.facingModeButton} onClick={onClick} type="button" aria-label={`use the ${facingMode === 'environment' ? 'front' : 'back'} camera`}>
      {facingMode === 'environment' ? <MobileScreenButtonIcon /> : <MobileIcon />}
    </button>
  )
}

export default FacingModeButton
