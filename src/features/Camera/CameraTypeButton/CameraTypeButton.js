import Button from '../../../components/Button/Button'
import VideoIcon from '../../../components/Icons/VideoIcon/VideoIcon'
import CameraIcon from '../../../components/Icons/CameraIcon/CameraIcon'

function CameraTypeButton({ cameraType, setCameraType }) {

  const onClick = event => {
    setCameraType(prev => prev === 'video' ? 'camera' : 'video')
  }

  return (
    <Button onClick={onClick}>
      {cameraType === 'video' ? <CameraIcon /> : <VideoIcon />}
      <span>Type</span>
    </Button>
  )
}

export default CameraTypeButton
