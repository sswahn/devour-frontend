import LineHeightIcon from '../../icons/LineHeightIcon/LineHeightIcon'
import styles from './LineHeight.module.css'

function LineHeight() {

  const onClick = event => {
    
  }
  
  return (
    <button className={styles.lineHeight} onClick={onClick} type="button" aria-label="Line height">
      <LineHeightIcon size={12} />
    </button>
  )
}

export default LineHeight
