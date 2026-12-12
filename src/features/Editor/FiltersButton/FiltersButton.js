import SlidersIcon from '../../../components/icons/SlidersIcon/SlidersIcon'
import styles from './FiltersButton.module.css'

function FiltersButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }
  
  return (
    <button id="filtersMenu" className={styles.filtersButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open filters menu">
      <SlidersIcon />
    </button>
  )
}

export default FiltersButton
