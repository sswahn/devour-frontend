import MusicButton from '../MusicButton/MusicButton'
import SpotBlurButton from '../SpotBlurButton/SpotBlurButton'
import CrankingButton from '../CrankingButton/CrankingButton'
import FiltersButton from '../FiltersButton/FiltersButton'
import SpliceToolButton from '../SpliceToolButton/SpliceToolButton'
import CardButton from '../CardButton/CardButton'
import CaptionButton from '../CaptionButton/CaptionButton'
import NextButton from '../NextButton/NextButton'
import styles from './BottomNav.module.css'

function BottomNav({ openMenu, openPublisher }) {
  return (
    <section className={styles.bottomNav}>
      <nav aria-label="Editor">
        {/* <MusicButton openMenu={openMenu} /> 
        <SpotBlurButton openMenu={openMenu} />
        <CrankingButton openMenu={openMenu} /> */}
        <FiltersButton openMenu={openMenu} />
        <SpliceToolButton openMenu={openMenu} />
        <CardButton openMenu={openMenu} />
        <CaptionButton openMenu={openMenu} />
        <NextButton openPublisher={openPublisher} />
      </nav>
    </section>
  )
}

export default BottomNav
