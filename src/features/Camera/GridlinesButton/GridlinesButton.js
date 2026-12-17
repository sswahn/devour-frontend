import Button from '../../../components/Button/Button'
import GridIcon from '../../../components/icons/GridIcon/GridIcon'

function GridlinesButton({ setActiveMenu }) {

  const onClick = event => { 
    setActiveMenu('gridlinesOverlay')
  }
  
  return (
    <Button onClick={onClick} aria-label={facingMode === 'environment' ? 'front' : 'back'}>
      <GridIcon />
      <span>Gridlines</span>
    </Button>
  )
}

export default GridlinesButton
