// 1. Deterministic Pseudorandom Number Generator (Mulberry32)
function createRng(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// 2. Musical Keys for Transposition
const KEYS = [
  { name: 'C', semitones: 0 },
  { name: 'Db', semitones: 1 },
  { name: 'D', semitones: 2 },
  { name: 'Eb', semitones: 3 },
  { name: 'E', semitones: 4 },
  { name: 'F', semitones: 5 },
  { name: 'Gb', semitones: -6 },
  { name: 'G', semitones: -5 },
  { name: 'Ab', semitones: -4 },
  { name: 'A', semitones: -3 },
  { name: 'Bb', semitones: -2 },
  { name: 'B', semitones: -1 },
]

// 3. Chord Progressions (Existing presets + Classical & Ambient additions)
const PROGRESSIONS = [
  {
    name: 'Classic Bossa',
    chords: [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23], // G7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [220.00, 277.18, 329.63, 392.00], // A7
    ],
  },
  {
    name: 'Sunday Lobby 2-5-1',
    chords: [
      [146.83, 174.61, 220.00, 261.63, 329.63], // Dm9
      [196.00, 246.94, 329.63, 349.23, 440.00], // G13
      [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
      [220.00, 277.18, 349.23, 392.00, 466.16], // A7b9
    ],
  },
  {
    name: 'Midnight Minor Bossa',
    chords: [
      [130.81, 155.56, 196.00, 233.08], // Cm7
      [174.61, 207.65, 261.63, 311.13], // Fm7
      [146.83, 174.61, 207.65, 261.63], // Dm7b5
      [196.00, 246.94, 293.66, 349.23], // G7
    ],
    minor: true,
  },
  {
    name: 'Skyline Lounge',
    chords: [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [220.00, 277.18, 329.63, 392.00], // A7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [196.00, 246.94, 293.66, 349.23], // G7
    ],
  },
  {
    name: 'Velvet Ascent',
    chords: [
      [220.00, 261.63, 329.63, 392.00], // Am7
      [146.83, 185.00, 220.00, 261.63, 329.63], // D9
      [196.00, 246.94, 293.66, 369.99], // Gmaj7
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
    ],
  },
  {
    name: 'Tropical Atrium',
    chords: [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [146.83, 185.00, 220.00, 261.63], // D7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [196.00, 246.94, 293.66, 349.23], // G7
    ],
  },
  {
    name: 'Candlelight Cadence',
    chords: [
      [130.81, 196.00, 261.63, 329.63], // C / E
      [174.61, 220.00, 261.63, 349.23], // Fmaj7
      [146.83, 174.61, 220.00, 293.66], // Dm7
      [196.00, 246.94, 293.66, 392.00], // G
    ],
  },
  {
    name: 'Quiet Courtyard',
    chords: [
      [174.61, 261.63, 329.63, 392.00], // Fmaj9
      [164.81, 246.94, 293.66, 392.00], // Em7
      [146.83, 220.00, 261.63, 329.63], // Dm9
      [130.81, 196.00, 246.94, 329.63], // Cmaj7
    ],
  },
]

export const GENRES = [
  { id: 'lofi', label: 'Lofi' },
  { id: 'jazz', label: 'Jazz' },
  { id: 'classical', label: 'Classical' },
  { id: 'bossa', label: 'Bossa Nova' },
  { id: 'ambient', label: 'Warm Ambient' },
  { id: 'downtempo', label: 'Soft Downtempo' },
]

const GENRE_CONFIGS = {
  lofi: {
    bpmRange: [74, 92],
    leadWaves: ['triangle', 'sine'],
    filterRange: [620, 1050],
    bassStyles: ['Syncopated Groove', 'Two-Beat Bossa'],
    progressionNames: ['Sunday Lobby 2-5-1', 'Midnight Minor Bossa', 'Quiet Courtyard'],
    noteDensityRange: [0.35, 0.55],
    reverbWet: 0.22,
  },
  jazz: {
    bpmRange: [92, 120],
    leadWaves: ['sine', 'triangle'],
    filterRange: [800, 1350],
    bassStyles: ['Walking Jazz', 'Two-Beat Bossa'],
    progressionNames: ['Sunday Lobby 2-5-1', 'Skyline Lounge', 'Classic Bossa'],
    noteDensityRange: [0.42, 0.65],
    reverbWet: 0.18,
  },
  classical: {
    bpmRange: [66, 86],
    leadWaves: ['sine'],
    filterRange: [700, 1150],
    bassStyles: ['Two-Beat Bossa'],
    progressionNames: ['Candlelight Cadence', 'Quiet Courtyard', 'Skyline Lounge'],
    noteDensityRange: [0.28, 0.48],
    reverbWet: 0.3,
  },
  bossa: {
    bpmRange: [94, 116],
    leadWaves: ['triangle', 'sine'],
    filterRange: [820, 1300],
    bassStyles: ['Two-Beat Bossa', 'Syncopated Groove'],
    progressionNames: ['Classic Bossa', 'Midnight Minor Bossa', 'Tropical Atrium'],
    noteDensityRange: [0.38, 0.6],
    reverbWet: 0.2,
  },
  ambient: {
    bpmRange: [62, 80],
    leadWaves: ['sine'],
    filterRange: [550, 920],
    bassStyles: ['Two-Beat Bossa'],
    progressionNames: ['Quiet Courtyard', 'Candlelight Cadence', 'Velvet Ascent'],
    noteDensityRange: [0.2, 0.38],
    reverbWet: 0.36,
  },
  downtempo: {
    bpmRange: [86, 106],
    leadWaves: ['triangle', 'sine'],
    filterRange: [720, 1200],
    bassStyles: ['Syncopated Groove', 'Walking Jazz'],
    progressionNames: ['Velvet Ascent', 'Midnight Minor Bossa', 'Classic Bossa'],
    noteDensityRange: [0.34, 0.56],
    reverbWet: 0.24,
  },
}

const MAJOR_MELODY = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66]
const MINOR_MELODY = [523.25, 622.25, 698.46, 783.99, 932.33, 1046.50, 1174.66]

