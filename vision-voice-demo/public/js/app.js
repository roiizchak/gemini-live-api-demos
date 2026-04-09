/**
 * Vision + Voice Demo — Main Orchestrator
 *
 * Coordinates GeminiClient, AudioRecorder, AudioPlayer, and VideoCapture
 * into a unified real-time multimodal session. All dependencies are loaded
 * as globals via script tags (no imports/exports).
 */

const State = {
  IDLE: "idle",
  CONNECTING: "connecting",
  LISTENING: "listening",
  SPEAKING: "speaking",
  ERROR: "error",
};

class VisionVoiceApp {
  constructor() {
    this.state = State.IDLE;
    this.micActive = true;
    this.videoSources = { camera: false, screen: false, sending: false };

    this.sessionStart = null;
    this.timerInterval = null;
    this._subtitleTimer = null;

    this.client = new GeminiClient();
    this.recorder = new AudioRecorder();
    this.player = new AudioPlayer();
    this.videoCapture = new VideoCapture();

    this._getDomRefs();
    this._bindEvents();
    this._setupDraggable();
    this._setState(State.IDLE);
  }

  // ---------------------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------------------

  _getDomRefs() {
    this.setupPanel = document.getElementById("setup-panel");
    this.startBtn = document.getElementById("start-btn");
    this.systemPromptTextarea = document.getElementById("system-prompt");
    this.voiceSelect = document.getElementById("voice-select");

    this.pipContainer = document.getElementById("pip-container");
    this.pipHeader = document.getElementById("pip-header");
    this.previewScreen = document.getElementById("preview-screen");
    this.previewCamera = document.getElementById("preview-camera");
    this.previewCamPip = document.getElementById("preview-cam-pip");

    this.micBtn = document.getElementById("mic-btn");
    this.cameraBtn = document.getElementById("camera-btn");
    this.screenBtn = document.getElementById("screen-btn");
    this.endBtn = document.getElementById("end-btn");

    this.subtitleOverlay = document.getElementById("subtitle-overlay");
    this.subtitleText = document.getElementById("subtitle-text");

    this.stateBadge = document.getElementById("state-badge");
    this.stateDot = document.getElementById("state-dot");
    this.stateText = document.getElementById("state-text");
    this.sessionTimer = document.getElementById("session-timer");
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  _bindEvents() {
    // UI controls
    this.startBtn.addEventListener("click", () => this._start());
    this.endBtn.addEventListener("click", () => this._stop());
    this.micBtn.addEventListener("click", () => this._toggleMic());
    this.cameraBtn.addEventListener("click", () => this._toggleCamera());
    this.screenBtn.addEventListener("click", () => this._toggleScreen());

    // GeminiClient events
    this.client.addEventListener("setupComplete", () => {
      this._onSetupComplete();
    });
    this.client.addEventListener("audio", (e) => {
      this._onAudio(e.detail);
    });
    this.client.addEventListener("interrupted", () => {
      this._onInterrupted();
    });
    this.client.addEventListener("turnComplete", () => {
      this._onTurnComplete();
    });
    this.client.addEventListener("inputTranscript", (e) => {
      this._showSubtitle("You", e.detail.text);
    });
    this.client.addEventListener("outputTranscript", (e) => {
      this._showSubtitle("Gemini", e.detail.text);
    });
    this.client.addEventListener("error", (e) => {
      this._onError(e.detail);
    });
    this.client.addEventListener("closed", () => {
      this._onClosed();
    });

    // External screen-share stop (user clicked browser's "Stop sharing" button)
    this.videoCapture.addEventListener("screenended", () => {
      this.videoSources.screen = false;
      this.screenBtn.classList.remove("active");
      this._updateFrameCapture();
      this._updatePreview();
    });
  }

  // ---------------------------------------------------------------------------
  // Session lifecycle
  // ---------------------------------------------------------------------------

  async _start() {
    this._setState(State.CONNECTING);

    try {
      const systemPrompt = this.systemPromptTextarea.value.trim();
      const voice = this.voiceSelect.value;

      const resp = await fetch("/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt, voice }),
      });
      if (!resp.ok) throw new Error(`Token request failed: ${resp.status}`);
      const { token } = await resp.json();

      await this.player.init();
      await this.client.connect(token, { systemPrompt, voice });

      // Transition UI
      this.setupPanel.hidden = true;
      this.pipContainer.hidden = false;
      this.stateBadge.hidden = false;
    } catch (err) {
      console.error("[app] Start failed:", err);
      this._setState(State.ERROR);
    }
  }

