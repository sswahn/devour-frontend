import Button from '../../../components/Button/Button'
import MicrophoneIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneIcon'
import MicrophoneSlashIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneSlashIcon'

function MuteButton({ mute, toggleMute }) {

  const onClick = event => {
    toggleMute()
  }
  
  return (
    <button onClick={onClick}>
      {mute ? <MicrophoneSlashIcon /> : <MicrophoneIcon />}
      <span>Mute</span>
    </button>
  )
}

export default MuteButton
