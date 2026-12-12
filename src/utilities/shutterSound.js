// shutterSound.js
let audioCtx = null;

export function playSmartphoneShutter() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;

  // Synthesizes a metallic mechanical click using inharmonic partials
  const triggerMetallicSnap = (startTime, baseFreqs, duration, volume) => {
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(volume, startTime);
    masterGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    // Subtle metallic resonant filter
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3600, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    baseFreqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const partialGain = audioCtx.createGain();

      // Square/triangle mix gives metallic edges without white-noise crackle
      osc.type = idx % 2 === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      // Slight downward pitch bend mimics a spring releasing tension
      osc.frequency.exponentialRampToValueAtTime(freq * 0.82, startTime + duration);

      partialGain.gain.setValueAtTime(1 / baseFreqs.length, startTime);
      partialGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * (0.7 + idx * 0.08));

      osc.connect(partialGain);
      partialGain.connect(filter);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  };

  // Stage 1 (0ms): Initial shutter release ("ka-")
  triggerMetallicSnap(now, [1950, 2840, 4120, 5690], 0.024, 0.35);

  // Stage 2 (34ms): Main shutter blade catch ("-chik" with metallic ring)
  triggerMetallicSnap(now + 0.034, [2420, 3580, 4890, 6450, 7820], 0.055, 0.55);

  // Stage 3 (72ms): Faint tiny spring settle
  triggerMetallicSnap(now + 0.072, [3100, 4700], 0.018, 0.12);
}
