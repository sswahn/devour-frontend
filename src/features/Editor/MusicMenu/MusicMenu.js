import { useState, useEffect, useRef } from 'react'
import { createController, generateSongFromSeed, renderSongToWav, GENRES } from '../../../utilities/music'
import RightToLineIcon from '../../../components/Icons/RightToLineIcon/RightToLineIcon'
import LeftToLineIcon from '../../../components/Icons/LeftToLineIcon/LeftToLineIcon'
import PlayIcon from '../../../components/Icons/PlayIcon/PlayIcon'
import PauseIcon from '../../../components/Icons/PauseIcon/PauseIcon'

const barColor = '#2c5e4f'
const darkMode = true

function MusicMenu({ closeMusicMenu }) {
  const [seed, setSeed] = useState(101)
  const [song, setSong] = useState(() => generateSongFromSeed(101))
  const [genre, setGenre] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const controllerRef = useRef(null)
  const musicMenuRef = useRef(null)

  useEffect(() => {
    controllerRef.current = createController()
    return () => {
      controllerRef.current?.destroy()
    }
  }, [])

  // Real-time 60 FPS Canvas Frequency Spectrum Visualizer
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }
    
    const ctx = canvas.getContext('2d')

    const drawVisualizer = () => {
      const width = canvas.width
      const height = canvas.height
      ctx.clearRect(0, 0, width, height)

      const analyser = controllerRef.current?.getAnalyser()
      const barCount = 32
      const gap = 4
      const barWidth = (width - gap * (barCount - 1)) / barCount

      if (analyser) {
        const bufferLength = analyser.frequencyBinCount
        const dataArray = new Uint8Array(bufferLength)
        analyser.getByteFrequencyData(dataArray)

        for (let i = 0; i < barCount; i++) {
          // Focus on the most musically active lower-to-mid frequency bins
          const dataIndex = Math.floor((i / barCount) * (bufferLength * 0.75))
          const value = dataArray[dataIndex] || 0
          const percent = value / 255
          const barHeight = Math.max(4, percent * (height - 12))

          const x = i * (barWidth + gap)
          const y = height - barHeight

          ctx.fillStyle = barColor
          ctx.beginPath()
          ctx.roundRect(x, y, barWidth, barHeight, 3)
          ctx.fill()
        }
      } else {
        // Idle resting baseline bars
        ctx.fillStyle = darkMode ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.12)'
        for (let i = 0; i < barCount; i++) {
          const x = i * (barWidth + gap)
          ctx.beginPath()
          ctx.roundRect(x, height - 4, barWidth, 4, 2)
          ctx.fill()
        }
      }

      animationRef.current = requestAnimationFrame(drawVisualizer)
    }

    drawVisualizer()
    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [isPlaying])

  const changeSeed = (newSeed) => {

    console.log('Changing seed:', newSeed)
    
    const validSeed = Math.max(1, newSeed)
    const updatedSong = generateSongFromSeed(validSeed)
    setSeed(validSeed)
    setSong(updatedSong)
    controllerRef.current?.setSong(updatedSong)
  }

  const handleTogglePlay = () => {
    console.log('play pressed.')

    if (!controllerRef.current) {
      controllerRef.current = createController()
    }
    const controller = controllerRef.current
    if (!controller) {
      return
    }
    if (isPlaying) {
      controller.stop()
      setIsPlaying(false)
    } else {
      controller.setSong(song)
      controller.start()
      setIsPlaying(true)
    }
  }

  // should to save to provider instead of download
  const handleDownloadWav = async () => {
    setIsExporting(true)
    try {
      const wavBlob = await renderSongToWav(song)
      const url = URL.createObjectURL(wavBlob)

      const link = document.createElement('a')
      link.href = url
      link.download = `elevator-${song.keyName.replace(/\s+/g, '-')}-seed-${song.seed}.wav`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } finally {
      setIsExporting(false)
    }
  }

  const handleGenreChange = (e) => {
    const nextGenre = e.target.value
    const updatedSong = generateSongFromSeed(seed, nextGenre)
    setGenre(nextGenre)
    setSong(updatedSong)
    controllerRef.current?.setSong(updatedSong)
  }

  const offClickToClose = event => {
    if (musicMenuRef.current && !musicMenuRef.current.contains(event.target)) {
      closeMusicMenu()
    }
  }

  useEffect(() => {
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  return (
    <div ref={musicMenuRef} style={{ 
      padding: '24px', 
      border: '1px solid #ddd', 
      borderRadius: '12px', 
      maxWidth: '420px', 
      position: 'absolute',
      fontFamily: 'sans-serif', 
      zIndex: 400 }}>

     {/* Live Frequency Spectrum Visualizer */}
      <div
        style={{
          backgroundColor: 'blue',
          borderRadius: '10px',
          padding: '12px',
          marginBottom: '16px',
          border: darkMode ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <canvas
          ref={canvasRef}
          width={368}
          height={76}
          style={{ width: '100%', height: '76px', display: 'block' }}
        />
      </div>
          
  
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
        <h3 style={{ margin: 0 }}>{song.title}</h3>
        <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#2c5e4f' }}>{song.keyName}</span>
      </div>

      <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#444' }}>
        {song.styleName} • {song.bassStyle}
      </p>
      <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#777' }}>
        {song.bpm} BPM • Lead: {song.leadWave} • Warmth: {song.filterCutoff}Hz
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          
        <button onClick={() => changeSeed(seed - 1)} type="button" style={{ padding: '10px 14px', cursor: 'pointer' }}>
          <LeftToLineIcon />
        </button>

        <button onClick={handleTogglePlay} type="button" style={{ flex: 1, padding: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <button onClick={() => changeSeed(seed + 1)} type="button" style={{ padding: '10px 14px', cursor: 'pointer' }}>
          <RightToLineIcon />
        </button>
          
      </div>

      <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: '#555' }}>
        Dining Vibe / Genre
        <select value={genre} onChange={handleGenreChange} style={{ width: '100%', padding: '8px', marginTop: '4px', borderRadius: '6px' }}>
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
        </select>
      </label>
          
      <button onClick={handleDownloadWav} disabled={isExporting} style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>
        {isExporting ? 'Rendering Loop...' : '⬇ Download 4-Bar Loop (.WAV)'}
      </button>
    </div>
  )
}

export default MusicMenu
