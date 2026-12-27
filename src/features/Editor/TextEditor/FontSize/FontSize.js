import AngleUpIcon from '../../../../components/icons/AngleUpIcon/AngleUpIcon'
import AngleDownIcon from '../../../../components/icons/AngleDownIcon/AngleDownIcon'
import styles from './FontSize.module.css'

function FontSize({ fontSize, setFontSize }) {
  
  const onChange = event => {
    setFontSize(prev => ({ ...prev, fontSize: event.target.value }))
  }

  return (
    <div className={styles.fontSize}>
      <select value={fontSize} onChange={onChange} aria-label="Font size">
        <option value="9px">9px</option>
        <option value="10px">10px</option>
        <option value="11px">11px</option>
        <option value="12px">12px</option>
        <option value="13px">13px</option>
        <option value="14px">14px</option>
        <option value="15px">15px</option>
        <option value="16px">16px</option>
        <option value="17px">17px</option>
        <option value="18px">18px</option>
        <option value="19px">19px</option>
        <option value="20px">20px</option>
        <option value="21px">21px</option>
        <option value="22px">22px</option>
        <option value="23px">23px</option>
        <option value="24px">24px</option>
      </select>
      <div>
        <AngleUpIcon size={12} />
        <AngleDownIcon size={12} />
      </div>
    </div>
  )
}

export default FontSize
