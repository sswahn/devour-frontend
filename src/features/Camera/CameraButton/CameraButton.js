import CameraIcon from '../../../components/Icons/CameraIcon/CameraIcon'
import styles from './CameraButton.module.css'

function CameraButton() {

  const onClick = event => {
    navigator.vibrate?.(50)
  }

  return (
    <button className={styles.cameraButton} onClick={onClick} type="button" aria-label="change mode to camera">
      <CameraIcon />
    </button>
  )
}

export default CameraButton
