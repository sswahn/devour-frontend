import styles from './Switch.module.css'

function Switch({ isClicked, setIsClicked }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setIsClicked(prev => !prev)
  }

  return (
    <button className={styles.toggleBtn} onClick={onClick} type="button" role="switch" aria-label="Toggle setting" aria-pressed={isClicked}>
      <span className={styles.thumb}></span>
    </button>
  )
}

export default Switch
