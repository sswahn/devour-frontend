import { useState } from 'react'

function Button({ id, className = '', label, icon, onClick }) {

  return (
    <button id={id} className={`button ${className}`} onClick={onClick} aria-label={label}>
      {icon}
      <span>{label}</span>
    </Button>
  )
}

export default Button
