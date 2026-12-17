import Button from '../../../components/Button/Button'
import CircleRightIcon from '../../../components/icons/CircleRightIcon/CircleRightIcon'

function NextButton({ openPublisher }) {

  const onClick = event => {
    openPublisher()
  }

  return (
    <Button onClick={onClick}>
      <CircleRightIcon />
      <span>Preview</span>
    </Button>
  )
}

export default NextButton
