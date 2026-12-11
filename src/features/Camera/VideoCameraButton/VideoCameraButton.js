import VideoCameraIcon from '../../../components/Icons/CameraIcon/CameraIcon'
import styles from './VideoCameraButton.module.css'

function VideoCameraButton() {

  const onClick = event => {
    navigator.vibrate?.(50)
  }

  return (
    <button className={styles.videoCameraButton} onClick={onClick} type="button" aria-label="change mode to video camera">
      <VideoCameraIcon />
    </button>
  )
}

export default VideoCameraButton
