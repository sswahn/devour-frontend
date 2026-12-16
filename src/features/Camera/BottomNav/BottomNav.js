import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteNutton from '../MuteNutton/MuteNutton'
import RecordButton from '../RecordButton/RecordButton'
import CameraTypeButton from '../CameraTypeButton/CameraTypeButton'
import styles from './BottomNav.module.css'

function BottomNav({
  facingMode,
  light,
  mute, 
  cameraType,
  mode,
  streamRef, 
  isExpired,
  toggleFacingMode,
  toggleLight,
  toggleMute,
  setMode,
}) {
  return (
    <section className={styles.bottomNav}>
      <nav aria-label="Camera">
        <FacingModeButton />
        <LightButton />
        <MuteNutton />
        <RecordButton />
        <CameraTypeButton />
      </nav>
    </section>
  )
}

export default BottomNav
