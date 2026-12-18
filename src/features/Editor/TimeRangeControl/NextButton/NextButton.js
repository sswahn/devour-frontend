import ChevronRightIcon from '../../../components/Icons/ChevronRightIcon/ChevronRightIcon'
import styles from './NextButton.module.css'

function NextButton() {
  return (
    <button className={styles.nextButton}>
      <ChevronRightIcon />
    </button>
  )
}

export default NextButton
