import HomeIcon from '../../Icons/HomeIcon/HomeIcon'
import Button from '../../Button/Button'

function HomeButton() {

  const onClick = event => {
    window.scrollTo({
      behavior: 'smooth',
      top: 0
    })
  }
  
  return (
    <Button onClick={onClick} aria-label="scroll to top">
      <HomeIcon />
      <span>Home</span>
    </Button>
  )
}

export default HomeButton
