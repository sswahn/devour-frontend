import { useState } from 'react'
import { toInteger, add, subtract } from '../../../utilities/math'
import Input from '../../../components/Input/Input'
import styles from './TimeRangeControl.module.css'

function TimeRangeControl({ start, end, onChange, duration }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})

  const individualSchema = {
    start: {
      required: true,
      nonNegative: true,
      pattern: TIME_PATTERN,
      beforeDuration: duration,
    },
    end: {
      required: true,
      nonNegative: true,
      pattern: TIME_PATTERN,
      withinDuration: duration,
    }
  }

  const createComparisonSchema = (start, end) => ({
    start: {
      beforeEnd: end,
      minDuration: { otherValue: end, field: 'start', min: 1 }
    },
    end: {
      afterStart: start,
      minDuration: { otherValue: start, field: 'end', min: 1 }
    }
  })
  
  
  const normalizeEvent = event => {
    const { id, value } = event.target
    const field = id === 'draftDuration' ? 'end' : id
    const newValue = id === 'draftDuration'
      ? add(draft.start, value)
      : value.trim()
    return { field, value: newValue }
  }

  const handleOnChange = event => {
    const { field, value } = normalizeEvent(event)
    setErrors(prev => {
      const next = { ...prev }
      delete next[field]
      return next
    })
    const nextDraft = { ...draft, [field]: value }
    setDraft(nextDraft)
    const first = validator(value, field, individualSchema) 
    if (!first.isValid) {
      return setErrors(prev => ({ ...prev, [field]: first.message }))
    }
    const comparisonSchema = createComparisonSchema(nextDraft.start, nextDraft.end)
    const second = validate(value, field, comparisonSchema)
    if (!second.isValid) {
      return setErrors(prev => ({ ...prev, [field]: second.message }))
    }
    onChange({ target: { id: field, value } })
  }
  
  const formatDecimal = value => {
    if (value === '') {
      return
    }
    // removes trailing 0's from value: 2.00 => 2
    return String(value).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1')
  }
  
  // Protexts subtract from empty strings
  const draftDuration = draft.start === '' || draft.end === ''
      ? ''
      : subtract(draft.end, draft.start)
  
  return (
    <div className={styles.timeRangeControl}>
      <Input
        id="start"
        inputMode="decimal"
        type="number" 
        step="any"
        label="Start"
        value={draft.start}
        error={errors.start}
        onChange={handleOnChange}
        required={true} />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={draft.end}
        error={errors.end}
        onChange={handleOnChange}
        required={true} />

      <div>
        <label htmlFor="draftDuration">
          {`Duration: ${formatDecimal(draftDuration === '' ? '' : draftDuration)} seconds`}
        </label>
        <input 
          id="draftDuration"
          value={draftDuration}
          onChange={handleOnChange} 
          type="range" 
          name="draftDuration" 
          min="1" 
          max={duration} 
          step=".01"
          aria-valuetext={draftDuration} />
      </div>
    </div>
  )
} 

export default TimeRangeControl
