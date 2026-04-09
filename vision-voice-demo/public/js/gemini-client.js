/**
 * WebSocket client for the Gemini Live API.
 * Manages connection lifecycle, message protocol,
 * session resumption, and event dispatching.
 *
 * Extended for vision-voice-demo: adds sendVideo() for
 * streaming camera frames alongside audio.
 */
class GeminiClient extends EventTarget {
  constructor() {
    super();
    this.ws = null;
    this.resumptionHandle = null;
    this.isSetupComplete = false;
    this._reconnectAttempts = 0;
    this._maxReconnectAttempts = 5;
    this._token = null;
    this._audioChunksSent = 0;
    this._videoFramesSent = 0;
  }

  async connect(token, { systemPrompt, voice } = {}) {
    console.log(
      "[gemini] connect() called, token:",
      token?.substring(0, 30) + "...",
    );
    this._token = token;
    this._systemPrompt = systemPrompt || null;
    this._voice = voice || null;
    this._intentionalClose = false;
    this._reconnectAttempts = 0;
    this._audioChunksSent = 0;
    this._videoFramesSent = 0;
    this._openConnection(token);
  }

  _openConnection(token) {
    let url;
    if (token.startsWith("auth_tokens/")) {
      url = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=${token}`;
      this._constrained = true;
    } else {
      url = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${token}`;
      this._constrained = false;
    }
    console.log("[gemini] Opening WebSocket, constrained:", this._constrained);

    this.ws = new WebSocket(url);
    this.isSetupComplete = false;

    this.ws.onopen = () => {
      console.log("[gemini] WebSocket opened, sending setup...");
      this._sendSetup();
    };
    this.ws.onmessage = async (e) => {
      try {
        const text = typeof e.data === "string" ? e.data : await e.data.text();
        const msg = JSON.parse(text);
        this._handleMessage(msg);
      } catch (err) {
        console.error("[gemini] Failed to parse message:", err);
      }
    };
    this.ws.onclose = (e) => {
      console.log(
        "[gemini] WebSocket closed, code:",
        e.code,
        "reason:",
        e.reason,
        "clean:",
        e.wasClean,
      );
      this._handleClose(e);
    };
    this.ws.onerror = (e) => {
      console.error("[gemini] WebSocket error:", e);
      this.dispatchEvent(
        new CustomEvent("error", { detail: "WebSocket connection failed" }),
      );
    };
  }

