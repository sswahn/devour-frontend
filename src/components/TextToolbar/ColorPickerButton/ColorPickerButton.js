import PaletteIcon from '../../Icons/PaletteIcon/PaletteIcon'
import styles from './ColorPickerButton.module.css'

function ColorPickerButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }

  return (
    <button id="colorPicker" className={`${styles.colorPickerButton} ${activeDropdown === 'colorPicker' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="open color picker">
      <PaletteIcon size={16} />
    </button>
  )
}

export default ColorPickerButton
