import Button from '../../../components/Button/Button'
import MobileScreenButtonIcon from '../../../components/icons/MobileScreenButtonIcon/MobileScreenButtonIcon'
import MobileIcon from '../../../components/icons/MobileIcon/MobileIcon'

function FacingModeButton({ facingMode, toggleFacingMode }) {

  const onClick = event => { 
    toggleFacingMode()
  }
  
  return (
    <Button onClick={onClick} aria-label={facingMode === 'environment' ? 'Switch to front camera' : 'Switch to rear camera'}>
      {facingMode === 'environment' ? <MobileScreenButtonIcon /> : <MobileIcon />}
      <span>Mode</span>
    </Button>
  )
}

export default FacingModeButton
