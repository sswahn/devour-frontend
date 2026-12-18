import DecreaseButton from '../DecreaseButton/DecreaseButton'
import IncreaseButton from '../IncreaseButton/IncreaseButton'
import Input from '../../../components/Input/Input'

function TimeInput({ id, label, value, error, increase, decrease, onChange }) {
  
  return (
    <div>
      <DecreaseButton decrease={decrease} />
      <Input
        id="start"
        type="text" 
        label="Start"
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
