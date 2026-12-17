import Button from '../../../components/Button/Button'
import MotionIcon from '../../../components/icons/MotionIcon/MotionIcon'

function CrankingButton({ openMenu }) {

  const onClick = event => {
    openMenu('crankingMenu')
  }

  return (
    <Button onClick={onClick} aria-haspopup="dialog">
      <MotionIcon />
      <span>Speed</span>
    </Button>
  )
}

export default CrankingButton
