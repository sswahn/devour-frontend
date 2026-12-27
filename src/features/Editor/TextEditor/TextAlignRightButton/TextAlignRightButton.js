import AlignRightIcon from '../../../../components/Icons/AlignRightIcon/AlignRightIcon'
import styles from './TextAlignRightButton.module.css'

function TextAlignRightButton({ textAlign, setTextAlign }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: 'right' }))
  }
  
  return (
    <button className={`${styles.textAlignRightButton} ${textAlign === 'right' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Align right">
      <AlignRightIcon size={16} />
    </button>
  )
}

export default TextAlignRightButton
