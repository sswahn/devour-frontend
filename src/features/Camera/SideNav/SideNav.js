import CameraButton from '../CameraButton/CameraButton'
import VideoCameraButton from '../VideoCameraButton/VideoCameraButton'
import SettingsButton from '../SettingsButton/SettingsButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ setMode, openSettings, openEditor }) {
  return (
    <nav className={styles.sideNav}>
      <CameraButton setMode={setMode} />
      <VideoCameraButton setMode={setMode} />
      <SettingsButton openSettings={openSettings} />
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
