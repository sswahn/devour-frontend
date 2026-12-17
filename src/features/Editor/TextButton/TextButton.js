import Button from '../../../components/Button/Button'
import TextIcon from '../../../components/icons/TextIcon/TextIcon'

function TextButton({ openMenu }) {

  const onClick = event => {
    openMenu('textMenu')
  }
  
  return (
    <Button onClick={onClick} aria-haspopup="dialog">
      <TextIcon />
      <span>Text</span>
    </Button>
  )
}

export default TextButton
