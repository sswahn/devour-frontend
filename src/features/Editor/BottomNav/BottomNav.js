import MusicButton from '../MusicButton/MusicButton'
import SpotBlurButton from '../SpotBlurButton/SpotBlurButton'
import CrankingButton from '../CrankingButton/CrankingButton'
import FiltersButton from '../FiltersButton/FiltersButton'
import SpliceButton from '../SpliceButton/SpliceButton'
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
        <CrankingButton openMenu={openMenu} />
        <CardButton openMenu={openMenu} />
        combine Captions and Cards into TextButton
        */}
        <FiltersButton openMenu={openMenu} />
        <SpliceButton openMenu={openMenu} />
        <CaptionButton openMenu={openMenu} />
        <NextButton openPublisher={openPublisher} />
      </nav>
    </section>
  )
}

export default BottomNav
