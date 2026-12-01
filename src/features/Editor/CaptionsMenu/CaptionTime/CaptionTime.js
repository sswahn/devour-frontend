import { useState } from 'react'
import Input from '../../../../components/Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ activeCaption, updateActiveCaption, errors }) {
  const [errorMessage, setErrorMessage] = useState('')
  
  return (
    <div className={styles.captionTime}>
      <Input
        id="start"
        inputMode="decimal"
        type="number" 
        step="any"
        label="Start"
        value={activeCaption.start.toFixed(2)} // get default value from timeline
        error={errors.start}
        onChange={updateActiveCaption}
        required />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={activeCaption.end.toFixed(2)} // get default value from timeline and add 3 or 4 seconds by default
        error={errors.end}
        onChange={updateActiveCaption}
        required />
    </div>
  )
} 

export default CaptionTime
