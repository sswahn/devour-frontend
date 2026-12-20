import DecrementButton from '../DecrementButton/DecrementButton'
import IncrementButton from '../IncrementButton/IncrementButton'
import Input from '../../../../components/Input/Input'
import styles from './TimeInput.module.css'

function TimeInput({ id, label, value, error, increment, decrement, onChange }) {
  
  return (
    <div className={styles.timeInput}>
      <DecrementButton id={id} decrement={decrement} />
      <Input
        id={id}
        type="text" 
        label={label}
        value={value}
        error={error}
        onChange={onChange}
        required={true} 
      />
      <IncrementButton id={id} increment={increment} />
    </div>
  )
}

export default TimeInput
