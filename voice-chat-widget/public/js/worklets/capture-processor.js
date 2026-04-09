/**
 * AudioWorklet processor for microphone capture with resampling.
 * Receives audio at the native sample rate (e.g. 48kHz),
 * downsamples to 16kHz, converts to Int16 PCM, and posts
 * 40ms chunks (640 samples at 16kHz) to the main thread.
 */
class CaptureProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const nativeSR = options.processorOptions?.nativeSampleRate || sampleRate;
    this.ratio = nativeSR / 16000;
    this.targetChunkSize = 640; // 40ms at 16kHz
    this.buffer = [];

    console.log(
      `[worklet] init: nativeSR=${nativeSR}, sampleRate=${sampleRate}, ratio=${this.ratio}`,
    );
  }

  process(inputs) {
    const input = inputs[0]?.[0];
    if (!input || input.length === 0) return true;

    // Downsample from native rate to 16kHz using linear interpolation
    const outputLen = Math.floor(input.length / this.ratio);
    for (let i = 0; i < outputLen; i++) {
      const srcIdx = i * this.ratio;
      const idx = Math.floor(srcIdx);
      const frac = srcIdx - idx;
      const s0 = input[idx] || 0;
      const s1 = input[Math.min(idx + 1, input.length - 1)] || 0;
      this.buffer.push(s0 + (s1 - s0) * frac);
    }

    // Emit chunks of 640 samples (40ms at 16kHz)
    while (this.buffer.length >= this.targetChunkSize) {
      const chunk = this.buffer.splice(0, this.targetChunkSize);

      // Convert Float32 [-1, 1] to Int16 PCM
      const pcm = new Int16Array(this.targetChunkSize);
      let sumSq = 0;
      for (let j = 0; j < this.targetChunkSize; j++) {
        const s = Math.max(-1, Math.min(1, chunk[j]));
        pcm[j] = s < 0 ? s * 0x8000 : s * 0x7fff;
        sumSq += s * s;
      }
      const rms = Math.sqrt(sumSq / this.targetChunkSize);

      this.port.postMessage({ pcm: pcm.buffer, rms }, [pcm.buffer]);
    }

    return true;
  }
}

registerProcessor("capture-processor", CaptureProcessor);
