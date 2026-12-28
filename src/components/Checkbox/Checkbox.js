import { useRef } from 'react'
import CheckedIcon from '../Icons/CheckboxIcon/CheckedIcon.js'
import UncheckedIcon from '../Icons/CheckboxIcon/UncheckedIcon.js'
import styles from './Checkbox.module.css'

function Checkbox({ id = null, label = null, checked, onChange }) {
  const checkboxRef = useRef(null)

  const action = () => {
    checkboxRef.current.click()
  }

  const onClick = event => {
    navigator.vibrate?.(50)
    action()
  }

  const onKeyDown = event => {
    if (event.key === 'Enter') {
      action()
    }
  }

  return (
    <button className={styles.checkbox}>
      {label && <label onClick={onClick} onKeyDown={onKeyDown}>{label}</label>}
      <input ref={checkboxRef} id={id} type="checkbox" checked={checked} onChange={onChange} />
      {checked ? <CheckedIcon size={20} /> : <UncheckedIcon size={20} />}
    </button>
  )
}

export default Checkbox
