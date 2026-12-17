import Button from '../../../components/Button/Button'
import SunIcon from '../../../components/Icons/SunIcon/SunIcon'
import DarkSunIcon from '../../../components/Icons/SunIcon/DarkSunIcon'

function LightButton({ light, toggleLight }) {

  const onClick = event => {
    toggleLight()
  }
  
  return (
    <Button onClick={onClick}>
      {light ? <DarkSunIcon /> : <SunIcon />}
      <span>Light</span>
    </Button>
  )
}

export default LightButton
