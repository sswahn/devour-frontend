import CameraButton from '../CameraButton/CameraButton'
import VideoCameraButton from '../VideoCameraButton/VideoCameraButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ cameraType, setCameraType, openSettings, openEditor }) {
  return (
    <nav className={styles.sideNav}>
      {cameraType === 'video'  // move to CameraTypeButton
         ? <VideoCameraButton cameraType={cameraType} setCameraType={setCameraType} /> 
         : <CameraButton cameraType={cameraType} setCameraType={setCameraType} />
       }
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
