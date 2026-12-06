import { useState, useEffect } from 'react'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

// check min/max for each,
// maximum of 42 characters per line, 2 lines max
// and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

function CaptionTime({ start, end, onChange, duration }) {
  const [errors, setErrors] = useState({})
  
  const rules = {
    required: value => value !== '',
    isNumber: value => Number.isFinite(value),
    nonNegative: value => value >= 0,
    beforeDuration: (value, duration) => value < duration,
    withinDuration: (value, duration) => value <= duration,
    beforeEnd: (value, end) => value < end,
    afterStart: (value, start) => value > start,
    minDuration: (value, {otherValue, field}) => 
      field === 'start' ? otherValue - value >= 1 : value - otherValue >= 1
  }

  const errorMessages = {
    required: () => 'This field is required.',
    isNumber: () => 'Value must be a valid number.',
    nonNegative: () => 'Must be a non-negative number.',
    beforeDuration: () => 'Must begin before the video ends.',
    withinDuration: () => 'Must not exceed the video duration.',
    beforeEnd: () => 'Must be before caption end time.',
    afterStart: () => 'Must be after caption start time.',
    minDuration: () => `Caption duration must be at least 1 second.`
  }

  const individualSchema = {
    start: {
      required: true,
      isNumber: true,
      nonNegative: true,
      beforeDuration: duration - 1
    },
    end: {
      required: true,
      isNumber: true,
      nonNegative: true,
      withinDuration: duration,
    }
  }

  const createComparisonSchema = (start, end) => ({
    start: {
      beforeEnd: end,
      minDuration: { otherValue: end, field: 'start' }
    },
    end: {
      afterStart: start,
      minDuration: { otherValue: start, field: 'end' }
    }
  })
  
  const validate = (value, field, schema) => {
    for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
      if (!rules[ruleKey](value, ruleValue)) {
        return { isValid: false, message: errorMessages[ruleKey](ruleValue) }
      }
    }
    return { isValid: true }
  }

  const handleOnChange = event => {
    const { id, value } = event.target
    const newValue = Number(value)
    const first = validate(newValue, id, individualSchema) 
    if (!first.isValid) {
      return setErrors({ [id]: first.message })
    }
    const nextStart = id === 'start' ? newValue : start
    const nextEnd = id === 'end' ? newValue : end
    const comparisonSchema = createComparisonSchema(nextStart, nextEnd)
    const second = validate(newValue, id, comparisonSchema)
    if (!second.isValid) {
      return setErrors({ [id]: second.message })
    }
    const otherField = id === 'start' ? 'end' : 'start'
    const otherValue = otherField === 'start' ? start : end
    const third = validate(otherValue, otherField, comparisonSchema)
    if (!third.isValid) {
      return setErrors({ [otherField]: third.message })
    }
    setErrors({})
    onChange(event)
  }

  // consider a slider along with inputs
  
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
        onChange={handleOnChange}
        required={true} />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={handleOnChange}
        required={true} />
    </div>
  )
} 

export default CaptionTime
