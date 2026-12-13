
function validateGenre(genre) {
  if (!GENRE_PRESETS[genre]) {
    throw new TypeError(
      `Unsupported genre "${genre}". Choose one of: ${GENRES.map(({ id }) => id).join(', ')}.`
    )
  }
}

function validateSong(song) {
  if (!song || typeof song !== 'object') throw new TypeError('A song must be an object.')
  if (!Number.isFinite(song.bpm) || song.bpm < 30 || song.bpm > 240) throw new TypeError('song.bpm must be between 30 and 240.')
  if (!Array.isArray(song.melody) || !Array.isArray(song.bass) || !Array.isArray(song.chords) || !Array.isArray(song.drums)) {
    throw new TypeError('Song is missing one or more arrangement tracks (melody, bass, chords, drums).')
  }
  if (!Number.isFinite(song.reverb) || song.reverb < 0 || song.reverb > 1) throw new TypeError('song.reverb must be between 0 and 1.')
  return song
}

/**
 * Create a complete, deterministic composition.
 * genre: lofi | jazz | classical | rock | bossa | ambient | downtempo
 */
export function generateSong({ seed = 1, genre = 'lofi', title } = {}) {
  validateGenre(genre)
  if (!Number.isInteger(seed)) throw new TypeError('seed must be an integer.')

  const rng = createRng(seed)
  const preset = GENRE_PRESETS[genre]
  const keyIndex = intBetween(rng, 0, KEYS.length - 1)
  const rootMidi = 48 + keyIndex
  const scaleName = preset.scale
  const scale = SCALES[scaleName]
  const progression = pick(rng, PROGRESSIONS[preset.progression])
  const chords = progression.map((degree) => buildChord(rootMidi, degree, scale, genre))
  const bpm = intBetween(rng, preset.bpm[0], preset.bpm[1])
  const arrangement = createArrangement(rng, genre, chords, scale, rootMidi, bpm)

  return validateSong({
    id: `${genre}-${seed}`,
    seed,
    genre,
    title: title || `${genre[0].toUpperCase()}${genre.slice(1)} ${seed}`,
    key: KEYS[keyIndex],
    scale: scaleName,
    bpm,
    meter: [4, 4],
    bars: arrangement.bars,
    reverb: preset.reverb,
    swing: preset.swing,
    lead: { waveform: pick(rng, WAVEFORMS[genre]), cutoff: genre === 'rock' ? 4200 : genre === 'ambient' ? 1800 : 2600 },
    melody: arrangement.melody.map((midi, step) => midi === null ? null : ({ step, midi, duration: genre === 'ambient' ? 7 : 2, velocity: 0.42 + rng() * 0.2 })).filter(Boolean),
    bass: arrangement.bass,
    chords: arrangement.chords,
    drums: arrangement.drums.map((drum, step) => drum ? ({ step, ...drum }) : null).filter(Boolean),
    sectionBars: BARS_PER_SECTION,
  })
}

// Compatibility helper for the original prototype API.
export function generateSongFromSeed(seed, genre = 'lofi') {
  return generateSong({ seed, genre })
}

function makeNoiseBuffer(ctx, seed = 1) {
  const rng = createRng(seed)
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = rng() * 2 - 1
  return buffer
}

function makeImpulse(ctx, duration = 2.2, decay = 2.8, seed = 17) {
  const rng = createRng(seed)
  const length = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel)
    for (let i = 0; i < length; i++) {
      data[i] = (rng() * 2 - 1) * Math.pow(1 - i / length, decay)
    }
  }
  return buffer
}

function createAudioGraph(ctx, destination, song, { masterGain = 0.8 } = {}) {
  const input = ctx.createGain()
  const master = ctx.createGain()
  const compressor = ctx.createDynamicsCompressor()
  const dry = ctx.createGain()
  const wet = ctx.createGain()
  const convolver = ctx.createConvolver()
  const reverbFilter = ctx.createBiquadFilter()

  master.gain.value = masterGain
  compressor.threshold.value = -18
  compressor.knee.value = 20
  compressor.ratio.value = 3
  compressor.attack.value = 0.008
  compressor.release.value = 0.22
  dry.gain.value = 0.92
  wet.gain.value = song.reverb * 0.42
  convolver.buffer = makeImpulse(ctx)
  reverbFilter.type = 'lowpass'
  reverbFilter.frequency.value = 4800

  input.connect(dry)
  dry.connect(compressor)
  input.connect(convolver)
  convolver.connect(reverbFilter)
  reverbFilter.connect(wet)
  wet.connect(compressor)
  compressor.connect(master)
  master.connect(destination)

  return { input, master }
}

