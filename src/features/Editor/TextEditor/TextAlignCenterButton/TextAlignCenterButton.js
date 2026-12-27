import AlignCenterIcon from '../../../../components/Icons/AlignCenterIcon/AlignCenterIcon'
import styles from './TextAlignCenterButton.module.css'

function TextAlignCenterButton({ textAlign, setTextAlign }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setTextAlign(prev => ({ ...prev, textAlign: 'center' }))
  }
  
  return (
    <button className={`${styles.textAlignCenterButton} ${textAlign === 'center' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Align center">
      <AlignCenterIcon size={16} />
    </button>
  )
}

export default TextAlignCenterButton
