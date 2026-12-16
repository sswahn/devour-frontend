import { useState, useEffect } from 'react'
import useDebounce from '../../../hooks/useDebounce'
import server from '../../../utilities/server'
import Button from '../../../components/Button/Button'
import HeartIconFill from '../../../components/Icons/HeartIcon/HeartIconFill' 
import HeartIconStroke from '../../../components/Icons/HeartIcon/HeartIconStroke' 

const likeCount = 12

function LikeButton({ isDoubleTap, likedByUser = false }) {
  const [liked, setLiked] = useState(false)
  const [loading, setLoading] = useState(false) // eventually this will make a request

  const init = () => {
    setLiked(likedByUser)
  }

  const makeRequest = useDebounce(async () => {
    try {
      setLoading(true)
      // server.post(api, request)
      console.log('posting like.')
    } catch (error) {
      // combine this in error handler to handle display to user and throw to global handler
      alert('Error liking.')
      throw error
    } finally {
      setLoading(false)
    }
  }, 500)
  
  const action = () => {
    setLiked(prev => !prev)
    makeRequest()
  }
  
  const onClick = event => {
    action()
  }

  useEffect(() => {
    if (!liked) {
      action()
    }
  }, [isDoubleTap])

  useEffect(() => {
    init() 
  }, [likedByUser])
  
  return (
    <Button onClick={onClick} disabled={loading} aria-label="Like" aria-pressed={liked}>
      {liked ? <HeartIconFill /> : <HeartIconStroke />}
      <span>{likeCount}</span>
    </Button>
  )
}

export default LikeButton
