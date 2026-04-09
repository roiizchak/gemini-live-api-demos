/**
 * Manages camera and screen share streams, composites them on an
 * offscreen canvas, and exports JPEG frames at a configurable FPS.
 *
 * Camera-only: fills entire canvas.
 * Screen-only: fills entire canvas.
 * Both: screen fills canvas, camera drawn as PiP (bottom-right).
 *
 * Extends EventTarget so consumers can listen for 'screenended'.
 */
class VideoCapture extends EventTarget {
  constructor() {
    super();

    this.cameraStream = null;
    this.screenStream = null;

    this.canvas = document.createElement("canvas");
    this.canvasWidth = 1024;
    this.canvasHeight = 768;
    this.canvas.width = this.canvasWidth;
    this.canvas.height = this.canvasHeight;
    this.ctx = this.canvas.getContext("2d");

    this.cameraVideo = document.createElement("video");
    this.cameraVideo.setAttribute("playsinline", "");
    this.cameraVideo.muted = true;
    this.cameraVideo.style.display = "none";

    this.screenVideo = document.createElement("video");
    this.screenVideo.setAttribute("playsinline", "");
    this.screenVideo.muted = true;
    this.screenVideo.style.display = "none";

    this.frameInterval = null;
    this.onFrame = null;
    this.isCapturing = false;

    this.pipScale = 0.2;
    this.jpegQuality = 0.6;

    this._frameCount = 0;
  }

  // --------------- Media acquisition ---------------

  async startCamera() {
    this.cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480 },
      audio: false,
    });
    this.cameraVideo.srcObject = this.cameraStream;
    await this.cameraVideo.play();
    return this.cameraStream;
  }

  async startScreen() {
    this.screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: { cursor: "always" },
      audio: false,
    });
    this.screenVideo.srcObject = this.screenStream;
    await this.screenVideo.play();

    // Detect when the user stops sharing via browser chrome
    const track = this.screenStream.getVideoTracks()[0];
    if (track) {
      track.onended = () => {
        this.screenStream = null;
        this.screenVideo.srcObject = null;
        this.screenVideo.pause();
        this.dispatchEvent(new Event("screenended"));
      };
    }

    return this.screenStream;
  }

  stopCamera() {
    if (this.cameraStream) {
      this.cameraStream.getTracks().forEach((t) => t.stop());
      this.cameraStream = null;
    }
    this.cameraVideo.pause();
  }

  stopScreen() {
    if (this.screenStream) {
      this.screenStream.getTracks().forEach((t) => t.stop());
      this.screenStream = null;
    }
    this.screenVideo.pause();
  }

  // --------------- Frame capture loop ---------------

  startFrameCapture(onFrame, fps = 1) {
    this.onFrame = onFrame;
    this.isCapturing = true;
    this._frameCount = 0;
    this.frameInterval = setInterval(() => this._captureFrame(), 1000 / fps);
  }

  stopFrameCapture() {
    clearInterval(this.frameInterval);
    this.frameInterval = null;
    this.isCapturing = false;
    this.onFrame = null;
  }

  _captureFrame() {
    const hasCamera = this.cameraStream && this.cameraStream.active;
    const hasScreen = this.screenStream && this.screenStream.active;

    if (!hasCamera && !hasScreen) return;

    // Black background
    this.ctx.fillStyle = "#000";
    this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

    if (hasScreen) {
      // Screen fills the canvas
      this.ctx.drawImage(
        this.screenVideo,
        0,
        0,
        this.canvasWidth,
        this.canvasHeight,
      );
    } else if (hasCamera) {
      // Camera alone fills the canvas
      this.ctx.drawImage(
        this.cameraVideo,
        0,
        0,
        this.canvasWidth,
        this.canvasHeight,
      );
    }

    // Camera as PiP when both are active
    if (hasScreen && hasCamera) {
      const pipW = this.canvasWidth * this.pipScale;
      const videoW = this.cameraVideo.videoWidth || 640;
      const videoH = this.cameraVideo.videoHeight || 480;
      const pipH = pipW * (videoH / videoW);

      const padding = 16;
      const radius = 8;
      const x = this.canvasWidth - pipW - padding;
      const y = this.canvasHeight - pipH - padding;

      // Clip to rounded rectangle and draw camera
      this.ctx.save();
      this._roundedRect(x, y, pipW, pipH, radius);
      this.ctx.clip();
      this.ctx.drawImage(this.cameraVideo, x, y, pipW, pipH);
      this.ctx.restore();

      // Border
      this.ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
      this.ctx.lineWidth = 2;
      this._roundedRect(x, y, pipW, pipH, radius);
      this.ctx.stroke();
    }

    // Export JPEG and invoke callback
    const dataUrl = this.canvas.toDataURL("image/jpeg", this.jpegQuality);
    const base64 = dataUrl.split(",")[1];
    if (this.onFrame) {
      this.onFrame(base64);
    }

    // Sparse logging: first 3 frames, then every 30th
    this._frameCount++;
    if (this._frameCount <= 3 || this._frameCount % 30 === 0) {
      console.log(`[video-capture] frame #${this._frameCount}`);
    }
  }

  // --------------- Helpers ---------------

  _roundedRect(x, y, w, h, r) {
    this.ctx.beginPath();
    this.ctx.moveTo(x + r, y);
    this.ctx.lineTo(x + w - r, y);
    this.ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    this.ctx.lineTo(x + w, y + h - r);
    this.ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    this.ctx.lineTo(x + r, y + h);
    this.ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    this.ctx.lineTo(x, y + r);
    this.ctx.quadraticCurveTo(x, y, x + r, y);
    this.ctx.closePath();
  }

  getPreviewStream() {
    if (!this._previewStream) {
      this._previewStream = this.canvas.captureStream(1);
    }
    return this._previewStream;
  }

  destroy() {
    this.stopFrameCapture();
    this.stopCamera();
    this.stopScreen();
  }
}

window.VideoCapture = VideoCapture;
