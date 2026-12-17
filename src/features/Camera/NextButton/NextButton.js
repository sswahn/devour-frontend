import Button from '../../../components/Button/Button'
import CircleRightIcon from '../../../components/icons/CircleRightIcon/CircleRightIcon'

function NextButton({ openEditor }) {

  const onClick = event => {    
    openEditor()
  }
  
  return (
    <Button onClick={onClick}>
      <CircleRightIcon />
      <span>Editor</span>
    </Button>
  )
}

export default NextButton
