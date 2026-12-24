import StikeThroughIcon from '../../icons/StikeThroughIcon/StikeThroughIcon'
import styles from './StikeThroughButton.module.css'

function StikeThroughButton({ textDecoration, setTextDecoration }) {

  // textDecoration has many other options, ex. red/wavy etc.
  const onClick = event => {
    setTextDecoration(prev => ({ ...prev, textDecoration: 'line-through' }))
  }

  return (
    <button className={`${styles.stikeThroughButton} ${textDecoration === 'line-through' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="Strike through">
      <StikeThroughIcon size={16} />
    </button>
  )
}

export default StikeThroughButton
