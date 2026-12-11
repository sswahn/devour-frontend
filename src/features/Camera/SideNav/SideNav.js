import CameraButton from '../CameraButton/CameraButton'
import VideoCameraButton from '../VideoCameraButton/VideoCameraButton'
import SettingsButton from '../SettingsButton/SettingsButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ cameraType, setCameraType, openSettings, openEditor }) {
  return (
    <nav className={styles.sideNav}>
      <CameraButton cameraType={cameraType} setCameraType={setCameraType} />
      <VideoCameraButton cameraType={cameraType} setCameraType={setCameraType} />
      <SettingsButton openSettings={openSettings} />
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
