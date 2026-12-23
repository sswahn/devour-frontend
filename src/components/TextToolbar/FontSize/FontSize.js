import AngleUpIcon from '../../icons/AngleUpIcon/AngleUpIcon'
import AngleDownIcon from '../../icons/AngleDownIcon/AngleDownIcon'
import styles from './FontSize.module.css'

function FontSize({ fontSize, setFontSize }) {
  
  const increment = event => {
    const size = Number(fontSize.split('px').at(0))
    if (size > 24) {
      return alert('Reached maximum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: `${size + 1}px` }))
  }

  const decrement = event => {
    const size = Number(fontSize.split('px').at(0))
    if (size < 9) {
      return alert('Reached minimum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: `${size - 1}px` }))
  }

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
