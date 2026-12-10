import PlayIcon from '../../../components/Icons/PlayIcon/PlayIcon'
import PauseIcon from '../../../components/Icons/PauseIcon/PauseIcon'
import styles from './PauseButton.module.css'

function PauseButton({ videoRef, isPaused, togglePause }) {

  const onClick = event => {
    
    togglePause()
  }

  // should be in video component:
  const onEnded = () => {
    togglePause()
  }
  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return 
    }
    video.addEventListener('ended', onEnded) 
    return () => {
      video.removeEventListener('ended', onEnded)
    }
  }, [])
  
  return (
    <button 
      className={styles.pauseButton} 
      onClick={onClick} 
      type="button" 
      aria-label={`${isPaused ? 'play' : 'pause'} video`} 
      aria-controls="video-editor">
      {isPaused ? <PlayIcon /> : <PauseIcon />}
    </button>
  )
}

export default PauseButton
