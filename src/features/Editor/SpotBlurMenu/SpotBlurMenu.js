
import styles from './SpotBlurMenu.module.css'

function SpotBlurMenu() {

  /*
    Will use a provider. that supplies an array of spotblurs.
    each spotblur will be an object in draft like captions,
    each with its own start, end time, and style,
    with the option to be square/rectangular to blur signs, 
    or round, to blur faces.
    Inate style/behavior will be transparent/blur, 
    draggable and resizable (during drafting).
    
    Consider: if you dont burn this into the video, a user could just
    remove the css and reveal whatevers hidden.

    Solutions: 
    spot blur on the fly. store the raw video,
    and when the video is retrieved burn in the blurs...

    Instead of storing a raw video and a blurred video, you permanently scramble the pixels inside the face bounding box using a cryptographic key, and store only that single scrambled file.
      • How it works: During upload/processing, your server scrambles or pixelates the specific face coordinates using a secret key (a technique known in computer vision as reversible privacy protection or ROI encryption).
      • Public playback: Viewers watch that single file directly. Even if they download it, the faces are cryptographically scrambled—no CSS overlay needed.
      • Post-production edits: Because the scrambling is mathematical and reversible, if the creator opens the editor later, your app uses their private key to unscramble the face region in real time so they can adjust or remove the blur.
  */
  return (
    <section className={styles.spotBlurMenu}></section>
  )
}

export default SpotBlurMenu
