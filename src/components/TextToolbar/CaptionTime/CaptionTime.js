import { useState } from 'react'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ start, end, onChange, errors }) {
  const [errorMessage, setErrorMessage] = useState('')

  const validateStart = () => {
    if (caption.start < 0) {
      throw new Error('Caption start time must be a non-negative number.')
    }
    if (caption.start >= caption.end) {
      throw new Error('Caption start time must be before caption end time.')
    }
    onChange(event)
  }

  const validateEnd = ({ target: { value } }) => {
    if (caption.end <= caption.start) {
      throw new Error('Caption end time must be after caption start time.')
    }
    if (caption.end > videoRef.current.duration) {
      throw new Error('Caption end time exceeds the video duration.')
    }
    
    onChange(event)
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