function scheduleEnvelope(gain, time, duration, velocity, attack, release) {
  const end = Math.max(time + attack + 0.01, time + duration)
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.linearRampToValueAtTime(Math.max(0.0002, velocity), time + attack)
  gain.gain.setValueAtTime(Math.max(0.0002, velocity * 0.72), Math.max(time + attack, end - release))
  gain.gain.exponentialRampToValueAtTime(0.0001, end)
}

function scheduleTone(ctx, bus, time, midi, duration, velocity, waveform, options = {}) {
  if (!Number.isFinite(midi)) return
  const frequency = midiToFrequency(midi)
  const voice = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  const envelope = ctx.createGain()
  const attack = options.attack ?? 0.012
  const release = Math.min(options.release ?? 0.12, Math.max(0.025, duration * 0.5))

  filter.type = options.filterType || 'lowpass'
  filter.frequency.setValueAtTime(options.cutoff || 5000, time)
  filter.Q.value = options.q || 0.7
  voice.gain.value = options.voiceGain ?? 1
  scheduleEnvelope(envelope, time, duration, velocity, attack, release)

  const oscillator = ctx.createOscillator()
  oscillator.type = waveform
  oscillator.frequency.setValueAtTime(frequency, time)
  if (options.detune) oscillator.detune.setValueAtTime(options.detune, time)

  oscillator.connect(voice)
  voice.connect(filter)
  filter.connect(envelope)
  envelope.connect(bus)
  oscillator.start(time)
  oscillator.stop(time + duration + release + 0.03)

  if (options.layer) {
    const layer = ctx.createOscillator()
    const layerGain = ctx.createGain()
    layer.type = options.layer
    layer.frequency.setValueAtTime(frequency, time)
    layer.detune.setValueAtTime(options.layerDetune ?? 7, time)
    layerGain.gain.value = 0.24
    layer.connect(layerGain)
    layerGain.connect(filter)
    layer.start(time)
    layer.stop(time + duration + release + 0.03)
  }
}

function scheduleKick(ctx, bus, time, velocity) {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(125, time)
  oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.12)
  gain.gain.setValueAtTime(Math.max(0.001, velocity * 0.7), time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22)
  oscillator.connect(gain)
  gain.connect(bus)
  oscillator.start(time)
  oscillator.stop(time + 0.23)
}

function scheduleNoiseHit(ctx, bus, noise, time, velocity, type = 'hat') {
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  source.buffer = noise
  filter.type = type === 'snare' ? 'bandpass' : 'highpass'
  filter.frequency.value = type === 'snare' ? 1800 : type === 'brush' ? 3200 : 6500
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.linearRampToValueAtTime(velocity * (type === 'snare' ? 0.17 : 0.07), time + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + (type === 'snare' ? 0.16 : 0.045))
  source.connect(filter)
  filter.connect(gain)
  gain.connect(bus)
  source.start(time)
  source.stop(time + 0.18)
}

function stepDuration(song) {
  return 60 / song.bpm / 4
}

