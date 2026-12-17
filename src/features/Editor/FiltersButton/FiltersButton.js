import Button from '../../../components/Button/Button'
import SlidersIcon from '../../../components/Icons/SlidersIcon/SlidersIcon'

function FiltersButton({ openMenu }) {

  const onClick = event => {
    openMenu('filtersMenu')
  }
  
  return (
    <Button onClick={onClick} aria-haspopup="dialog">
      <SlidersIcon />
      <span>Filters</span>
    </Button>
  )
}

export default FiltersButton
