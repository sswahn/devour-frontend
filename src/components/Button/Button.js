import styles from './Button.module.css'

function Button({ className = '', type = 'button', onClick,  children,  ...props }) {

  const handleOnClick = event => {
    navigator.vibrate?.(50)
    onClick()
  }

  return (
    <button className={`${styles.button} ${className}`} onClick={handleOnClick} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button
