import { useState } from 'react'
import LinkIcon from '../../../../components/icons/LinkIcon/LinkIcon'
import LinkSlashIcon from '../../../../components/icons/LinkSlashIcon/LinkSlashIcon'
import styles from './LinkButton.module.css'

function LinkButton({ duration }) {
  const [link, setLink] = useState(true)
  
  const onClick = event => {
    setLink(prev => !prev)
  }

  return (
    <button className={styles.linkButton} onClick={onClick} type="button" aria-label="Link inputs" aria-pressed={link}>
      {link ? <LinkIcon size={14} /> : <LinkSlashIcon size={14} />} &nbsp; <span>{`${duration}s`}</span>
    </button>
  )
}

export default LinkButton
