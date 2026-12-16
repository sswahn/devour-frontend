import { useState } from 'react'
import styles from './Button.module.css'

function Button({ id = '', className = '', type = 'button', onClick,  children,  {...rest} }) {

  const handleOnClick = event => {
    navigator.vibrate?.(50)
    onClick()
  }

  return (
    <button id={id} className={`${styles.button} ${className}`} onClick={handleOnClick} type={type} {...rest}>
      {children}
    </button>
  )
}

export default Button
