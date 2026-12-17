import styles from './GridlinesOverlay.module.css'

function GridlinesOverlay() {

  return (
    <div className={styles.gridlinesOverlay} aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => (
        <div key={index} className={styles.gridCell} />
      ))}
    </div>
  )
}

export default GridlinesOverlay
