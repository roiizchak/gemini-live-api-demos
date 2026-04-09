import { AudioRecorder } from "./audio-recorder.js";
import { AudioPlayer } from "./audio-player.js";
import { GeminiClient } from "./gemini-client.js";

const State = {
  IDLE: "idle",
  CONNECTING: "connecting",
  LISTENING: "listening",
  SPEAKING: "speaking",
  ERROR: "error",
};

class VoiceWidget {
  constructor() {
    this.state = State.IDLE;
    this.recorder = new AudioRecorder();
    this.player = new AudioPlayer();
    this.client = new GeminiClient();

    this.micBtn = document.getElementById("mic-btn");
    this.micBtn.addEventListener("click", () => this._toggle());

    this._bindEvents();
  }

  _bindEvents() {
    this.client.addEventListener("setupComplete", () => {
      this._setState(State.LISTENING);
      this.recorder
        .start((base64) => this.client.sendAudio(base64), null, {
          echoCancellation: false,
        })
        .catch((err) => console.error("[app] Recorder start failed:", err));
    });

    this.client.addEventListener("audio", (e) => {
      if (this.state !== State.SPEAKING) this._setState(State.SPEAKING);
      this.player.enqueue(e.detail);
    });

    this.client.addEventListener("interrupted", () => {
      this.player.clear();
      this._setState(State.LISTENING);
    });

    this.client.addEventListener("turnComplete", () => {
      this._setState(State.LISTENING);
    });

    this.client.addEventListener("error", (e) => {
      console.error("Gemini error:", e.detail);
      this._setState(State.ERROR);
    });

    this.client.addEventListener("closed", () => {
      if (this.state !== State.IDLE) this._setState(State.ERROR);
    });

    this.player.onPlaybackEnd = () => {
      if (this.state === State.SPEAKING) this._setState(State.LISTENING);
    };
  }

  _setState(state) {
    this.state = state;
    this.micBtn.dataset.state = state;
  }

  async _toggle() {
    if (this.state === State.IDLE || this.state === State.ERROR) {
      await this._start();
    } else {
      this._stop();
    }
  }

  async _start() {
    this._setState(State.CONNECTING);
    try {
      const resp = await fetch("/api/token", { method: "POST" });
      if (!resp.ok) throw new Error(`Token request failed: ${resp.status}`);
      const { token } = await resp.json();

      await this.player.init();
      await this.client.connect(token);
    } catch (err) {
      console.error("Start failed:", err);
      this._setState(State.ERROR);
    }
  }

  _stop() {
    this.recorder.stop();
    this.client.disconnect();
    this.player.clear();
    this.player.destroy();
    this._setState(State.IDLE);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new VoiceWidget();
});
