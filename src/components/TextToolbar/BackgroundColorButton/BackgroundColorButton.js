import PaletteIcon from '../../Icons/PaletteIcon/PaletteIcon'
import styles from './BackgroundColorButton.module.css'

function BackgroundColorButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }

  return (
    <button id="backgroundColor" className={`${styles.backgroundColorButton} ${activeDropdown === 'backgroundColor' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="background color">
      <PaletteIcon size={16} />
      <div></div>
    </button>
  )
}

export default BackgroundColorButton
