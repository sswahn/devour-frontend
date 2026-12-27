import UnderlineIcon from '../../Icons/UnderlineIcon/UnderlineIcon'
import styles from './UnderlineButton.module.css'

function UnderlineButton({ textDecoration, setTextDecoration }) {

  const [decorations, setDecorations] = useState(new Set())

  const toggleDecoration = type => {
    setDecorations((prev) => {
      const next = new Set(prev)
      if (next.has(type)) {
        next.delete(type)
      } else {
        next.add(type)
      }
      return next
    })
  }

  // Converts Set to 'underline', 'line-through', 'underline line-through', or 'none'
  const textDecorationValue = Array.from(decorations).join(' ') || 'none'

  
  const onClick = event => {
    navigator.vibrate?.(50)
    setTextDecoration(prev => ({ ...prev, textDecoration: prev.textDecoration === 'underline' ? 'none' : 'underline' }))
  }
  
  return (
    <button className={`${styles.underlineButton} ${textDecoration === 'underline' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="underline">
      <UnderlineIcon size={16} />
    </button>
  )
}

export default UnderlineButton
