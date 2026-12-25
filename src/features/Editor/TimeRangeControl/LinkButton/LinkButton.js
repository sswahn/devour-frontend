import LinkIcon from '../../../../components/icons/LinkIcon/LinkIcon'
import LinkSlashIcon from '../../../../components/icons/LinkSlashIcon/LinkSlashIcon'
import styles from './LinkButton.module.css'

function LinkButton({ isLinked, setIsLinked }) {
  
  const onClick = event => {
    setIsLinked(prev => !prev)
  }

  return (
    <button className={styles.linkButton} onClick={onClick} type="button" aria-label="Link inputs" aria-pressed={isLinked}>
      {isLinked ? <LinkIcon size={16} /> : <LinkSlashIcon size={16} />}
    </button>
  )
}

export default LinkButton
