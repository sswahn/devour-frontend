import VideoIcon from '../../../components/Icons/CameraIcon/CameraIcon'
import styles from './VideoCameraButton.module.css'

function VideoCameraButton({ cameraType, setCameraType }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    if (cameraType !== 'video') {
      setCameraType('video')
    }
  }

  return (
    <button className={styles.videoCameraButton} onClick={onClick} type="button" aria-label="change mode to video camera">
      <VideoIcon />
    </button>
  )
}

export default VideoCameraButton
