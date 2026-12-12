import { overlay } from '../../../config'
import BackButton from '../../../components/BackButton/BackButton'
import RecordTimer from '../RecordTimer/RecordTimer'
import Dropdown from '../../../components/Dropdown/Dropdown'
import SunIcon from '../../../components/Icons/SunIcon/SunIcon'
import GearIcon from '../../../components/icons/GearIcon/GearIcon'
import styles from './TopNav.module.css'

function TopNav({ closeCamera, mode, setIsExpired, toggleLight, openSettings }) {

  const dropdown = [
    { icon: <SunIcon />, text: 'Light', method: () => toggleLight() },
    { icon: <GearIcon />, text: 'Settings', method: () => openSettings() },
  ]
  
  return (
    <nav className={styles.topNav}>
      <BackButton overlay={overlay.camera} close={closeCamera} />
      <RecordTimer mode={mode} setIsExpired={setIsExpired} />
      <LightButton streamRef={streamRef} />
    </nav>
  )
}

export default TopNav
