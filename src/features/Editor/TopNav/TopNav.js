import { overlay } from '../../../config'
import BackButton from '../../../components/BackButton/BackButton'
import PauseButton from '../PauseButton/PauseButton'
import MuteButton from '../MuteButton/MuteButton'
import styles from './TopNav.module.css'

function TopNav({ videoRef, openCamera, isPaused, togglePause, isMute, toggleMute }) {
  return (
    <nav className={styles.topNav}>
      <BackButton overlay={overlay.editor} close={openCamera} />
      <div>
        <PauseButton isPaused={isPaused} togglePause={togglePause} />
        <MuteButton isMute={isMute} toggleIsMute={toggleIsMute} />
      </div>
    </nav>
  )
}

export default TopNav
