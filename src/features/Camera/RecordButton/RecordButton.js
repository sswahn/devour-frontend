import { useRef, useEffect } from 'react'
import useFootage from '../../../hooks/useFootage'
import usePhotos from '../../../hooks/usePhotos'
import { preloadShutterAudio, playShutterSound } from '../../../utilities/shutterSound'
import shutterSound from '../camera-shutter.wav';
import camera from '../../../utilities/camera'
import { getDuration } from '../../../utilities/videoEditor'
import styles from './RecordButton.module.css'

function RecordButton({ cameraType, mode, setMode, streamRef, isExpired }) {
  const { footage, createFootage } = useFootage()
  const { photos, createPhoto } = usePhotos()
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
      createFootage(data) 
    } catch (error) {
      console.error('Failed when recording stopped:', error) // polish error handling: use setErrorMessage
    } finally {
      recordingRef.current = null
    }
  }

  const takePhoto = async () => {
    try {
      playShutterSound()
      const photo = await camera.takePhoto(streamRef.current)
      createPhoto(photo)
    } catch (error) {
      console.error('Error taking photo: ', error)
    }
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
      <button className={styles.recordButton} onClick={onClick} type="button" aria-label={
        cameraType === 'camera' ? 'Take photo' :
        mode === 'on' ? 'Stop recording' : 'Start recording'
      } style={{
        backgroundColor: mode === 'on' ? '#cb4154' : '#e5e4e2', 
        borderColor: mode === 'on' ? '#eb4c42' : 'white'
      }}></button>
    </div>
  )
}

export default RecordButton
