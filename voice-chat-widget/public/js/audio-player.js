import { base64ToArrayBuffer } from "./utils.js";

/**
 * Plays PCM16 24kHz audio from Gemini via AudioWorklet.
 * Supports instant clear for interruption handling.
 */
export class AudioPlayer {
  constructor() {
    this.context = null;
    this.worklet = null;
    this.onPlaybackEnd = null;
  }

  async init() {
    this.context = new AudioContext({ sampleRate: 24000 });

    if (this.context.state === "suspended") {
      await this.context.resume();
    }

    await this.context.audioWorklet.addModule(
      "/js/worklets/playback-processor.js",
    );
    this.worklet = new AudioWorkletNode(this.context, "playback-processor");
    this.worklet.connect(this.context.destination);

    this.worklet.port.onmessage = (e) => {
      if (e.data.event === "ended" && this.onPlaybackEnd) {
        this.onPlaybackEnd();
      }
    };
  }

  /**
   * Enqueue a base64-encoded PCM16 chunk for playback.
   */
  enqueue(base64Pcm) {
    if (!this.worklet) return;
    const buffer = base64ToArrayBuffer(base64Pcm);
    this.worklet.port.postMessage(buffer, [buffer]);
  }

  /**
   * Immediately stop all playback (interruption).
   */
  clear() {
    this.worklet?.port.postMessage({ command: "clear" });
  }

  destroy() {
    this.worklet?.disconnect();
    this.context?.close();
    this.context = null;
    this.worklet = null;
  }
}
