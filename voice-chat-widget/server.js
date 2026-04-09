require("dotenv").config();
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Provision ephemeral token for Gemini Live API
app.post("/api/token", async (req, res) => {
  try {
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
            sessionResumption: {},
            contextWindowCompression: { slidingWindow: {} },
            realtimeInputConfig: {
              automaticActivityDetection: { disabled: false },
            },
            systemInstruction: {
              parts: [
                {
                  text: "You are a helpful, friendly voice assistant. Keep responses concise and conversational. Speak naturally with warmth.",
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
  console.log(`Voice chat widget running at http://localhost:${PORT}`);
});
