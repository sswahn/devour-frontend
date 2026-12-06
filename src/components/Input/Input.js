import { useState, useRef, useEffect } from 'react'
import styles from './Input.module.css'

const Input = ({ id, type, label, inputMode, autoComplete, error, onChange, required = false, ...props }) => {
  const [errorMessage, setErrorMessage] = useState('')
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

  const handleError = err => {
    if (err) {
      setErrorMessage(err)
    }
  }

  const handleOnChange = event => {
    onChange?.(event)
    if (errorMessage) {
      setErrorMessage('') // reset
    }
  }

  useEffect(() => {
    if (errorMessage) {
      focusInvalidInput()
    }
  }, [errorMessage])

  useEffect(() => {
    if (error) {
      handleError(error)
    }
  }, [error])
  
  return (
    <div className={styles.input}>
      <label htmlFor={id}>{label}:{/* needs opt-in: required && <span>*</span> */}</label>
      <input 
        ref={inputRef}
        id={id} 
        className={errorMessage ? styles.invalid : ''}
        name={id}
        type={type}
        onChange={handleOnChange}
        inputMode={inputMode} 
        autoComplete={autoComplete}
        aria-invalid={errorMessage ? true : undefined} 
        aria-errormessage={errorMessage ? `error-${id}` : undefined}
        aria-required={required}
        {...props} />
      {errorMessage && <p id={`error-${id}`} role="alert">{errorMessage}</p>}
    </div>
  )
}

export default Input
