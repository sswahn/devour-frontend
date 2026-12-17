import Button from '../../../components/Button/Button'
import GridIcon from '../../../components/icons/GridIcon/GridIcon'

function GridlinesButton({ overlay, toggleOverlay }) {

  const onClick = event => { 
    toggleOverlay('gridlines')
  }
  
  return (
    <Button onClick={onClick} aria-pressed={overlay === 'gridlines'}>
      <GridIcon />
      <span>Gridlines</span>
    </Button>
  )
}

export default GridlinesButton
