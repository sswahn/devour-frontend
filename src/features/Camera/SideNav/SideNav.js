import SettingsButton from '../SettingsButton/SettingsButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ openEditor }) {
  return (
    <nav className={styles.sideNav}>
      {/* camera and video buttons*/}
      <SettingsButton />
      <NextButton openEditor={openEditor} />
    </nav>
  )
}

export default SideNav
