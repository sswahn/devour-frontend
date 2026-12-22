import AngleUpIcon from '../../icons/AngleUpIcon/AngleUpIcon'
import styles './FontSize.module.css'

function FontSize({ fontSize, setFontSize }) {
  
  const increment = event => {
    if (fontSize > 24) {
      return alert('Reached maximum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: fontSize.split('px').at(0) + 1 }))
  }

  const decrement = event => {
    if (fontSize < 9) {
      return alert('Reached minmum font size.')
    }
    setFontSize(prev => ({ ...prev, fontSize: fontSize.split('px').at(0) - 1 }))
  }

  const onKeyDown = event => {
    if (!['Tab', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
    }
  }

  return (
    <div className={styles.fontSize}>
      <span>{fontSize}</span>
      <button onClick={increment}><AngleUpIcon size={8} /></button>
      <button onClick={decrement}>down</button>
    </div>
  )
}

export default FontSize
