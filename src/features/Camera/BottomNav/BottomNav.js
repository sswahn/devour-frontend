import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteButton from '../MuteButton/MuteButton'
import RecordButton from '../RecordButton/RecordButton'
import CameraTypeButton from '../CameraTypeButton/CameraTypeButton'
import NextButton from '../NextButton/NextButton'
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
  setCameraType,
  openEditor
}) {
  return (
    <section className={styles.bottomNav}>
      <nav aria-label="Camera">
        <FacingModeButton facingMode={facingMode} toggleFacingMode={toggleFacingMode} />
        {/* move to dropdown: <LightButton light={light} toggleLight={toggleLight} /> */}
        <MuteButton mute={mute} toggleMute={toggleMute} />
        <RecordButton cameraType={cameraType} mode={mode} setMode={setMode} streamRef={streamRef} isExpired={isExpired} />
        <CameraTypeButton cameraType={cameraType} setCameraType={setCameraType} /> 
        <NextButton openEditor={openEditor} />
      </nav>
    </section>
  )
}

export default BottomNav
