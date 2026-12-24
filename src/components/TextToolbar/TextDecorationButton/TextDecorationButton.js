import StikeThroughIcon from '../../icons/StikeThroughIcon/StikeThroughIcon'
import styles from './TextDecorationButton.module.css'

function TextDecorationButton({ textDecoration, setTextDecoration }) {

  // textDecoration has many other options, ex. red/wavy etc.
  const onClick = event => {
    setTextDecoration(prev => ({ ...prev, textDecoration: 'line-through' }))
  }

  return (
    <button className={`${styles.textDecorationButton} ${textDecoration === 'line-through' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Strike through">
      <StikeThroughIcon size={16} />
    </button>
  )
}

export default TextDecorationButton