function transposeFreq(freq, semitones) {
  return freq * Math.pow(2, semitones / 12)
}

function pickFromRange(rng, [min, max], step = 1) {
  const span = Math.floor((max - min) / step) + 1
  return min + Math.floor(rng() * span) * step
}

// 4. Generate a Diverse Deterministic Song from a Seed and Genre
export function generateSongFromSeed(seed, genre = 'lofi') {
  const rng = createRng(seed)
  const config = GENRE_CONFIGS[genre] || GENRE_CONFIGS.lofi

  const key = KEYS[Math.floor(rng() * KEYS.length)]
  const allowedProgs = PROGRESSIONS.filter((p) => config.progressionNames.includes(p.name))
  const pool = allowedProgs.length > 0 ? allowedProgs : PROGRESSIONS
  const prog = pool[Math.floor(rng() * pool.length)]

  const bpm = pickFromRange(rng, config.bpmRange)
  const leadWave = config.leadWaves[Math.floor(rng() * config.leadWaves.length)]
  const filterCutoff = pickFromRange(rng, config.filterRange, 10)
  const bassStyle = config.bassStyles[Math.floor(rng() * config.bassStyles.length)]

  const strumPatterns = [
    [0, 3, 6],
    [0, 2, 5, 7],
    [0, 3, 4, 7],
    [1, 3, 6],
  ]
  const strumPattern = strumPatterns[Math.floor(rng() * strumPatterns.length)]

  const shakerPatterns =
    genre === 'classical' || genre === 'ambient'
      ? [[2, 6], [0, 4]]
      : [
          [0, 1, 2, 3, 4, 5, 6, 7],
          [0, 2, 3, 4, 6, 7],
          [2, 6],
        ]
  const shakerPattern = shakerPatterns[Math.floor(rng() * shakerPatterns.length)]

  const chords = prog.chords.map((chord) =>
    chord.map((freq) => transposeFreq(freq, key.semitones))
  )

  const baseScale = prog.minor ? MINOR_MELODY : MAJOR_MELODY
  const transposedScale = baseScale.map((f) => transposeFreq(f, key.semitones))
  const [minDensity, maxDensity] = config.noteDensityRange
  const noteDensity = minDensity + rng() * (maxDensity - minDensity)

  const melodySteps = Array.from({ length: 32 }, (_, idx) => {
    if (idx % 16 === 14 || idx % 16 === 15) return null
    if (rng() < noteDensity) {
      return transposedScale[Math.floor(rng() * transposedScale.length)]
    }
    return null
  })

  return {
    seed,
    genre,
    title: `Track #${seed}`,
    keyName: `${key.name} ${prog.minor ? 'Minor' : 'Major'}`,
    styleName: prog.name,
    bassStyle,
    bpm,
    leadWave,
    filterCutoff,
    reverbWet: config.reverbWet,
    chords,
    strumPattern,
    shakerPattern,
    melodySteps,
  }
}

