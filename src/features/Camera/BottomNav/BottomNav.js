import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteButton from '../MuteButton/MuteButton'
import ShutterButton from '../ShutterButton/ShutterButton'
import CameraTypeButton from '../CameraTypeButton/CameraTypeButton'
import NextButton from '../NextButton/NextButton'
import styles from './BottomNav.module.css'

function BottomNav({
  facingMode,
  mute, 
  cameraType,
  mode,
  streamRef, 
  isExpired,
  toggleFacingMode,
  toggleMute,
  setMode,
  setCameraType,
  openEditor
}) {
  return (
    <section className={styles.bottomNav}>
      <nav aria-label="Camera">
        <FacingModeButton facingMode={facingMode} toggleFacingMode={toggleFacingMode} />
        <MuteButton mute={mute} toggleMute={toggleMute} />
        <ShutterButton cameraType={cameraType} mode={mode} setMode={setMode} streamRef={streamRef} isExpired={isExpired} />
        <CameraTypeButton cameraType={cameraType} setCameraType={setCameraType} /> 
        <NextButton openEditor={openEditor} />
      </nav>
    </section>
  )
}

export default BottomNav
