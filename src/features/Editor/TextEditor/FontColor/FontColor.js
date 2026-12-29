import AngleDownIcon from '../../../../components/icons/AngleDownIcon/AngleDownIcon'
import styles from './FontColor.module.css'

function FontColor({ color, openDropdown }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openDropdown('colorPicker')
  }

  return (
    <button className={styles.fontColor} onClick={onClick} type="button" aria-label="Font color">
      {/* <div style={{backgroundColor: color}}>&nbsp;</div> */}
      <input className={styles.colorPicker} type="color" value={color}>
      <span>{color}</span>
      <div>
        <AngleDownIcon size={12} />
      </div>
    </button>
  )
}

export default FontColor
