import AlignLeftIcon from '../../Icons/AlignLeftIcon/AlignLeftIcon'
import styles from './AlignLeftButton.module.css'

function AlignLeftButton({ fontWeight, setFontWeight }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setFontWeight(prev => ({ ...prev, fontWeight: prev.fontWeight === 'bold' ? 'normal' : 'bold' }))
  }
  
  return (
    <button className={`${styles.alignLeftButton} ${fontWeight === 'bold' ? styles.isActive : ''} `} onClick={onClick} type="button" aria-label="Align left">
      <BoldIcon size={16} />
    </button>
  )
}

export default AlignLeftButton
