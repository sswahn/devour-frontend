import DecreaseButton from '../DecreaseButton/DecreaseButton'
import IncreaseButton from '../IncreaseButton/IncreaseButton'
import Input from '../../../../components/Input/Input'
import styles from './TimeInput.module.css'

function TimeInput({ id, label, value, error, increase, decrease, onChange }) {
  
  return (
    <div className={styles.timeInput}>
      <DecreaseButton id={id} decrease={decrease} />
      <Input
        id={id}
        type="text" 
        label={label}
        value={value}
        error={error}
        onChange={onChange}
        required={true} 
      />
      <IncreaseButton id={id} increase={increase} />
    </div>
  )
}

export default TimeInput
