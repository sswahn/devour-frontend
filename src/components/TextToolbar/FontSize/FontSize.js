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

  // dont use input here use custom buttons to control, and a div to show fontSize state.
  
  return (
    <div className={styles.fontSize}>
      <span>{fontSize}</span>
      <button>up</button>
      <button>down</button>
    </div>
  )
}

export default FontSize
