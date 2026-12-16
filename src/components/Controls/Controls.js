import styles from 'Controls.module.css'

function Controls({ children }) {

  return (
    <section className={styles.controls}>
      {children}
    </section>
  )
}

export default Controls
