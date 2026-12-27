import BoldIcon from '../../../../components/Icons/BoldIcon/BoldIcon'
import styles from './BoldButton.module.css'

function BoldButton({ fontWeight, setFontWeight }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setFontWeight(prev => ({ ...prev, fontWeight: prev.fontWeight === 'bold' ? 'normal' : 'bold' }))
  }
  
  return (
    <button className={`${styles.boldButton} ${fontWeight === 'bold' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="bold">
      <BoldIcon size={16} />
    </button>
  )
}

export default BoldButton
