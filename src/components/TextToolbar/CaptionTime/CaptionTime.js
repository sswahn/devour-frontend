import { useState } from 'react'
import useDebounce from '../../../hooks/useDebounce'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

// check min/max for each,
// maximum of 42 characters per line, 2 lines max
// and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

function CaptionTime({ start, end, onChange, duration }) {
  const [errors, setErrors] = useState({})
  // consider a slider along with inputs
  // use onBlur to validate other input in current input
  
  const rules = {
    required: value => value !== '',
    isNumber: value => Number.isFinite(value),
    nonNegative: value => value >= 0,
    beforeDuration: (value, duration) => value < duration,
    withinDuration: (value, duration) => value <= duration,
    beforeEnd: (value, end) => value < end,
    afterStart: (value, end) => value > start,
    minDuration: (value, { start, end, min }) => end - value >= min
  }

  const errorMessages = {
    required: 'This field is required.',
    isNumber: 'Value must be a valid number.',
    nonNegative: 'Must be a non-negative number.',
    beforeDuration: 'Must be before the video ends.',
    withinDuration: 'Must not exceed the video duration.',
    beforeEnd: 'Must be before caption end time.',
    afterStart: 'Must be after caption start time.',
    minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
  }
  
  const validate = (value, schema) => {
    for (const [name, param] of Object.entries(schema)) {
      if (!rules[name](value, param)) {
        const message = messages[name]
        throw new Error(
          typeof message === 'function' ? message(param) : message
        )
      }
    }
  }

  const onStartChange = useDebounce(event => {
    try {
      const value = Number(event.target.value)
      validateStart(value)
      validator.editor.start(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)

  const onEndChange = useDebounce(event => {
    try {
      const value = Number(event.target.value)
      validateEnd(value)
      validator.editor.end(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)
  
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
        onBlur={}
        required={true} />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={onEndChange}
        onBlur={}
        required={true} />
    </div>
  )
} 

export default CaptionTime
