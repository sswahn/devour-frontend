import Button from '../../../components/Button/Button'
import GearIcon from '../../../components/icons/GearIcon/GearIcon'

function SettingsButton({ overlay, toggleOverlay }) {

  const onClick = event => {    
    toggleOverlay('settings')
  }
  
  return (
    <Button onClick={onClick} aria-pressed={overlay === 'settings'}>
      <GearIcon />
      <span>Settings</span>
    </Button>
  )
}

export default SettingsButton
