import VideoIcon from '../../../components/Icons/VideoIcon/VideoIcon'
import CameraIcon from '../../../components/Icons/CameraIcon/CameraIcon'
import styles from './CameraTypeButton.module.css'

function CameraTypeButton({ cameraType, setCameraType }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setCameraType(prev => prev === 'video' ? 'camera' : 'video')
  }

  return (
    <button className={styles.cameraTypeButton} onClick={onClick} type="button" aria-label={`change to ${cameraType === 'video' ? 'still' : 'video'} camera`}>
      {cameraType === 'video' ? <CameraIcon /> : <VideoIcon />}
    </button>
  )
}

export default CameraTypeButton
