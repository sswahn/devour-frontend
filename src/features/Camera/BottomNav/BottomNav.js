import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteButton from '../MuteButton/MuteButton'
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
        <FacingModeButton facingMode={facingMode} toggleFacingMode={toggleFacingMode} />
        <LightButton light={light} toggleLight={toggleLight} />
        <MuteButton mute={mute} toggleMute={toggleMute} />
        <ViewPort videoRef={videoRef} />
        <RecordButton cameraType={cameraType} mode={mode} setMode={setMode} streamRef={streamRef} isExpired={isExpired} />
      </nav>
    </section>
  )
}

export default BottomNav
