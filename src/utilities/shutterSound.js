
let audioCtx = null
let audioBuffer = null
let loading = null

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    audioCtx = new AudioContextClass()
  }

  return audioCtx
}

export const preloadShutterAudio = url => {
  if (audioBuffer) return Promise.resolve();
  if (loading) return loading;

  loading = (async () => {
    const ctx = getAudioContext();

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to load shutter sound.');
    }

    const data = await response.arrayBuffer();

    audioBuffer = await ctx.decodeAudioData(data);
  })().catch(error => {
    loading = null;
    throw error;
  });

  return loading;
}

export const playShutterSound = () => {
  if (!audioBuffer) return;

  const ctx = getAudioContext();

  // Resume if the browser suspended the audio context.
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const source = ctx.createBufferSource();

  source.buffer = audioBuffer;
  source.connect(ctx.destination);

  source.start(0);
}
