import LineHeightIcon from '../../icons/LineHeightIcon/LineHeightIcon'
import AngleDownIcon from '../../icons/AngleDownIcon/AngleDownIcon'
import styles from './LineHeight.module.css'

function LineHeight({ lineHeight, setLineHeight }) {

  const onChange = event => {
    setLineHeight(prev => ({ ...prev, lineHeight: event.target.value }))
  }
  
  return (
    <div className={styles.lineHeight}>
      <div>
        <LineHeightIcon size={16} />
      </div>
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
