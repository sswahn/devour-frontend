import { useState } from 'react'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ start, end, onChange, errors }) {
  const [errorMessage, setErrorMessage] = useState('')

  const validateStart = () => {
    
  }

  const validateEnd = () => {
    
  }
  
  return (
    <div className={styles.captionTime}>
      <Input
        id="start"
        inputMode="decimal"
        type="number" 
        step="any"
        label="Start"
        value={start.toFixed(2)}
        error={errors.start}
        onChange={onChange}
        required />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={onChange}
        required />
    </div>
  )
} 

export default CaptionTime
