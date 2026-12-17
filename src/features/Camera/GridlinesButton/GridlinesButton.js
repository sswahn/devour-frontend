import Button from '../../../components/Button/Button'
import GridIcon from '../../../components/icons/GridIcon/GridIcon'

function GridlinesButton({ toggleActiveOverlay }) {

  const onClick = event => { 
    toggleActiveOverlay('gridlinesOverlay')
  }
  
  return (
    <Button onClick={onClick}>
      <GridIcon />
      <span>Gridlines</span>
    </Button>
  )
}

export default GridlinesButton
