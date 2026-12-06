import { useState, useRef, useEffect } from 'react'
import styles from './Input.module.css'

const Input = ({ id, type, label, inputMode, autoComplete, error, onChange, required = false, ...props }) => {
  const inputRef = useRef(null)

  const focusInvalidInput = () => {
    const form = inputRef.current?.form 
    if (!form) {
      return
    }
    const invalidInput = [...form.elements].find(
      input => input.hasAttribute('aria-invalid')
    )
    invalidInput.focus()
  }
  
  return (
    <div className={styles.input}>
      <label htmlFor={id}>{label}:{/* needs opt-in: required && <span>*</span> */}</label>
      <input 
        ref={inputRef}
        id={id} 
        className={error ? styles.invalid : ''}
        name={id}
        type={type}
        onChange={onChange}
        inputMode={inputMode} 
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined} 
        aria-errormessage={error ? `error-${id}` : undefined}
        aria-required={required}
        {...props} />
      {error && <p id={`error-${id}`} role="alert">{error}</p>}
    </div>
  )
}

export default Input
