import DecreaseButton from '../DecreaseButton/DecreaseButton'
import IncreaseButton from '../IncreaseButton/IncreaseButton'
import Input from '../../../../components/Input/Input'
import styles from './TimeInput.module.css'

function TimeInput({ id, label, value, error, increase, decrease, onChange }) {
  
  return (
    <div className={styles.timeInput}>
      <DecreaseButton decrease={decrease} />
      <Input
        id={id}
        type="text" 
        label={label}
        value={value}
        error={error}
        onChange={onChange}
        required={true} 
      />
      <IncreaseButton increase={increase} />
    </div>
  )
}

export default TimeInput
