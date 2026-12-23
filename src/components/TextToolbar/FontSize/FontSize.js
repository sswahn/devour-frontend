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
        <button onClick={increment}><AngleUpIcon size={14} /></button>
        <button onClick={decrement}><AngleDownIcon size={14} /></button>
      </div>
    </div>
  )
}

export default FontSize