  _sendSetup() {
    let msg;
    if (this._constrained) {
      // Constrained: only send non-locked fields (model, system instruction, etc. locked at token creation)
      msg = {
        setup: {
          generationConfig: {
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Aoede" },
              },
            },
          },
          sessionResumption: this.resumptionHandle
            ? { handle: this.resumptionHandle }
            : {},
        },
      };
    } else {
      // Standard: send full config
      msg = {
        setup: {
          model: "models/gemini-3.1-flash-live-preview",
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Aoede" },
              },
            },
          },
          systemInstruction: {
            parts: [
              {
                text: "You are a helpful, friendly voice assistant. The user speaks English. Keep responses concise and conversational. Speak naturally in English with warmth.",
              },
            ],
          },
          realtimeInputConfig: {
            automaticActivityDetection: { disabled: false },
          },
          contextWindowCompression: { slidingWindow: {} },
          sessionResumption: this.resumptionHandle
            ? { handle: this.resumptionHandle }
            : {},
        },
      };
    }
    console.log("[gemini] Sending setup:", JSON.stringify(msg));
    this.ws.send(JSON.stringify(msg));
  }

  sendAudio(base64Pcm) {
    if (this.ws?.readyState !== WebSocket.OPEN || !this.isSetupComplete) return;
    this._audioChunksSent++;
    if (this._audioChunksSent <= 3 || this._audioChunksSent % 50 === 0) {
      console.log(
        `[gemini] sendAudio chunk #${this._audioChunksSent}, size: ${base64Pcm.length} chars`,
      );
    }
    this.ws.send(
      JSON.stringify({
        realtimeInput: {
          audio: {
            mimeType: "audio/pcm;rate=16000",
            data: base64Pcm,
          },
        },
      }),
    );
  }

  sendVideo(base64Jpeg) {
    if (this.ws?.readyState !== WebSocket.OPEN || !this.isSetupComplete) return;
    this._videoFramesSent = (this._videoFramesSent || 0) + 1;
    if (this._videoFramesSent <= 3 || this._videoFramesSent % 30 === 0) {
      console.log(
        `[gemini] sendVideo frame #${this._videoFramesSent}, size: ${base64Jpeg.length} chars`,
      );
    }
    this.ws.send(
      JSON.stringify({
        realtimeInput: {
          video: {
            mimeType: "image/jpeg",
            data: base64Jpeg,
          },
        },
      }),
    );
  }

  _handleMessage(msg) {
    // Log every message type received
    const keys = Object.keys(msg);
    console.log("[gemini] Received message, keys:", keys);

    if (msg.setupComplete !== undefined) {
      console.log("[gemini] >>> setupComplete received!");
      this.isSetupComplete = true;
      this._reconnectAttempts = 0;
      this.dispatchEvent(new CustomEvent("setupComplete"));
      return;
    }

    if (msg.sessionResumptionUpdate) {
      console.log(
        "[gemini] Session resumption update, hasHandle:",
        !!msg.sessionResumptionUpdate.newHandle,
      );
      if (msg.sessionResumptionUpdate.newHandle) {
        this.resumptionHandle = msg.sessionResumptionUpdate.newHandle;
      }
      return;
    }

    if (msg.goAway) {
      console.log("[gemini] GoAway received:", msg.goAway);
      this.dispatchEvent(new CustomEvent("goAway", { detail: msg.goAway }));
      this._reconnect();
      return;
    }

    if (msg.toolCall) {
      console.log("[gemini] Tool call received (unhandled):", msg.toolCall);
      return;
    }

    if (msg.serverContent) {
      const sc = msg.serverContent;

      if (sc.interrupted) {
        console.log("[gemini] >>> interrupted");
        this.dispatchEvent(new CustomEvent("interrupted"));
        return;
      }

      if (sc.modelTurn?.parts) {
        let audioChunks = 0;
        let textParts = 0;
        for (const part of sc.modelTurn.parts) {
          if (part.inlineData?.data) {
            audioChunks++;
            this.dispatchEvent(
              new CustomEvent("audio", { detail: part.inlineData.data }),
            );
          }
          if (part.text) {
            textParts++;
            console.log(
              "[gemini] Model text part:",
              part.text.substring(0, 100),
            );
          }
        }
        if (audioChunks > 0) {
          console.log(`[gemini] >>> audio: ${audioChunks} chunk(s)`);
        }
      }

      if (sc.inputTranscription?.text) {
        console.log(
          "[gemini] >>> inputTranscript:",
          sc.inputTranscription.text,
        );
        this.dispatchEvent(
          new CustomEvent("inputTranscript", {
            detail: { text: sc.inputTranscription.text },
          }),
        );
      }

      if (sc.outputTranscription?.text) {
        console.log(
          "[gemini] >>> outputTranscript:",
          sc.outputTranscription.text,
        );
        this.dispatchEvent(
          new CustomEvent("outputTranscript", {
            detail: { text: sc.outputTranscription.text },
          }),
        );
      }

      if (sc.turnComplete) {
        console.log("[gemini] >>> turnComplete");
        this.dispatchEvent(new CustomEvent("turnComplete"));
      }

      if (sc.generationComplete) {
        console.log("[gemini] >>> generationComplete");
        this.dispatchEvent(new CustomEvent("generationComplete"));
      }

      // Log any unrecognized serverContent fields
      const knownKeys = [
        "modelTurn",
        "interrupted",
        "inputTranscription",
        "outputTranscription",
        "turnComplete",
        "generationComplete",
      ];
      const unknownKeys = Object.keys(sc).filter((k) => !knownKeys.includes(k));
      if (unknownKeys.length > 0) {
        console.log(
          "[gemini] Unknown serverContent keys:",
          unknownKeys,
          JSON.stringify(sc).substring(0, 300),
        );
      }
    }

    // Log completely unrecognized top-level messages
    const knownTopLevel = [
      "setupComplete",
      "sessionResumptionUpdate",
      "goAway",
      "toolCall",
      "serverContent",
    ];
    const unknownTop = keys.filter((k) => !knownTopLevel.includes(k));
    if (unknownTop.length > 0) {
      console.log(
        "[gemini] Unknown top-level keys:",
        unknownTop,
        JSON.stringify(msg).substring(0, 300),
      );
    }
  }

  _handleClose(e) {
    this.isSetupComplete = false;
    if (this.resumptionHandle && !this._intentionalClose) {
      console.log("[gemini] Unexpected close, attempting reconnect...");
      this._reconnect();
    } else {
      this.dispatchEvent(new CustomEvent("closed"));
    }
  }

  async _reconnect() {
    if (this._reconnectAttempts >= this._maxReconnectAttempts) {
      console.error("[gemini] Max reconnection attempts reached");
      this.dispatchEvent(
        new CustomEvent("error", {
          detail: "Max reconnection attempts reached",
        }),
      );
      return;
    }

    this._reconnectAttempts++;
    const delay = Math.min(
      1000 * Math.pow(2, this._reconnectAttempts - 1),
      8000,
    );
    console.log(
      `[gemini] Reconnect attempt ${this._reconnectAttempts} in ${delay}ms...`,
    );

    await new Promise((r) => setTimeout(r, delay));

    try {
      const fetchOpts = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemPrompt: this._systemPrompt,
          voice: this._voice,
        }),
      };
      const resp = await fetch("/api/token", fetchOpts);
      if (!resp.ok) throw new Error("Token refresh failed");
      const { token } = await resp.json();
      this._token = token;
      this._openConnection(token);
    } catch (err) {
      console.error("[gemini] Reconnect failed:", err);
      this.dispatchEvent(new CustomEvent("error", { detail: err.message }));
    }
  }

  disconnect() {
    console.log("[gemini] disconnect() called");
    this._intentionalClose = true;
    this.ws?.close();
    this.ws = null;
    this.isSetupComplete = false;
  }
}

window.GeminiClient = GeminiClient;
