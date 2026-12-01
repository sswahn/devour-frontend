import AlignLeftIcon from '../../Icons/AlignLeftIcon/AlignLeftIcon'
import AlignCenterIcon from '../../Icons/AlignCenterIcon/AlignCenterIcon'
import AlignRightIcon from '../../Icons/AlignRightIcon/AlignRightIcon'
import styles from './AlignText.module.css'

function AlignText({ textAlign, setTextAlign }) {

  const onClick = event => {

    console.log('clicked: ', event.target.id)
    
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: event.target.id }))
  }

  return (
    <menu className={styles.alignText}>
      <li>
        <button id="left" className={textAlign === 'left' ? styles.isActive : undefined} onClick={onClick} type="button" aria-label="align left">
          <AlignLeftIcon /> <span>Align left</span>
        </button>
      </li>
      <li>
        <button id="center" className={textAlign === 'center' ? styles.isActive : undefined} onClick={onClick} type="button" aria-label="align center">
          <AlignCenterIcon /> <span>Align center</span>
        </button>
      </li>
      <li>
        <button id="right" className={textAlign === 'right' ? styles.isActive : undefined} onClick={onClick} type="button" aria-label="align right">
          <AlignRightIcon /> <span>Align right</span>
        </button>
      </li>
    </menu>
  )
}

export default AlignText
