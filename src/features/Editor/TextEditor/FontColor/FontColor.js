import { useRef } from 'react'
import AngleDownIcon from '../../../../components/icons/AngleDownIcon/AngleDownIcon'
import styles from './FontColor.module.css'

function FontColor({ color, setColor }) {
  const inputRef = useRef(null) 

  const onClick = event => {
    navigator.vibrate?.(50)
    inputRef.current.click()
  }

  const onChange = event => {
    setColor(prev => ({ ...prev, color: event.target.value }))
  }

  return (
    <button className={styles.fontColor} onClick={onClick} type="button" aria-label="Font color">
      {/* <div style={{backgroundColor: color}}>&nbsp;</div> */}
      <input ref={inputRef} type="color" value={color} onChange={onChange} colorspace="display-p3" alpha="true" />
      <span>{color}</span>
      <div>
        <AngleDownIcon size={12} />
      </div>
    </button>
  )
}

export default FontColor
