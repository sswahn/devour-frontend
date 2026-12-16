import Button from '../../../components/Button/Button'
import LocationIcon from '../../../components/Icons/LocationIcon/LocationIcon'

function LocationButton() {

  const onClick = event => {
    // open map
  }
  
  return (
    <Button onClick={onClick}>
      <LocationIcon />
      <span>Map</span>
    </Button>
  )
}

export default LocationButton
