import CameraButton from '../CameraButton/CameraButton'
import VideoCameraButton from '../VideoCameraButton/VideoCameraButton'
import SettingsButton from '../SettingsButton/SettingsButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ openEditor }) {
  return (
    <nav className={styles.sideNav}>
      <CameraButton />
      <VideoCameraButton />
      <SettingsButton />
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
