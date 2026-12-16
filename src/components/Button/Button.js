import { useState } from 'react'
import styles from './Button.module.css'

function Button({ id, className = '', label, icon, onClick, children }) {

  const handleOnClick = event => {
    navigator.vibrate?.(50)
    onClick()
  }

  return (
    <button id={id} className={`${styles.button} ${className}`} onClick={handleOnClick}>
      {children}
    </button>
  )
}

export default Button
