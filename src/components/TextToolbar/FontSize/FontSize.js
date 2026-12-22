import Input from '../../Input/Input'
import styles './FontSize.module.css'

function FontSize({ }) {

  const onKeyDown = event => {
    if (!['Tab', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
    }
  }
  
  return (
    <Input 
      className={styles.fontSize} 
      onKeyDown={onKeyDown}
      type="number" 
      inputmode="numeric" 
      step="1" 
    />
  )
}

export default FontSize
