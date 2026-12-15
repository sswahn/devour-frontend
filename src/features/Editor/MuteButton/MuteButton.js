import VolumeHighIcon from '../../../components/Icons/VolumeHighIcon/VolumeHighIcon'
import VolumeXIcon from '../../../components/Icons/VolumeXIcon/VolumeXIcon'
import styles from './MuteButton.module.css'

function MuteButton({ isMuted, toggleMute }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    toggleMute()
  }

  return (
    <button 
      className={styles.muteButton} 
      onClick={onClick} 
      type="button" 
      aria-label={`${isMuted ? 'unmute' : 'mute'} video`} 
      aria-controls="video-editor">
      {isMuted ? <VolumeXIcon /> : <VolumeHighIcon />}
    </button>
  )
}

export default MuteButton
