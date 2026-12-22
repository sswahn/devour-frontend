import AlignLeftIcon from '../../Icons/AlignLeftIcon/AlignLeftIcon'
import AlignCenterIcon from '../../Icons/AlignCenterIcon/AlignCenterIcon'
import AlignRightIcon from '../../Icons/AlignRightIcon/AlignRightIcon'
import styles from './AlignText.module.css'

function AlignText({ textAlign, setTextAlign }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: event.target.id }))
  }

  return (
    <div className={styles.alignText}>
      <button id="left" className={`${styles.btn} ${textAlign === 'left' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align left">
        <AlignLeftIcon /> <span>Align left</span>
      </button>
      <button id="center" className={`${styles.btn} ${textAlign === 'center' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align center">
        <AlignCenterIcon /> <span>Align center</span>
      </button>
      <button id="right" className={`${styles.btn} ${textAlign === 'right' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align right">
        <AlignRightIcon /> <span>Align right</span>
      </button>
    </div>
  )
}

export default AlignText
