import AlignLeftIcon from '../../Icons/AlignLeftIcon/AlignLeftIcon'
import styles from './TextAlignButton.module.css'

function TextAlignButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }

  // all the components that open dropdowns need controls aria etc.

  return (
    <button id="textAlign" className={`${styles.textAlignButton} ${activeDropdown === 'textAlign' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="text alignment">
      <AlignLeftIcon size={16} />
    </button>
  )
}

export default TextAlignButton