// 5. White-Noise Buffer Cache & Stereo Reverb Impulse Cache
const noiseBufferCache = new WeakMap()
const impulseBufferCache = new WeakMap()

function getNoiseBuffer(ctx) {
  if (noiseBufferCache.has(ctx)) {
    return noiseBufferCache.get(ctx)
  }
  const bufferSize = ctx.sampleRate * 1
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }
  noiseBufferCache.set(ctx, buffer)
  return buffer
}

function getReverbImpulse(ctx, durationSec = 1.6, decay = 2.6) {
  if (impulseBufferCache.has(ctx)) {
    return impulseBufferCache.get(ctx)
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec))
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate)

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch)
    for (let i = 0; i < length; i++) {
      const progress = i / length
      const env = Math.pow(1 - progress, decay)
      channelData[i] = (Math.random() * 2 - 1) * env
    }
  }

  impulseBufferCache.set(ctx, impulse)
  return impulse
}

function createMixBus(ctx, destination, reverbWet = 0.22) {
  const input = ctx.createGain()
  const compressor = ctx.createDynamicsCompressor()
  compressor.threshold.setValueAtTime(-16, ctx.currentTime)
  compressor.knee.setValueAtTime(18, ctx.currentTime)
  compressor.ratio.setValueAtTime(4, ctx.currentTime)
  compressor.attack.setValueAtTime(0.01, ctx.currentTime)
  compressor.release.setValueAtTime(0.18, ctx.currentTime)

  const dryGain = ctx.createGain()
  dryGain.gain.setValueAtTime(1, ctx.currentTime)

  const wetGain = ctx.createGain()
  wetGain.gain.setValueAtTime(reverbWet, ctx.currentTime)

  const convolver = ctx.createConvolver()
  convolver.buffer = getReverbImpulse(ctx)

  const reverbFilter = ctx.createBiquadFilter()
  reverbFilter.type = 'lowpass'
  reverbFilter.frequency.setValueAtTime(2200, ctx.currentTime)

  input.connect(dryGain)
  dryGain.connect(compressor)

  input.connect(convolver)
  convolver.connect(reverbFilter)
  reverbFilter.connect(wetGain)
  wetGain.connect(compressor)

  compressor.connect(destination)
  return input
}

