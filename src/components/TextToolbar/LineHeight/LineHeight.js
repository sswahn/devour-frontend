import LineHeightIcon from '../../icons/LineHeightIcon/LineHeightIcon'
import styles from './LineHeight.module.css'

function LineHeight({ lineHeight }) {

  const onChange = event => {
    
  }
  
  return (
    <div className={styles.lineHeight}>
      <select value={lineHeight} onChange={onChange} aria-label="Line height">
        <option value="9px">9px</option>
        <option value="10px">10px</option>
      </select>
      <div>
        <AngleDownIcon size={12} />
      </div>
    </div>
  )
}

export default LineHeight
