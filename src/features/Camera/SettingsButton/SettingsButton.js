import GearIcon from '../../../components/icons/GearIcon/GearIcon'
import styles from './SettingsButton.module.css'

function SettingsButton({ openSettings }) {

  const onClick = event => {    
    navigator.vibrate?.(50)
    openSettings()
  }
  
  return (
    <button className={styles.settingsButton} onClick={onClick} type="button" aria-label="open settings">
      <GearIcon />
    </button>
  )
}

export default SettingsButton
