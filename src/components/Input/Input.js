import { useRef, useEffect } from 'react'
import styles from './Input.module.css'

const Input = ({ id, type, label, inputMode, autoComplete, error, onChange, required = false, ...props }) => {
  const inputRef = useRef(null)

  const focusInvalidInput = () => inputRef.current?.focus()

  useEffect(() => {
    if (error) {
      focusInvalidInput()
    }
  }, [error])
  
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
