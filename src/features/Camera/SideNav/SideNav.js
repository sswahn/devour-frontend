import useFootage from '../../../hooks/useFootage'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ openEditor }) {
  const { footage } = useFootage()

  // if this nav doesnt need more buttons added to it,
  // move EditButton to camera directly
  
  // conditionally render EditorButton with footage !== null
  
  return (
    <nav className={styles.sideNav}>
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
