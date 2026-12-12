import { useRef, useEffect } from 'react'
import useFootage from '../../../hooks/useFootage'
import { preloadShutterAudio, playShutterSound } from '../../../utilities/shutterSound'
import shutterSound from '../camera-shutter.wav';
import camera from '../../../utilities/camera'
import { getDuration } from '../../../utilities/videoEditor'
import database from '../../../utilities/database'
import styles from './RecordButton.module.css'

function RecordButton({ cameraType, mode, setMode, streamRef, isExpired }) {
  const { footage, setFootage } = useFootage()
  const framesRef = useRef([])
  const recordingRef = useRef(null)
  
  const startRecording = () => {
    if (isExpired) {
      return alert('No recording time remaining.')
    }
    if (!(streamRef.current instanceof MediaStream)) {
      throw new TypeError(`stream must be an instance of MediaStream: ${streamRef.current}`)
    }
    try {
      recordingRef.current = camera.startRecording(
        streamRef.current, 
        framesRef.current
      )
      setMode('on')
    } catch (error) {
      alert('Error starting recording.')
      throw error
    }
  }
  
  const stopRecording = async () => {
    try {
      if (!recordingRef.current) {
        throw new Error('No active recording found.')
      }
      setMode('off')
      const blob = await camera.stopRecording(
        recordingRef.current,
        framesRef.current
      )
      const duration = await getDuration(blob)
      const data = {
        id: crypto.randomUUID(),
        clip: blob,
        duration,
        mimeType: blob.type || 'video/webm',
        name: `Clip ${new Date().toLocaleTimeString()}`,
        trimStart: 0,
        trimEnd: duration
      }
      const clips = [...(footage ?? []), data]
      setFootage(clips)
      await database().put({ id: 'footage', footage: clips })
    } catch (error) {
      console.error('Failed to stop recording:', error) // polish error handling: use setErrorMessage
    } finally {
      recordingRef.current = null
    }
  }

  const takePhoto = async () => {
    playShutterSound()
    const photo = await camera.takePhoto(streamRef.current)
    const photos = [] // goona need photos context
    db.put({ id: 'photos', photos })
  }
  
  const onClick = event => {
    navigator.vibrate?.(50)
    if (cameraType === 'video') {
      mode === 'on' ? stopRecording() : startRecording()
    } else {
      takePhoto()
    }
  }

  useEffect(() => {
    preloadShutterAudio(shutterSound).catch(console.error)
  }, [])
  
  return (
    <div className={styles.recordButtonContainer}>
      <button className={styles.recordButton} onClick={onClick} type="button" aria-label="record button" style={{
        backgroundColor: mode === 'on' ? '#cb4154' : '#e5e4e2', 
        borderColor: mode === 'on' ? '#eb4c42' : 'white'
      }}></button>
    </div>
  )
}

export default RecordButton
