import Button from '../../../components/Button/Button'
import MicrophoneIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneIcon'
import MicrophoneSlashIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneSlashIcon'

function MuteButton({ mute, toggleMute }) {

  const onClick = event => {
    toggleMute()
  }
  
  return (
    <Button onClick={onClick}>
      {mute ? <MicrophoneSlashIcon /> : <MicrophoneIcon />}
      <span>Mute</span>
    </Button>
  )
}

export default MuteButton
