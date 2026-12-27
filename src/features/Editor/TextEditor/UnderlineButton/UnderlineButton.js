import UnderlineIcon from '../../../../components/Icons/UnderlineIcon/UnderlineIcon'
import styles from './UnderlineButton.module.css'

function UnderlineButton({ textDecoration, setTextDecoration }) {
  
  const onClick = event => {
    navigator.vibrate?.(50)
    setTextDecoration(prev => {
      const next = new Set(prev)
      next.has('underline') ? next.delete('underline') : next.add('underline')
      return { ...prev, textDecoration: Array.from(next).join(' ') || 'none' }
    })
  }
  
  return (
    <button className={`${styles.underlineButton} ${textDecoration === 'underline' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Underline">
      <UnderlineIcon size={16} />
    </button>
  )
}

export default UnderlineButton
