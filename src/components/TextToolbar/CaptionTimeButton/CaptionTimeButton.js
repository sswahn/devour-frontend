import ClockIcon from '../../Icons/ClockIcon/ClockIcon'
import styles from './CaptionTimeButton.module.css'

function CaptionTimeButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }
  
  return (
    <button id="captionTime" className={`${styles.captionTimeButton} ${activeDropdown === 'captionTime' ? styles.isActive : ''}`} onClick={onClick} type="button" arial-label="edit caption time">
      <ClockIcon size={16} />
    </button>
  )
}

export default CaptionTimeButton
