import { arrayBufferToBase64 } from "./utils.js";

/**
 * Captures microphone audio using ScriptProcessorNode.
 * Resamples from native rate to 16kHz, converts to PCM16, emits base64 chunks.
 */
export class AudioRecorder {
  constructor() {
    this.context = null;
    this.processor = null;
    this.stream = null;
  }

  async start(onChunk, onLevel, options = {}) {
    const useAEC = options.echoCancellation !== false;
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: useAEC,
        noiseSuppression: useAEC,
        autoGainControl: true,
      },
    });

    this.context = new AudioContext();

    if (this.context.state === "suspended") {
      await this.context.resume();
    }

    const nativeSR = this.context.sampleRate;
    const ratio = nativeSR / 16000;
    console.log("[recorder] Native sampleRate:", nativeSR, "ratio:", ratio);

    const source = this.context.createMediaStreamSource(this.stream);
    this.processor = this.context.createScriptProcessor(4096, 1, 1);

    let pcmBuffer = [];
    let chunkCount = 0;
    const TARGET_CHUNK = 640; // 40ms at 16kHz

    this.processor.onaudioprocess = (e) => {
      const input = e.inputBuffer.getChannelData(0);

      // Downsample from native rate to 16kHz
      const outputLen = Math.floor(input.length / ratio);
      for (let i = 0; i < outputLen; i++) {
        const srcIdx = i * ratio;
        const idx = Math.floor(srcIdx);
        const frac = srcIdx - idx;
        const s0 = input[idx] || 0;
        const s1 = input[Math.min(idx + 1, input.length - 1)] || 0;
        pcmBuffer.push(s0 + (s1 - s0) * frac);
      }

      while (pcmBuffer.length >= TARGET_CHUNK) {
        const chunk = pcmBuffer.splice(0, TARGET_CHUNK);

        const pcm = new Int16Array(TARGET_CHUNK);
        let sumSq = 0;
        for (let j = 0; j < TARGET_CHUNK; j++) {
          const s = Math.max(-1, Math.min(1, chunk[j]));
          pcm[j] = s < 0 ? s * 0x8000 : s * 0x7fff;
          sumSq += s * s;
        }
        const rms = Math.sqrt(sumSq / TARGET_CHUNK);

        chunkCount++;
        if (chunkCount <= 5 || chunkCount % 50 === 0 || rms > 0.02) {
          console.log(
            `[recorder] chunk #${chunkCount}, rms: ${rms.toFixed(4)}`,
          );
        }

        onChunk(arrayBufferToBase64(pcm.buffer));
        if (onLevel) onLevel(rms);
      }
    };

    source.connect(this.processor);
    this.processor.connect(this.context.destination);
  }

  stop() {
    this.processor?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.context?.close();
    this.context = null;
    this.processor = null;
    this.stream = null;
  }
}
