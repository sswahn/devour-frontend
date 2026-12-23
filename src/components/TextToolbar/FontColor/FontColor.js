import styles from './FontColor.module.css'

function FontColor({ color, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown('color')
  }

  return (
    <button className={styles.fontColor} onClick={onClick} type="button" aria-label="Font color">
      <div></div>
      <span>{color}</span>
    </button>
  )
}

export default FontColor
