import FontIcon from '../../Icons/FontIcon/FontIcon'
import styles from './FontColorButton.module.css'

function FontColorButton({ activeDropdown, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown(event.target.id)
  }

  return (
    <button id="color" className={`${styles.fontColorButton} ${activeDropdown === 'color' ? styles.isActive : ''}`} onClick={onClick} type="button" aria-label="font color">
      <FontIcon size={16} />
      <div></div>
    {/*
    instead:
    
    show color on round div
    show hex value ex. #FFFFFF
  */}
    </button>
  )
}

export default FontColorButton
