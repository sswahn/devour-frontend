import { useState } from 'react'

function Button({ id, className = '', label, icon, onClick }) {

  return (
    <button id={id} className={`button ${className}`} onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  )
}

export default Button
