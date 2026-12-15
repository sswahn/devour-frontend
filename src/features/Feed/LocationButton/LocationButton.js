import LocationIcon from '../../../components/Icons/LocationIcon/LocationIcon'
import styles from './LocationButton.module.css'

function LocationButton() {

  const onClick = event => {
    if (!event.isTrusted) {
      return
    }
    // open map
  }
  
  return (
    <button className={styles.locationButton} onClick={onClick} type="button" aria-label="open location on map">
      <LocationIcon />
      <span>Location</span>
    </button>
  )
}

export default LocationButton
