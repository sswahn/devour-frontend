// shutterSound.js
let audioCtx = null;

export const playShutterSound = () => {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;

  const triggerBlade = (startTime, pitch, duration) => {
    // 1. Bright, high-passed noise burst (no low-end knock)
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const highpass = audioCtx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(1800, startTime);

    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(pitch, startTime);
    bandpass.Q.setValueAtTime(2.2, startTime);

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(1.2, startTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    noise.start(startTime);

    // 2. Tiny metallic ring (high-frequency triangle click)
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch * 1.15, startTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, startTime + 0.014);

    oscGain.gain.setValueAtTime(0.25, startTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.014);

    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + 0.014);
  };

  // Fast "ka-chik": first blade at 0ms, second blade 32ms later
  triggerBlade(now, 3400, 0.025);
  triggerBlade(now + 0.032, 4600, 0.035);
}
