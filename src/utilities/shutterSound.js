
let audioCtx = null

export function playShutterSound() {
  // Lazily initialize AudioContext on user interaction
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    audioCtx = new AudioContextClass()
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }

  const now = audioCtx.currentTime

  // Helper to trigger a single crisp mechanical click
  const triggerClick = (startTime, duration, freq) => {
    // 1. Short burst of white noise for the mechanical "snap"
    const bufferSize = Math.floor(audioCtx.sampleRate * duration)
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25))
    }

    const noise = audioCtx.createBufferSource()
    noise.buffer = noiseBuffer

    // Bandpass filter shapes the noise into a realistic shutter click
    const filter = audioCtx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(freq, startTime)
    filter.Q.setValueAtTime(1.5, startTime)

    const noiseGain = audioCtx.createGain()
    noiseGain.gain.setValueAtTime(0.8, startTime)
    noiseGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(audioCtx.destination)
    noise.start(startTime)

    // 2. Subtle low-end thump for body
    const osc = audioCtx.createOscillator()
    const oscGain = audioCtx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(180, startTime)
    osc.frequency.exponentialRampToValueAtTime(45, startTime + duration)

    oscGain.gain.setValueAtTime(0.4, startTime)
    oscGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration)

    osc.connect(oscGain)
    oscGain.connect(audioCtx.destination)
    osc.start(startTime)
    osc.stop(startTime + duration)
  }

  // Two-part shutter: curtain open, followed 45ms later by curtain close
  triggerClick(now, 0.035, 2200)
  triggerClick(now + 0.045, 0.04, 1600)
}
