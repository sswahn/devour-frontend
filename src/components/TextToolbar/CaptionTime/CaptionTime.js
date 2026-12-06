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
  // consider a slider along with inputs
  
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
    minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
  }

  // consider updating primary validation with schema object rather than function param
  const individualSchema = {
    start: {
      required: true, // must execute first
      isNumber: true,
      nonNegative: true,
      beforeDuration: duration - 1,

    },
    end: {
      required: true, // must execute first
      isNumber: true,
      nonNegative: true,
      withinDuration: duration,
    }
  }

  const comparisonSchema = {
    start: {
      beforeEnd: end,
      minDuration: { field: 'start', start, end, min: 1 }
    },
    end: {
      afterStart: start,
      minDuration: { field:'end', start, end, min: 1 }
    }
  }
  
  const validate = (value, field) => {
    for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
      if (!individualRules[ruleKey](value, ruleValue)) {
        return { isValid: false, message: errorMessages[ruleKey](ruleValue) }
      }
    }
    return { isValid: true }
  }

  const validateTimeRange = (value, field) => {
    const otherValue = field === 'start' ? end : start


    const isValidRange = field === 'start'
      ? value < otherValue, // beforeEnd
      : value > otherValue // afterStart
    
    const isValidMinDuration = field === 'start'
      ? otherValue - value >= 1
      : value - otherValue >= 1
  
    return isValidRange && isValidMinDuration
      ? { isValid: true }
      : {
          isValid: false,
          message: 'Caption duration must be at least 1 second.'
        }
  }

  const handleOnChange = event => {
    const { id, value } = event.target
    const first = validate(Number(value), id) 
    if (!first.isValid) {
      return setErrors({ [id]: first.message })
    }
    // Validate the other field against the latest value.
    const otherField = id === 'start' ? 'end' : 'start'
    const otherValue = otherField === 'start' ? start : end

    // This needs a reference to the new value,
    // Also its a different in that it only needs to perform time comparisons, not other basic validation
    // might be worth creating a new validation function just for comparision.
    const second = validate(Number(otherValue), otherField)
    if (!second.isValid) {
      return setErrors({ [otherField]: second.message })
    }
    setErrors({})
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
