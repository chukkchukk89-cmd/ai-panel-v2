// Base64 encoded soft click sound (WAV format)
const clickSoundBase64 = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
let audioBufferCache: AudioBuffer | null = null;
const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

export const playClickSound = async () => {
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }
  if (audioBufferCache) {
    const source = audioContext.createBufferSource();
    source.buffer = audioBufferCache;
    source.connect(audioContext.destination);
    source.start(0);
    return;
  }
  try {
    const response = await fetch(clickSoundBase64);
    const arrayBuffer = await response.arrayBuffer();
    const decodedData = await audioContext.decodeAudioData(arrayBuffer);
    audioBufferCache = decodedData;
    const source = audioContext.createBufferSource();
    source.buffer = audioBufferCache;
    source.connect(audioContext.destination);
    source.start(0);
  } catch (error) {
    console.error("Failed to play click sound:", error);
  }
};
