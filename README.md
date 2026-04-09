# Gemini Live API Demo Lab

Two production-ready demos showcasing Google's Gemini Live API for real-time multimodal interactions — voice conversations and vision+voice with camera/screen share.

## Demos

### 1. Voice Chat Widget (`voice-chat-widget/`)

A floating voice assistant button. Click to talk, get audio responses.

- Ephemeral token auth (API key stays server-side)
- WebSocket streaming via BidiGenerateContent
- 5-state machine (idle / connecting / listening / speaking / error)
- 16 kHz PCM16 input, 24 kHz AudioWorklet playback
- Dark glassmorphic UI with state-based colors

### 2. Vision + Voice (`vision-voice-demo/`)

Real-time voice conversation with simultaneous camera and screen share.

- Camera + screen capture with picture-in-picture compositing
- 1 FPS JPEG frames sent alongside continuous audio
- Configurable system prompt and voice selector (8 Gemini voices)
- Live transcription subtitles
- Multilingual — responds in the user's spoken language
- Floating draggable PiP preview

## Quick Start

1. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

2. Pick a demo:

```bash
cd voice-chat-widget   # or vision-voice-demo
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm install
node server.js
```

3. Open http://localhost:3000

## Architecture

Both demos share the same pattern:

- **Express backend** (`server.js`) — provisions ephemeral tokens via `@google/genai` SDK
- **Static frontend** (`public/`) — connects directly to Gemini via WebSocket
- No audio/video passes through the server — all streaming is browser-to-Gemini

```
Browser ──ephemeral token──▶ Express server ──SDK──▶ Gemini API
   │                                                      │
   └──────────WebSocket (audio/video streaming)───────────┘
```

## Reference Documentation

The `reference/` directory contains comprehensive Gemini Live API documentation sourced from [ai.google.dev](https://ai.google.dev/gemini-api/docs/live-api/) (March 2026). Start with `GEMINI_LIVE_API_INDEX.md`.

## For Claude Code Users

This repo includes `CLAUDE.md` with full workspace documentation, `.claude/commands/prime.md` for session initialization, and `.claude/hooks/` for security (blocks `.env` reads, redirects plans).

## Requirements

- Node.js 18+
- A Gemini API key with Live API access
- A modern browser (Chrome/Edge recommended for AudioWorklet + getUserMedia)

## License

[MIT](LICENSE)
