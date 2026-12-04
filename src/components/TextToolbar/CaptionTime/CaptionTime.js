import { useState } from 'react'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ start, end, onChange }) {
  const [errors, setErrors] = useState({})

  const validateStart = value => {
    if (value < 0) {
      throw new Error('Caption start time must be a non-negative number.')
    }
    if (value >= end) {
      throw new Error('Caption start time must be before caption end time.')
    }
  }

  const validateEnd = value => {
    if (value <= start) {
      throw new Error('Caption end time must be after caption start time.')
    }
    if (value > videoRef.current.duration) {                                     // need ref or duration
      throw new Error('Caption end time exceeds the video duration.')
    }
  }

  const onStartChange = event => {
    try {
      validateStart(event.target.value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }

  const onEndChange = event => {
    try {
      validateEnd(event.target.value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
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
        onChange={onStartChange}
        required />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={onEndChange}
        required />
    </div>
  )
} 

export default CaptionTime
