import MicrophoneIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneIcon'
import MicrophoneSlashIcon from '../../../components/Icons/MicrophoneIcon/MicrophoneSlashIcon'
import styles from './MuteButton.module.css'

function MuteButton({ mute, toggleMute }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    toggleMute()
  }
  
  return (
    <button className={styles.muteButton} onClick={onClick} type="button" aria-label={mute ? 'unmute' : 'mute'}>
      {mute ? <MicrophoneSlashIcon /> : <MicrophoneIcon />}
    </button>
  )
}

export default MuteButton