function scheduleShaker(ctx, time, accent, busInput) {
  const noise = ctx.createBufferSource()
  noise.buffer = getNoiseBuffer(ctx)

  const filter = ctx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.setValueAtTime(6000, time)

  const gain = ctx.createGain()
  const peak = accent ? 0.018 : 0.009
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.linearRampToValueAtTime(peak, time + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(busInput)

  noise.start(time)
  noise.stop(time + 0.055)
}

// 6. Pitched Note Synthesis Helper (Optional Detuned Pair for Richer Chords/Pads)
function scheduleNote(
  ctx,
  time,
  freq,
  duration,
  maxVolume,
  waveType,
  cutoff,
  busInput,
  { detunePair = false, attack = 0.04 } = {}
) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(cutoff, time)

  const gainNode = ctx.createGain()
  const safeAttack = Math.min(attack, duration * 0.4)
  const releaseStart = Math.max(time + safeAttack + 0.01, time + duration - 0.08)

  gainNode.gain.setValueAtTime(0.0001, time)
  gainNode.gain.linearRampToValueAtTime(maxVolume, time + safeAttack)
  gainNode.gain.setValueAtTime(maxVolume * 0.85, releaseStart)
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration)

  filter.connect(gainNode)
  gainNode.connect(busInput)

  const detunes = detunePair ? [-6, 6] : [0]
  const voiceScale = detunePair ? 0.65 : 1

  detunes.forEach((cents) => {
    const osc = ctx.createOscillator()
    const voiceGain = ctx.createGain()
    osc.type = waveType
    osc.frequency.setValueAtTime(freq, time)
    if (cents !== 0) {
      osc.detune.setValueAtTime(cents, time)
    }
    voiceGain.gain.setValueAtTime(voiceScale, time)

    osc.connect(voiceGain)
    voiceGain.connect(filter)

    osc.start(time)
    osc.stop(time + duration + 0.02)
  })
}

// 7. Schedule One Step of a Song on Any AudioContext
function playSongStep(ctx, time, stepIndex, song, busInput) {
  const eighthNoteSec = 60 / song.bpm / 2
  const stepInMeasure = stepIndex % 8
  const chordIndex = Math.floor(stepIndex / 8) % song.chords.length
  const currentChord = song.chords[chordIndex]
  const nextChord = song.chords[(chordIndex + 1) % song.chords.length]

  // A. Warm Chords / Pads
  if (song.strumPattern.includes(stepInMeasure)) {
    const dur = stepInMeasure === 0 ? eighthNoteSec * 2.6 : eighthNoteSec * 1.6
    const chordVol = song.genre === 'ambient' ? 0.024 : 0.028
    currentChord.forEach((freq) => {
      scheduleNote(ctx, time, freq, dur, chordVol, 'triangle', song.filterCutoff, busInput, {
        detunePair: true,
        attack: song.genre === 'classical' || song.genre === 'ambient' ? 0.12 : 0.05,
      })
    })
  }

  // B. Bassline
  const rootBass = currentChord[0] / 2
  const fifthBass = (currentChord[2] || currentChord[0] * 1.5) / 2
  const thirdBass = currentChord[1] / 2
  const nextRootBass = nextChord[0] / 2

  if (song.bassStyle === 'Two-Beat Bossa') {
    if (stepInMeasure === 0) {
      scheduleNote(ctx, time, rootBass, eighthNoteSec * 3.0, 0.06, 'sine', 480, busInput, {
        attack: 0.03,
      })
    } else if (stepInMeasure === 4) {
      scheduleNote(ctx, time, fifthBass, eighthNoteSec * 2.6, 0.05, 'sine', 480, busInput, {
        attack: 0.03,
      })
    }
  } else if (song.bassStyle === 'Walking Jazz') {
    if (stepInMeasure === 0) {
      scheduleNote(ctx, time, rootBass, eighthNoteSec * 1.9, 0.06, 'sine', 520, busInput)
    } else if (stepInMeasure === 2) {
      scheduleNote(ctx, time, thirdBass, eighthNoteSec * 1.9, 0.055, 'sine', 520, busInput)
    } else if (stepInMeasure === 4) {
      scheduleNote(ctx, time, fifthBass, eighthNoteSec * 1.9, 0.055, 'sine', 520, busInput)
    } else if (stepInMeasure === 6) {
      const approach = nextRootBass * Math.pow(2, -1 / 12)
      scheduleNote(ctx, time, approach, eighthNoteSec * 1.9, 0.055, 'sine', 520, busInput)
    }
  } else {
    if (stepInMeasure === 0 || stepInMeasure === 3 || stepInMeasure === 6) {
      const note = stepInMeasure === 3 ? fifthBass : rootBass
      scheduleNote(ctx, time, note, eighthNoteSec * 1.9, 0.06, 'sine', 480, busInput)
    }
  }

  // C. Brushed Shaker
  if (song.shakerPattern.includes(stepInMeasure)) {
    scheduleShaker(ctx, time, stepInMeasure === 2 || stepInMeasure === 6, busInput)
  }

  // D. Restraint-First Melody for Video Overlay
  const melodyFreq = song.melodySteps[stepIndex % 32]
  if (melodyFreq) {
    scheduleNote(
      ctx,
      time,
      melodyFreq,
      eighthNoteSec * 1.8,
      0.036,
      song.leadWave,
      song.filterCutoff + 250,
      busInput,
      { attack: 0.035 }
    )
  }
}

