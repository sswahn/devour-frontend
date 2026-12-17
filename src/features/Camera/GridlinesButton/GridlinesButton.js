import Button from '../../../components/Button/Button'
import GridIcon from '../../../components/icons/GridIcon/GridIcon'

function GridlinesButton({ toggleOverlay }) {

  const onClick = event => { 
    toggleOverlay('gridlines')
  }
  
  return (
    <Button onClick={onClick}>
      <GridIcon />
      <span>Gridlines</span>
    </Button>
  )
}

export default GridlinesButton
