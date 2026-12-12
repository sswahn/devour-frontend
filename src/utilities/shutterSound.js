
let audioCtx = null;
let noiseBuffer = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    audioCtx = new AudioContextClass();

    // Generate reusable white noise.
    const bufferSize = audioCtx.sampleRate * 0.15;
    noiseBuffer = audioCtx.createBuffer(
      1,
      bufferSize,
      audioCtx.sampleRate
    );

    const data = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  return audioCtx;
}

function playNoise(ctx, time, duration, frequency, q, volume) {
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  source.buffer = noiseBuffer;

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(frequency, time);
  filter.Q.setValueAtTime(q, time);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    time + duration
  );

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(time);
  source.stop(time + duration);
}

function playMechanicalThump(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';

  osc.frequency.setValueAtTime(190, time);
  osc.frequency.exponentialRampToValueAtTime(85, time + 0.035);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.24, time + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(time);
  osc.stop(time + 0.05);
}

export function playSmartphoneShutter() {
  const ctx = getAudioContext();

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;

  // Main mechanical shutter release.
  playNoise(ctx, now, 0.045, 1900, 0.8, 0.65);

  // Crisp upper-frequency snap.
  playNoise(ctx, now + 0.002, 0.025, 4200, 0.7, 0.28);

  // Low mechanical body.
  playMechanicalThump(ctx, now);

  // Subtle mechanical return.
  playNoise(ctx, now + 0.038, 0.035, 1250, 1.2, 0.16);
}
