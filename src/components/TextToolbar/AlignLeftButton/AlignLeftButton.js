import AlignLeftIcon from '../../Icons/AlignLeftIcon/AlignLeftIcon'
import styles from './AlignLeftButton.module.css'

function AlignLeftButton({ textAlign, setTextAlign }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: 'left' }))
  }
  
  return (
    <button className={`${styles.alignLeftButton} ${textAlign === 'left' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Align left">
      <AlignLeftIcon />
    </button>
  )
}

export default AlignLeftButton
