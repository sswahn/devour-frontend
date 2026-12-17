import Button from '../../../components/Button/Button'
import SpliceVideoIcon from '../../../components/icons/SpliceVideoIcon/SpliceVideoIcon'

function SpliceButton({ openMenu }) {

  const onClick = event => {
    openMenu('spliceToolMenu')
  }

  return (
    <Button onClick={onClick} aria-haspopup="dialog">
      <SpliceVideoIcon />
      <span>Splice</span>
    </Button>
  )
}

export default SpliceButton
