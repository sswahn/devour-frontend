import { useEffect } from 'react'
import Button from '../../../components/Button/Button'
import ShareIcon from '../../../components/Icons/ShareIcon/ShareIcon'

function ShareButton({ isLongPress }) {

  const onClick = event => {
    // check navigator.canShare(file) to verify file sharing support 
    navigator.share({
      title: 'post.title',
      text: 'post.location', // this is the display text, consider what to actually put here
      url: 'https://sswahn.github.io/devour-frontend/post-id',
      files: [
        //new File([blob], 'snapshot.png', { type: 'image/png' })
      ]
    })
  }

  useEffect(() => {
    if (isLongPress) {
      onClick()
    }
  }, [isLongPress])
  
  return (
    <Button onClick={onClick}>
      <ShareIcon />
      <span>Share</span>
    </Button>
  )
}

export default ShareButton
