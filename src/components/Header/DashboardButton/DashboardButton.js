import { useRef } from 'react'
import { overlay } from '../../../config'
import useOverlay from '../../../hooks/useOverlay'
import Button from '../../Button/Button'
import LineChartIcon from '../../Icons/LineChartIcon/LineChartIcon'

function DashboardButton() {
  const buttonRef = useRef(null)
  const { openOverlay } = useOverlay()
  
  const onClick = event => {
    openOverlay(overlay.dashboard, buttonRef.current)
  }
  
  return (
    <Button ref={buttonRef} onClick={onClick}>
      <LineChartIcon />
      <span>Insights</span>
    </Button>
  )
}

export default DashboardButton
