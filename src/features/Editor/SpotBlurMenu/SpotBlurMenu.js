
import styles from './SpotBlurMenu.module.css'

function SpotBlurMenu() {

  /*
    Will use a provider. that supplies an array of spotblurs.
    each spotblur will be an object in draft like captions,
    each with its own start, end time, and style,
    with the option to be square/rectangular to blur signs, 
    or round, to blur faces, and the coordinates of the spot blur.
    
    Inate style/behavior will be transparent/blur, 
    draggable and resizable (during drafting).
    
    Consider: if you dont burn this into the video, a user could just
    remove the css and reveal whatevers hidden.
    
    This is to suit privacy laws in other countries. 
    If a user chooses it, they are choosing to alter their composition permanently.
    
  */
  return (
    <section className={styles.spotBlurMenu}></section>
  )
}

export default SpotBlurMenu