function scheduleSongStep(ctx, bus, noise, song, step, time) {
  const stepSeconds = stepDuration(song)
  const swingDelay = step % 4 === 2 ? stepSeconds * song.swing : 0
  const at = time + swingDelay

  for (const event of song.chords) {
    if (event.step !== step) continue
    const section = Math.floor(step / (song.sectionBars * STEPS_PER_BAR))
    const chordVelocity = event.velocity * (section === 2 ? 0.9 : 0.72)
    for (const midi of event.notes) {
      scheduleTone(ctx, bus, at, midi, stepSeconds * event.duration, chordVelocity / event.notes.length, 'triangle', {
        attack: song.genre === 'classical' || song.genre === 'ambient' ? 0.18 : 0.035,
        release: 0.24,
        cutoff: song.genre === 'rock' ? 2200 : 3200,
        layer: song.genre === 'lofi' ? 'sine' : undefined,
      })
    }
  }

  for (const event of song.bass) {
    if (event.step !== step) continue
    scheduleTone(ctx, bus, at, event.midi, stepSeconds * event.duration, event.velocity * 0.22, 'sine', {
      attack: 0.008, release: 0.08, cutoff: song.genre === 'rock' ? 900 : 520,
    })
  }

  for (const event of song.melody) {
    if (event.step !== step) continue
    scheduleTone(ctx, bus, at, event.midi, stepSeconds * event.duration, event.velocity * 0.13, song.lead.waveform, {
      attack: song.genre === 'ambient' || song.genre === 'classical' ? 0.09 : 0.012,
      release: 0.14, cutoff: song.lead.cutoff,
      layer: song.genre === 'rock' ? 'square' : undefined,
      layerDetune: 4,
    })
  }

  for (const event of song.drums) {
    if (event.step !== step) continue
    if (event.kick) scheduleKick(ctx, bus, at, event.kick)
    if (event.snare) scheduleNoiseHit(ctx, bus, noise, at, event.snare, 'snare')
    if (event.hat) scheduleNoiseHit(ctx, bus, noise, at, event.hat, 'hat')
    if (event.brush) scheduleNoiseHit(ctx, bus, noise, at, event.brush, 'brush')
    if (event.rim) scheduleTone(ctx, bus, at, 82, 0.045, event.rim * 0.1, 'triangle', { cutoff: 1200, attack: 0.001, release: 0.03 })
  }
}

function renderLength(song) {
  return song.bars * STEPS_PER_BAR * stepDuration(song)
}

function audioBufferToWavBlob(buffer) {
  const channels = buffer.numberOfChannels
  const bytesPerSample = 2
  const dataLength = buffer.length * channels * bytesPerSample
  const arrayBuffer = new ArrayBuffer(44 + dataLength)
  const view = new DataView(arrayBuffer)
  const write = (offset, value) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i))
  }
  write(0, 'RIFF')
  view.setUint32(4, 36 + dataLength, true)
  write(8, 'WAVE')
  write(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, channels, true)
  view.setUint32(24, buffer.sampleRate, true)
  view.setUint32(28, buffer.sampleRate * channels * bytesPerSample, true)
  view.setUint16(32, channels * bytesPerSample, true)
  view.setUint16(34, 16, true)
  write(36, 'data')
  view.setUint32(40, dataLength, true)

  let offset = 44
  const channelData = Array.from({ length: channels }, (_, channel) => buffer.getChannelData(channel))
  for (let frame = 0; frame < buffer.length; frame++) {
    for (let channel = 0; channel < channels; channel++) {
      const sample = clamp(channelData[channel][frame], -1, 1)
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
      offset += 2
    }
  }
  return new Blob([arrayBuffer], { type: 'audio/wav' })
}

/** Render the same arrangement and synthesis used by live playback. */
export async function renderSongToWav(song, { sampleRate = DEFAULT_SAMPLE_RATE } = {}) {
  validateSong(song)
  const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext
  if (!OfflineContext) throw new Error('OfflineAudioContext is not supported in this browser.')

  const totalSteps = song.bars * STEPS_PER_BAR
  const duration = renderLength(song) + 3
  const context = new OfflineContext(2, Math.ceil(sampleRate * duration), sampleRate)
  const graph = createAudioGraph(context, context.destination, song)
  const noise = makeNoiseBuffer(context, song.seed || 1)

  for (let step = 0; step < totalSteps; step++) {
    scheduleSongStep(context, graph.input, noise, song, step, step * stepDuration(song))
  }

  const buffer = await context.startRendering()
  return audioBufferToWavBlob(buffer)
}


