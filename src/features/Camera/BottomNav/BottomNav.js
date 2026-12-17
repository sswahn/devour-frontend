import SettingsButton from '../SettingsButton/SettingsButton'
import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteButton from '../MuteButton/MuteButton'
import GridlinesButton from '../GridlinesButton/GridlinesButton'
import ShutterButton from '../ShutterButton/ShutterButton'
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
  overlay,
  toggleFacingMode,
  toggleLight,
  toggleMute,
  setMode,
  setCameraType,
  toggleOverlay,
  openEditor
}) {
  // move settings and facing mode to dropdown
  // <SettingsButton overlay={overlay} toggleOverlay={toggleOverlay} />
  // <FacingModeButton facingMode={facingMode} toggleFacingMode={toggleFacingMode} />
  return (
    <section className={styles.bottomNav}>
      <nav aria-label="Camera">
        <LightButton light={light} toggleLight={toggleLight} />
        {cameraType === 'video' 
          ? <MuteButton mute={mute} toggleMute={toggleMute} /> 
          : <GridlinesButton overlay={overlay} toggleOverlay={toggleOverlay} />
        }
        <ShutterButton cameraType={cameraType} mode={mode} setMode={setMode} streamRef={streamRef} isExpired={isExpired} />
        <CameraTypeButton cameraType={cameraType} setCameraType={setCameraType} /> 
        <NextButton openEditor={openEditor} />
      </nav>
    </section>
  )
}

export default BottomNav
