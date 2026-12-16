import FacingModeButton from '../FacingModeButton/FacingModeButton'
import LightButton from '../LightButton/LightButton'
import MuteNutton from '../MuteNutton/MuteNutton'
import RecordButton from '../RecordButton/RecordButton'
import CameraTypeButton from '../CameraTypeButton/CameraTypeButton'
import styles from './BottomNav.module.css'

function BottomNav({  }) {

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