  _onSetupComplete() {
    this._setState(State.LISTENING);
    this.recorder
      .start(
        (chunk) => this.client.sendAudio(chunk),
        (level) => {},
        { echoCancellation: false },
      )
      .catch((err) => console.error("[app] Recorder start failed:", err));
    this._startSessionTimer();
  }

  _onAudio(data) {
    if (this.state !== State.SPEAKING) {
      this._setState(State.SPEAKING);
    }
    this.player.enqueue(data);
  }

  _onInterrupted() {
    this.player.clear();
    this._setState(State.LISTENING);
  }

  _onTurnComplete() {
    this._setState(State.LISTENING);
  }

  _stop() {
    this.recorder.stop();
    this.videoCapture.destroy();
    this.client.disconnect();
    this.player.clear();

    // Reset video state
    this.videoSources = { camera: false, screen: false, sending: false };
    this.micActive = true;

    // Reset button states
    this.micBtn.classList.add("active");
    this.cameraBtn.classList.remove("active");
    this.screenBtn.classList.remove("active");

    // Clear subtitle
    this._clearSubtitle();

    // Stop timer
    this._stopSessionTimer();

    // Reset preview
    this._updatePreview();

    // Transition UI
    this.pipContainer.hidden = true;
    this.stateBadge.hidden = true;
    this.setupPanel.hidden = false;

    this._setState(State.IDLE);

    // Fresh VideoCapture instance for next session
    this.videoCapture = new VideoCapture();
    this.videoCapture.addEventListener("screenended", () => {
      this.videoSources.screen = false;
      this.screenBtn.classList.remove("active");
      this._updateFrameCapture();
      this._updatePreview();
    });
  }

  // ---------------------------------------------------------------------------
  // Mic / Camera / Screen toggles
  // ---------------------------------------------------------------------------

  _toggleMic() {
    if (this.micActive) {
      this.recorder.stop();
      this.micActive = false;
      this.micBtn.classList.remove("active");
    } else {
      this.recorder
        .start(
          (chunk) => this.client.sendAudio(chunk),
          (level) => {},
          { echoCancellation: false },
        )
        .catch((err) => console.error("[app] Recorder start failed:", err));
      this.micActive = true;
      this.micBtn.classList.add("active");
    }
  }

  async _toggleCamera() {
    if (!this.videoSources.camera) {
      try {
        const stream = await this.videoCapture.startCamera();
        this.videoSources.camera = true;
        this.cameraBtn.classList.add("active");
        this._updateFrameCapture();
        this._updatePreview();
      } catch (err) {
        console.error("[app] Camera start failed:", err);
      }
    } else {
      this.videoCapture.stopCamera();
      this.videoSources.camera = false;
      this.cameraBtn.classList.remove("active");
      this._updateFrameCapture();
      this._updatePreview();
    }
  }

  async _toggleScreen() {
    if (!this.videoSources.screen) {
      try {
        const stream = await this.videoCapture.startScreen();
        this.videoSources.screen = true;
        this.screenBtn.classList.add("active");
        this._updateFrameCapture();
        this._updatePreview();
      } catch (err) {
        // User cancelled the share dialog — silently return
        console.log("[app] Screen share cancelled or failed:", err.message);
        return;
      }
    } else {
      this.videoCapture.stopScreen();
      this.videoSources.screen = false;
      this.screenBtn.classList.remove("active");
      this._updateFrameCapture();
      this._updatePreview();
    }
  }

  _updateFrameCapture() {
    const hasSource = this.videoSources.camera || this.videoSources.screen;

    if (hasSource && !this.videoSources.sending) {
      this.videoCapture.startFrameCapture(
        (b64) => this.client.sendVideo(b64),
        1,
      );
      this.videoSources.sending = true;
    } else if (!hasSource && this.videoSources.sending) {
      this.videoCapture.stopFrameCapture();
      this.videoSources.sending = false;
    }
  }

