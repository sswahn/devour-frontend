import Button from '../../../components/Button/Button'
import GearIcon from '../../../components/icons/GearIcon/GearIcon'

function SettingsButton({ toggleOverlay }) {

  const onClick = event => {    
    toggleOverlay('settings')
  }
  
  return (
    <Button onClick={onClick}>
      <GearIcon />
      <span>Settings</span>
    </Button>
  )
}

export default SettingsButton
