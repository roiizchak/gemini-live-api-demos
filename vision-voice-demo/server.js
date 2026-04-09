require("dotenv").config();
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Parse JSON request bodies
app.use(express.json());

// Provision ephemeral token for Gemini Live API
app.post("/api/token", async (req, res) => {
  try {
    const systemPrompt =
      req.body?.systemPrompt ||
      "CRITICAL RULE: You MUST respond in whatever language the user is currently speaking. Monitor for language switches — if the user switches from English to Hebrew or Hebrew to English mid-conversation, you MUST immediately switch too. Every single response must match the language of the user's most recent message. Never stick to a previous language.\n\nYou are a helpful, friendly voice assistant. You may receive video frames from the user's camera or screen — if you do, respond naturally about what you see. If no video is being shared, just have a normal voice conversation. Do not ask the user to show you anything unless they bring it up. Keep responses concise and conversational.";
    const voice = req.body?.voice || "Puck";

    const now = Date.now();
    const expireTime = new Date(now + 30 * 60 * 1000).toISOString();
    const newSessionExpireTime = new Date(now + 2 * 60 * 1000).toISOString();
    console.log("[server] Creating ephemeral token...");
    const token = await client.authTokens.create({
      config: {
        uses: 1,
        expireTime,
        newSessionExpireTime,
        liveConnectConstraints: {
          model: "gemini-3.1-flash-live-preview",
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice },
              },
            },
            sessionResumption: {},
            contextWindowCompression: { slidingWindow: {} },
            realtimeInputConfig: {
              automaticActivityDetection: { disabled: false },
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            systemInstruction: {
              parts: [
                {
                  text: systemPrompt,
                },
              ],
            },
          },
        },
        httpOptions: { apiVersion: "v1alpha" },
      },
    });

    console.log(
      "[server] Token created:",
      token.name?.substring(0, 30) + "...",
    );
    res.json({ token: token.name });
  } catch (err) {
    console.error("[server] Token creation failed:", err.message, err);
    res.status(500).json({ error: "Failed to create session token" });
  }
});

app.listen(PORT, () => {
  console.log(`Vision + Voice demo running at http://localhost:${PORT}`);
});