export function createController({ songs = [], initialSong, onSongChange } = {}) {
  if (!Array.isArray(songs)) throw new TypeError('songs must be an array.')
  songs.forEach(validateSong)
  if (initialSong) validateSong(initialSong)

  let playlist = [...songs]
  let currentSong = initialSong || playlist[0] || generateSong({ seed: 101, genre: 'lofi' })
  let context = null
  let analyser = null
  let graph = null
  let noise = null
  let schedulerId = null
  let isPlaying = false
  let nextStep = 0
  let nextStepTime = 0

  function ensureContext() {
    if (context) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) throw new Error('Web Audio is not supported in this browser.')
    context = new AudioContextClass()
    analyser = context.createAnalyser()
    analyser.fftSize = 512
    analyser.smoothingTimeConstant = 0.82
    analyser.connect(context.destination)
    graph = createAudioGraph(context, analyser, currentSong)
    noise = makeNoiseBuffer(context, currentSong.seed || 1)
  }

  function scheduleAhead() {
    if (!context || !graph || !isPlaying) return
    const endTime = context.currentTime + LOOKAHEAD_SECONDS
    const totalSteps = currentSong.bars * STEPS_PER_BAR

    while (nextStepTime < endTime) {
      if (nextStep >= totalSteps) {
        stop()
        return
      }
      scheduleSongStep(context, graph.input, noise, currentSong, nextStep, nextStepTime)
      nextStep++
      nextStepTime += stepDuration(currentSong)
    }
  }

  async function start() {
    if (isPlaying) return
    ensureContext()
    if (context.state === 'suspended') await context.resume()

    isPlaying = true
    const now = context.currentTime
    graph.master.gain.cancelScheduledValues(now)
    graph.master.gain.setTargetAtTime(0.8, now, 0.02)
    nextStep = 0
    nextStepTime = now + 0.06
    scheduleAhead()
    schedulerId = window.setInterval(scheduleAhead, SCHEDULER_INTERVAL_MS)
  }

  function stop() {
    if (schedulerId !== null) {
      window.clearInterval(schedulerId)
      schedulerId = null
    }
    isPlaying = false
    if (graph && context && context.state !== 'closed') {
      const now = context.currentTime
      graph.master.gain.cancelScheduledValues(now)
      graph.master.gain.setTargetAtTime(0.0001, now, 0.025)
    }
  }

  function selectSong(song, { restart = true } = {}) {
    validateSong(song)
    const wasPlaying = isPlaying
    stop()
    if (graph) {
      graph.input.disconnect()
      graph.master.disconnect()
    }
    currentSong = song
    nextStep = 0
    if (context) {
      graph = createAudioGraph(context, analyser, currentSong)
      noise = makeNoiseBuffer(context, currentSong.seed || 1)
      graph.master.gain.setValueAtTime(0.8, context.currentTime + 0.04)
    }
    if (typeof onSongChange === 'function') onSongChange(currentSong)
    if (wasPlaying && restart) return start()
  }

  function setSong(song, options) {
    return selectSong(song, options)
  }

  function setSongs(nextSongs, { keepCurrent = true } = {}) {
    if (!Array.isArray(nextSongs)) throw new TypeError('songs must be an array.')
    nextSongs.forEach(validateSong)
    playlist = [...nextSongs]
    if (!keepCurrent || !playlist.includes(currentSong)) {
      if (playlist[0]) selectSong(playlist[0])
    }
  }

  function playSong(songOrIndex) {
    const song = typeof songOrIndex === 'number' ? playlist[songOrIndex] : songOrIndex
    if (!song) throw new RangeError('No song exists at that playlist position.')
    return selectSong(song)
  }

  function next() {
    if (!playlist.length) return
    const index = playlist.indexOf(currentSong)
    return selectSong(playlist[(index + 1 + playlist.length) % playlist.length])
  }

  function previous() {
    if (!playlist.length) return
    const index = playlist.indexOf(currentSong)
    return selectSong(playlist[(index - 1 + playlist.length) % playlist.length])
  }

  function getState() {
    return {
      isPlaying,
      song: currentSong,
      songs: [...playlist],
      currentIndex: playlist.indexOf(currentSong),
      currentTime: context ? context.currentTime : 0,
    }
  }

  function getAnalyser() {
    return analyser
  }

  async function destroy() {
    stop()
    if (graph) {
      graph.input.disconnect()
      graph.master.disconnect()
    }
    if (context && context.state !== 'closed') await context.close()
    context = null
    analyser = null
    graph = null
    noise = null
  }

  return {
    start, stop, setSong, setSongs, playSong, next, previous,
    getState, getAnalyser, destroy,
  }
}