  _updatePreview() {
    const hasCamera = this.videoSources.camera;
    const hasScreen = this.videoSources.screen;

    // Reset all
    this.previewScreen.classList.remove("active");
    this.previewScreen.srcObject = null;
    this.previewCamera.classList.remove("active");
    this.previewCamera.srcObject = null;
    this.previewCamPip.classList.remove("active");
    this.previewCamPip.srcObject = null;

    if (hasScreen && hasCamera) {
      // Screen as main, camera as PiP overlay
      this.previewScreen.srcObject = this.videoCapture.screenStream;
      this.previewScreen.classList.add("active");
      this.previewCamPip.srcObject = this.videoCapture.cameraStream;
      this.previewCamPip.classList.add("active");
    } else if (hasScreen) {
      // Screen only
      this.previewScreen.srcObject = this.videoCapture.screenStream;
      this.previewScreen.classList.add("active");
    } else if (hasCamera) {
      // Camera only — fills main area
      this.previewCamera.srcObject = this.videoCapture.cameraStream;
      this.previewCamera.classList.add("active");
    }
  }

  // ---------------------------------------------------------------------------
  // State management
  // ---------------------------------------------------------------------------

  _setState(newState) {
    this.state = newState;

    const labels = {
      [State.IDLE]: "Idle",
      [State.CONNECTING]: "Connecting",
      [State.LISTENING]: "Listening",
      [State.SPEAKING]: "Speaking",
      [State.ERROR]: "Error",
    };

    const colors = {
      [State.IDLE]: "#888",
      [State.CONNECTING]: "#f5a623",
      [State.LISTENING]: "#2dd4bf",
      [State.SPEAKING]: "#a78bfa",
      [State.ERROR]: "#ef4444",
    };

    if (this.stateBadge) {
      this.stateBadge.dataset.state = newState;
      this.stateText.textContent = labels[newState] || newState;
      this.stateDot.style.backgroundColor = colors[newState] || "#888";
      this.stateBadge.hidden = newState === State.IDLE;
    }
  }

  // ---------------------------------------------------------------------------
  // Subtitles
  // ---------------------------------------------------------------------------

  _showSubtitle(speaker, text) {
    this.subtitleText.textContent = `${speaker}: ${text}`;

    if (this._subtitleTimer) {
      clearTimeout(this._subtitleTimer);
    }
    this._subtitleTimer = setTimeout(() => {
      this._clearSubtitle();
    }, 4000);
  }

  _clearSubtitle() {
    if (this._subtitleTimer) {
      clearTimeout(this._subtitleTimer);
      this._subtitleTimer = null;
    }
    this.subtitleText.textContent = "";
  }

  // ---------------------------------------------------------------------------
  // Session timer
  // ---------------------------------------------------------------------------

  _startSessionTimer() {
    this.sessionStart = Date.now();
    this._updateTimerDisplay();
    this.timerInterval = setInterval(() => this._updateTimerDisplay(), 1000);
  }

  _stopSessionTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.sessionStart = null;
    if (this.sessionTimer) {
      this.sessionTimer.textContent = "0:00";
    }
  }

  _updateTimerDisplay() {
    if (!this.sessionStart || !this.sessionTimer) return;
    const elapsed = Math.floor((Date.now() - this.sessionStart) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    this.sessionTimer.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  // ---------------------------------------------------------------------------
  // Draggable PiP
  // ---------------------------------------------------------------------------

  _setupDraggable() {
    if (!this.pipHeader || !this.pipContainer) return;

    let offsetX = 0;
    let offsetY = 0;

    const onMouseMove = (e) => {
      this.pipContainer.style.left = `${e.clientX - offsetX}px`;
      this.pipContainer.style.top = `${e.clientY - offsetY}px`;
      this.pipContainer.style.right = "auto";
      this.pipContainer.style.bottom = "auto";
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      this.pipContainer.classList.remove("dragging");
    };

    this.pipHeader.addEventListener("mousedown", (e) => {
      const rect = this.pipContainer.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      this.pipContainer.classList.add("dragging");
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
      e.preventDefault();
    });
  }

  // ---------------------------------------------------------------------------
  // Error / close handling
  // ---------------------------------------------------------------------------

  _onError(detail) {
    this._setState(State.ERROR);
    console.error("[app] Gemini error:", detail);
  }

  _onClosed() {
    if (this.state !== State.IDLE) {
      // Unexpected close — client handles reconnection internally, just log
      console.warn(
        "[app] Connection closed unexpectedly in state:",
        this.state,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

const app = new VisionVoiceApp();
