import AngleUpIcon from '../../icons/AngleUpIcon/AngleUpIcon'
import AngleDownIcon from '../../icons/AngleDownIcon/AngleDownIcon'
import styles from './FontSize.module.css'

function FontSize({ fontSize, setFontSize }) {
  
  const increment = event => {
    const size = parseInt(fontSize)
    if (size >= 24) {
      return alert('Reached maximum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: `${size + 1}px` }))
  }

  const decrement = event => {
    const size = parseInt(fontSize)
    if (size <= 9) {
      return alert('Reached minimum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: `${size - 1}px` }))
  }

  // make a select dropdown that looks like a number input (up/down angles)

  return (
    <div className={styles.fontSize}>
      <span>{fontSize}</span>
      <div>
        <AngleUpIcon size={14} />
        <AngleDownIcon size={14} />
      </div>
      <select aria-label="Font size">
        <option value="9px">9px</option>
        <option value="10px">10px</option>
        <option value="11px">11px</option>
        <option value="12px">12px</option>
        <option value="13px">13px</option>
        <option value="14px" selected>14px</option>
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
    </div>
  )
}

export default FontSize
