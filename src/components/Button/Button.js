import { useState } from 'react'
import styles from './Button.module.css'

function Button({ id, className = '', label, icon, onClick }) {

  return (
    <button id={id} className={`${styles.button} ${className}`} onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default Button