// 8. Convert AudioBuffer to Downloadable WAV Blob
function audioBufferToWavBlob(buffer) {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const length = buffer.length * numChannels * 2
  const arrayBuffer = new ArrayBuffer(44 + length)
  const view = new DataView(arrayBuffer)

  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i))
    }
  }

  writeString(0, 'RIFF')
  view.setUint32(4, 36 + length, true)
  writeString(8, 'WAVE')
  writeString(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * numChannels * 2, true)
  view.setUint16(32, numChannels * 2, true)
  view.setUint16(34, 16, true)
  writeString(36, 'data')
  view.setUint32(40, length, true)

  const channels = []
  for (let i = 0; i < numChannels; i++) {
    channels.push(buffer.getChannelData(i))
  }

  let offset = 44
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
      offset += 2
    }
  }

  return new Blob([view], { type: 'audio/wav' })
}

// 9. Render Seamless 4-Bar WAV Loop Offline
export async function renderSongToWav(song) {
  const sampleRate = 44100
  const eighthNoteSec = 60 / song.bpm / 2
  const totalSteps = 32
  const loopDurationSec = totalSteps * eighthNoteSec

  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext
  const offlineCtx = new OfflineCtx(2, Math.ceil(sampleRate * loopDurationSec), sampleRate)
  const busInput = createMixBus(offlineCtx, offlineCtx.destination, song.reverbWet ?? 0.22)

  for (let step = 0; step < totalSteps; step++) {
    playSongStep(offlineCtx, step * eighthNoteSec, step, song, busInput)
  }

  const renderedBuffer = await offlineCtx.startRendering()
  return audioBufferToWavBlob(renderedBuffer)
}

// 10. Live Playback Controller for React
export function createController() {
  let audioCtx = null
  let timerId = null
  let isPlaying = false
  let step = 0
  let analyser = null
  let busInput = null
  let activeWet = null
  let currentSong = generateSongFromSeed(101, 'lofi')

  function ensureGraph() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      audioCtx = new AudioCtx()

      analyser = audioCtx.createAnalyser()
      analyser.fftSize = 256
      analyser.smoothingTimeConstant = 0.78
      analyser.connect(audioCtx.destination)

      busInput = createMixBus(audioCtx, analyser, currentSong.reverbWet ?? 0.22)
      activeWet = currentSong.reverbWet ?? 0.22
    }

    if (busInput && currentSong.reverbWet !== undefined && currentSong.reverbWet !== activeWet) {
      analyser.disconnect()
      analyser.connect(audioCtx.destination)
      busInput = createMixBus(audioCtx, analyser, currentSong.reverbWet)
      activeWet = currentSong.reverbWet
    }
  }

  function tick() {
    if (!audioCtx || !busInput) {
      return
    }
    playSongStep(audioCtx, audioCtx.currentTime, step, currentSong, busInput)
    step++
  }

  function start() {
    if (isPlaying) {
      return
    }
    ensureGraph()
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }

    isPlaying = true
    step = 0
    tick()
    const intervalMs = (60 / currentSong.bpm / 2) * 1000
    timerId = setInterval(tick, intervalMs)
  }

  function stop() {
    if (!isPlaying) return
    clearInterval(timerId)
    timerId = null
    isPlaying = false
  }

  function setSong(newSong) {
    currentSong = newSong
    if (isPlaying) {
      stop()
      start()
    }
  }

  function getAnalyser() {
    return analyser
  }

  function destroy() {
    stop()
    if (audioCtx) {
      audioCtx.close()
      audioCtx = null
      analyser = null
      busInput = null
    }
  }

  return { start, stop, setSong, getAnalyser, destroy }
}
