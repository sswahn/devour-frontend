import LineHeightIcon from '../../../../components/icons/LineHeightIcon/LineHeightIcon'
import AngleDownIcon from '../../../../components/icons/AngleDownIcon/AngleDownIcon'
import styles from './LineHeight.module.css'

function LineHeight({ lineHeight, setLineHeight }) {

  const onChange = event => {
    setLineHeight(prev => ({ ...prev, lineHeight: event.target.value }))
  }
  
  return (
    <div className={styles.lineHeight}>
      <div>
        <LineHeightIcon />
      </div>
      <select value={lineHeight} onChange={onChange} aria-label="Line height">
        <option value="1">1</option>
        <option value="1.15">1.15</option>
        <option value="1.5">1.5</option>
        <option value="2">2</option>
      </select>
      <div>
        <AngleDownIcon size={12} />
      </div>
    </div>
  )
}

export default LineHeight
