import AlignLeftIcon from '../../../../components/Icons/AlignLeftIcon/AlignLeftIcon'
import styles from './TextAlignLeftButton.module.css'

function TextAlignLeftButton({ textAlign, setTextAlign }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: 'left' }))
  }
  
  return (
    <button className={`${styles.textAlignLeftButton} ${textAlign === 'left' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Align left">
      <AlignLeftIcon size={16} />
    </button>
  )
}

export default TextAlignLeftButton
