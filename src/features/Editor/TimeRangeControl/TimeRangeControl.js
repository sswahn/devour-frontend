import { useState, useEffect } from 'react'
import { add, subtract } from '../../../utilities/math'
import { formatMicroSeconds, parseTimeToMicroseconds } from '../../../utilities/time'
import { createIndividualSchema, createComparisonSchema } from './schema'
import { validator } from './validator'
import TimeInput from './TimeInput/TimeInput'
import LinkButton from './LinkButton/LinkButton'
import RangeSlider from './RangeSlider/RangeSlider'
import styles from './TimeRangeControl.module.css'

// fix time calculation to handle us (micro seconds)
// fix range slider

function TimeRangeControl({ start, end, duration, seek, setTimeRange }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})

  const increment = id => {
    // setDraft(prev => ({ ...prev, [id]: add(prev[id], 0.01) }))
    console.log('initial start: ', draft.start)
    setDraft(prev => ({ ...prev, [id]: parseTimeToMicroseconds(prev[id]) + 10_000 }))
  }
  
  const decrement = id => {
    // setDraft(prev => ({ ...prev, [id]: subtract(prev[id], 0.01) }))
    setDraft(prev => ({ ...prev, [id]: parseTimeToMicroseconds(prev[id]) - 10_000 }))
  }

  const onChange = ({ target: { id, value } }) => {
    setErrors(prev => {
      const next = { ...prev }
      delete next[id]
      return next
    })
    const formatSchema = createFormatSchema()
    const format = validator(value, id, formatSchema)
    if (!format.isValid) {
      return setErrors(prev => ({ ...prev, [id]: format.message }))
    }
    console.log('initial value: ', value)
    const parsedValue = parseTimeToMicroseconds(value)
    console.log('parsed value: ', parsedValue)
    const nextDraft = { ...draft, [id]: parsedValue }
    setDraft(nextDraft)
    
    const individualSchema = createIndividualSchema(duration)
    const individual = validator(parsedValue, id, individualSchema) 
    if (!individual.isValid) {
      return setErrors(prev => ({ ...prev, [id]: individual.message }))
    }
    const comparisonSchema = createComparisonSchema(nextDraft.start, nextDraft.end)
    const comparison = validator(parsedValue, id, comparisonSchema)
    if (!comparison.isValid) {
      return setErrors(prev => ({ ...prev, [id]: comparison.message }))
    }
    setTimeRange({ target: { id, value: parsedValue } })
  }

  const handleSliderChange = data => {
    // slider only needs to change draft/ input values, 
    // which will trigger onChange validation
    setDraft({ start: data.min, end: data.max })
  }

  return (
    <div className={styles.timeRangeControl}>
      <TimeInput
        id="start"
        label="Start"
        value={formatMicroSeconds(draft.start)}
        error={errors.start}
        increment={increment}
        decrement={decrement}
        onChange={onChange}
        required={true} 
      />
      <LinkButton duration={draft.end - draft.start} />
      <TimeInput
        id="end"
        label="End"
        value={formatMicroSeconds(draft.end)}
        error={errors.end}
        increment={increment}
        decrement={decrement}
        onChange={onChange}
      />
     
      {/*

       <RangeSlider value={draft.end - draft.start} max={duration} onChange={handleSliderChange} />
      
      <div>
        <label htmlFor="draftDuration">
          {`Duration: ${formatedDuration}s`}
        </label>
        <input 
          id="draftDuration"
          value={draftDuration}
          onChange={onChange} 
          type="range" 
          name="draftDuration" 
          min="1" 
          max={duration} 
          step=".01"
          aria-valuetext={draftDuration} />
      </div> */}
    </div>
  )
} 

export default TimeRangeControl
