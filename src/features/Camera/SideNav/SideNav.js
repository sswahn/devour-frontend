import CameraButton from '../CameraButton/CameraButton'
import VideoCameraButton from '../VideoCameraButton/VideoCameraButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ cameraType, setCameraType, openEditor }) {
  return (
    <nav className={styles.sideNav}>
     {/* preview photos/video buttons (opening slideshows) */}
      <CameraTypeButton cameraType={cameraType} setCameraType={setCameraType} /> 
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
