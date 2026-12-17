import Button from '../../../components/Button/Button'
import MobileScreenButtonIcon from '../../../components/icons/MobileScreenButtonIcon/MobileScreenButtonIcon'

function GridlinesButton({ setActiveMenu }) {

  const onClick = event => { 
    setActiveMenu('gridlinesOverlay')
  }
  
  return (
    <Button onClick={onClick} aria-label={facingMode === 'environment' ? 'front' : 'back'}>
      <MobileScreenButtonIcon />
      <span>Gridlines</span>
    </Button>
  )
}

export default GridlinesButton
