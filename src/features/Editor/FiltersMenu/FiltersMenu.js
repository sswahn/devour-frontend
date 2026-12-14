
import styles from './FiltersMenu.module.css'

function FiltersMenu() {

  /*
    Two fold:
     - css filters applied to the elements themselves ( img or video )
     - overlays using mix-blend-mode for lightweight filter overlays
       - Presets (overlays): "Golden Hour", "Moody Film", "Vintage Polaroid"
  */

  return (
    <section className={styles.filtersMenu}></section>
  )
}

export default FiltersMenu
