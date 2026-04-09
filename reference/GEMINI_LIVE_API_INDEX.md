# Gemini Live API Documentation - Reference Suite

**Created:** March 28, 2026
**Sources:** https://ai.google.dev/gemini-api/docs/live-api/*

---

## Available Documents

### [GEMINI_LIVE_API_SUMMARY.txt](GEMINI_LIVE_API_SUMMARY.txt) (Quick Reference)

Quick-lookup format: capabilities overview, technical specs, supported models, use cases, API parameters.

### [GEMINI_LIVE_API_COMPLETE_REFERENCE.md](GEMINI_LIVE_API_COMPLETE_REFERENCE.md) (Overview + Capabilities)

Comprehensive guide covering features, technical specifications, supported models, getting started paths (SDK, WebSocket, ADK), and code examples.
**Source:** `/live-api` + `/live-api/capabilities`

### [GEMINI_LIVE_API_CAPABILITIES_REFERENCE.md](GEMINI_LIVE_API_CAPABILITIES_REFERENCE.md) (Full Capabilities Scrape)

Complete page content from Vertex AI documentation with all linked sections and references.
**Source:** `/live-api/capabilities`

### [GEMINI_LIVE_API_TOOLS.md](GEMINI_LIVE_API_TOOLS.md) (Tool Use)

Function calling (sync + async), Google Search grounding, combining tools, scheduling parameters (INTERRUPT/WHEN_IDLE/SILENT). Full Python and JavaScript examples.
**Source:** `/live-api/tools`

### [GEMINI_LIVE_API_SESSION_MANAGEMENT.md](GEMINI_LIVE_API_SESSION_MANAGEMENT.md) (Session Lifecycle)

Context window compression, session resumption, GoAway messages, generationComplete signals, connection limits and solutions.
**Source:** `/live-api/session-management`

### [GEMINI_SESSION_MANAGEMENT_QUICK_REFERENCE.txt](GEMINI_SESSION_MANAGEMENT_QUICK_REFERENCE.txt) (Session Quick Ref)

Fast-lookup session management reference with limits table and configuration snippets.

### [GEMINI_LIVE_API_EPHEMERAL_TOKENS.md](GEMINI_LIVE_API_EPHEMERAL_TOKENS.md) (Authentication)

Short-lived tokens for client-to-server WebSocket connections. Token creation, locked configurations, parameters reference.
**Source:** `/live-api/ephemeral-tokens`

### [GEMINI_LIVE_API_BEST_PRACTICES.md](GEMINI_LIVE_API_BEST_PRACTICES.md) (Design Patterns)

System instruction design, tool definition patterns, prompting, streaming (chunk sizes), context management, audio resampling, session management. Includes complete career coach example.
**Source:** `/live-api/best-practices`

---

## Quick Navigation

| Looking for...            | Start with                              |
| ------------------------- | --------------------------------------- |
| Quick overview            | `GEMINI_LIVE_API_SUMMARY.txt`           |
| Implementation guide      | `GEMINI_LIVE_API_COMPLETE_REFERENCE.md` |
| Function calling / Search | `GEMINI_LIVE_API_TOOLS.md`              |
| Session handling          | `GEMINI_LIVE_API_SESSION_MANAGEMENT.md` |
| Client-side auth          | `GEMINI_LIVE_API_EPHEMERAL_TOKENS.md`   |
| Design patterns           | `GEMINI_LIVE_API_BEST_PRACTICES.md`     |

---

## Key Specs at a Glance

| Aspect           | Value                                                        |
| ---------------- | ------------------------------------------------------------ |
| Protocol         | WebSocket (WSS) - Stateful                                   |
| Input Audio      | 16-bit PCM, 16kHz, little-endian                             |
| Output Audio     | 16-bit PCM, 24kHz, little-endian                             |
| Session Duration | 15 min audio / 2 min video (without compression)             |
| Languages        | 24 supported                                                 |
| Token Rate       | ~25 tokens/second of audio                                   |
| Resumption Token | Valid 2 hours                                                |
| Models           | gemini-3.1-flash-live-preview, gemini-2.5-flash-live-preview |

---

## File Structure

```
reference/
├── GEMINI_LIVE_API_INDEX.md                    (this file)
├── GEMINI_LIVE_API_SUMMARY.txt                 (quick reference)
├── GEMINI_LIVE_API_COMPLETE_REFERENCE.md        (overview + capabilities)
├── GEMINI_LIVE_API_CAPABILITIES_REFERENCE.md    (full capabilities scrape)
├── GEMINI_LIVE_API_TOOLS.md                     (function calling, search)
├── GEMINI_LIVE_API_SESSION_MANAGEMENT.md        (session lifecycle)
├── GEMINI_SESSION_MANAGEMENT_QUICK_REFERENCE.txt (session quick ref)
├── GEMINI_LIVE_API_EPHEMERAL_TOKENS.md          (auth tokens)
└── GEMINI_LIVE_API_BEST_PRACTICES.md            (design patterns)
```
