import CameraIcon from '../../../components/Icons/CameraIcon/CameraIcon'
import styles from './CameraButton.module.css'

function CameraButton({ cameraType, setCameraType }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    if (cameraType !== 'camera') {
      setCameraType('camera')
    }
  }

  return (
    <button className={styles.cameraButton} onClick={onClick} type="button" aria-label="change mode to camera">
      <CameraIcon />
    </button>
  )
}

export default CameraButton
