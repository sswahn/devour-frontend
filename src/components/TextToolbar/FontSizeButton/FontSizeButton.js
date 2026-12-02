import TextHeightIcon from '../../Icons/TextHeightIcon/TextHeightIcon'
import styles from './FontSizeButton.module.css'

function FontSizeButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }

  return (
    <button id="fontSize" className={`${styles.fontSizeButton} ${activeDropdown === 'fontSize' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="font size">
      <TextHeightIcon size={16} />
    </button>
  )
}

export default FontSizeButton
