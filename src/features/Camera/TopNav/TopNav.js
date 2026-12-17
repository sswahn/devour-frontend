import { overlay } from '../../../config'
import BackButton from '../../../components/BackButton/BackButton'
import RecordTimer from '../RecordTimer/RecordTimer'
import Dropdown from '../../../components/Dropdown/Dropdown'
import GearIcon from '../../../components/icons/GearIcon/GearIcon'
import MobileScreenButtonIcon from '../../../components/icons/MobileScreenButtonIcon/MobileScreenButtonIcon'
import MobileIcon from '../../../components/icons/MobileIcon/MobileIcon'
import styles from './TopNav.module.css'

function TopNav({ closeCamera, mode, facingMode, setIsExpired, toggleFacingMode, openMenu }) {

  const dropdown = [
    { icon: <GearIcon />, text: 'Settings', method: () => openMenu('settingsMenu') },
    { 
      icon: facingMode === 'environment' ? <MobileScreenButtonIcon /> : <MobileIcon />, 
      text: facingMode === 'environment' ? 'Front camera' : 'Back camera', 
      method: () => toggleFacingMode() 
    }
  ]
  
  return (
    <nav className={styles.topNav}>
      <BackButton overlay={overlay.camera} close={closeCamera} />
      <RecordTimer mode={mode} setIsExpired={setIsExpired} />
      <Dropdown items={dropdown} /> {/* prop should be "options" not items, needs changing everywhere.. */}
    </nav>
  )
}

export default TopNav
