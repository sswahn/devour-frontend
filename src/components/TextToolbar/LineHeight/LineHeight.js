import LineHeightIcon from '../../icons/LineHeightIcon/LineHeightIcon'
import styles from './LineHeight.module.css'

function LineHeight({ lineHeight }) {

  const onClick = event => {
    
  }
  
  return (
    <button className={styles.lineHeight} onClick={onClick} type="button" aria-label="Line height">
      <LineHeightIcon size={12} />
      <span>{lineHeight}</span>
    </button>
  )
}

export default LineHeight
