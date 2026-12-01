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
    <menu className={styles.alignText}>
      <li>
        <button id="left" className={`${styles.button} ${textAlign === 'left' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align left">
          <AlignLeftIcon /> <span>Align left</span>
        </button>
      </li>
      <li>
        <button id="center" className={`${styles.button} ${textAlign === 'center' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align center">
          <AlignCenterIcon /> <span>Align center</span>
        </button>
      </li>
      <li>
        <button id="right" className={`${styles.button} ${textAlign === 'right' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="align right">
          <AlignRightIcon /> <span>Align right</span>
        </button>
      </li>
    </menu>
  )
}

export default AlignText
