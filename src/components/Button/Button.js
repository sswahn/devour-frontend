import { useState } from 'react'
import styles from './Button.module.css'

function Button({ id, className = '', label, icon, onClick }) {

  const handleOnClick = event => {
    navigator.vibrate?.(50)
    onClick()
  }

  return (
    <button id={id} className={`${styles.button} ${className}`} onClick={handleOnClick}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default Button
