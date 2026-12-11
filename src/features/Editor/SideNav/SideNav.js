import MusicButton from '../MusicButton/MusicButton'
import SpliceToolButton from '../SpliceToolButton/SpliceToolButton'
import CardsButton from '../CardsButton/CardsButton'
import CaptionsButton from '../CaptionsButton/CaptionsButton'
import NextButton from '../NextButton/NextButton'
import styles from './SideNav.module.css'

function SideNav({ sideNavRef, openMenu, openPublisher }) {
  return (
    <nav ref={sideNavRef} className={styles.sideNav} aria-label="editor actions">
      <MusicButton openMenu={openMenu} />
      <SpliceToolButton openMenu={openMenu} />
      <CardsButton openMenu={openMenu} />
      <CaptionsButton openMenu={openMenu} />
      <NextButton openPublisher={openPublisher} />
    </nav>
  )
}

export default SideNav
