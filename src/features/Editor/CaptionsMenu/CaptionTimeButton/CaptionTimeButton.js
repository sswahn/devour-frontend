import ClockIcon from '../../../../components/Icons/ClockIcon/ClockIcon'
import styles from './CaptionTimeButton.module.css'

function CaptionTimeButton({ setCaptionTimeIsOpen }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setCaptionTimeIsOpen(prev => !prev)
  }
  
  return (
    <button className={styles.captionTimeButton} onClick={onClick} type="button" arial-label="edit caption time">
      <ClockIcon size={16} />
    </button>
  )
}

export default CaptionTimeButton
