import StikeThroughIcon from '../../icons/StikeThroughIcon/StikeThroughIcon'
import styles from './StrikeThroughButton.module.css'

function StrikeThroughButton({ textDecoration, setTextDecoration }) {

  // textDecoration has many other options, ex. red/wavy etc.
  
  const onClick = event => {
    navigator.vibrate?.(50)
    setTextDecoration(prev => {
      const next = new Set(prev)
      next.has('line-through') ? next.delete('line-through') : next.add('line-through')
      return { ...prev, textDecoration: Array.from(next).join(' ') || 'none' }
    })
  }

  return (
    <button className={`${styles.strikeThroughButton} ${textDecoration === 'line-through' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Strike through">
      <StikeThroughIcon size={16} />
    </button>
  )
}

export default StrikeThroughButton
