import Button from '../../../components/Button/Button'
import MobileScreenButtonIcon from '../../../components/icons/MobileScreenButtonIcon/MobileScreenButtonIcon'
import MobileIcon from '../../../components/icons/MobileIcon/MobileIcon'
import styles from './FacingModeButton.module.css'

function FacingModeButton({ facingMode, toggleFacingMode }) {

  const onClick = event => { 
    toggleFacingMode()
  }
  
  return (
    <Button onClick={onClick} aria-label={`${facingMode === 'environment' ? 'front' : 'back'} camera`}>
      {facingMode === 'environment' ? <MobileScreenButtonIcon /> : <MobileIcon />}
      <span>Camera</span>
    </Button>
  )
}

export default FacingModeButton
