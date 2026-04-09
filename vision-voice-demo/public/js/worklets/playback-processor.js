/**
 * AudioWorklet processor for PCM16 24kHz playback.
 * Receives Int16 ArrayBuffers via port.postMessage,
 * converts to Float32, and fills output from a ring queue.
 * Supports "clear" command for instant interruption.
 */
class PlaybackProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.queue = [];
    this.current = null;
    this.offset = 0;
    this.isPlaying = false;

    this.port.onmessage = (e) => {
      if (e.data?.command === "clear") {
        this.queue = [];
        this.current = null;
        this.offset = 0;
        this.isPlaying = false;
        this.port.postMessage({ event: "cleared" });
        return;
      }

      // Convert Int16 ArrayBuffer to Float32
      const int16 = new Int16Array(e.data);
      const float32 = new Float32Array(int16.length);
      for (let i = 0; i < int16.length; i++) {
        float32[i] = int16[i] / 32768;
      }
      this.queue.push(float32);
      this.isPlaying = true;
    };
  }

  process(inputs, outputs) {
    const output = outputs[0][0];
    if (!output) return true;

    let written = 0;

    while (written < output.length) {
      if (!this.current || this.offset >= this.current.length) {
        this.current = this.queue.shift() || null;
        this.offset = 0;
        if (!this.current) {
          // Silence — underrun
          output.fill(0, written);
          if (this.isPlaying) {
            this.isPlaying = false;
            this.port.postMessage({ event: "ended" });
          }
          break;
        }
      }

      const remaining = this.current.length - this.offset;
      const needed = output.length - written;
      const toCopy = Math.min(remaining, needed);
      output.set(
        this.current.subarray(this.offset, this.offset + toCopy),
        written,
      );
      this.offset += toCopy;
      written += toCopy;
    }

    return true;
  }
}

registerProcessor("playback-processor", PlaybackProcessor);
