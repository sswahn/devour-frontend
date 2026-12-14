import ClockIcon from '../../Icons/ClockIcon/ClockIcon'
import styles from './TimeRangeControlButton.module.css'

function TimeRangeControlButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }
  
  return (
    <button id="timeRangeControlMenu" className={`${styles.timeRangeControlButton} ${activeDropdown === 'captionTime' ? styles.isActive : ''}`} onClick={onClick} type="button" arial-label="edit time range">
      <ClockIcon size={16} />
    </button>
  )
}

export default TimeRangeControlButton
