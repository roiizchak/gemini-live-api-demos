# CLAUDE.md

This file is the single source of truth for how Claude should understand and operate within this workspace. It is automatically loaded at the start of every session.

---

## What This Is

This is a **Gemini Live API Demo Lab** — a workspace for building and iterating on demos that use Google's Gemini Live API for real-time multimodal interactions (voice, video, tool use, etc.). Each demo lives in its own directory. The first demo is a voice chat widget.

---

## Demos

### voice-chat-widget/

A floating voice assistant button powered by the Gemini Live API.

**How it works:** Express backend provisions ephemeral tokens. Browser connects directly to Gemini via WebSocket — no audio passes through the server.

**Architecture:**

- `server.js` — Express server, `POST /api/token` creates ephemeral tokens via `@google/genai` SDK
- `public/js/app.js` — VoiceWidget class with 5-state machine (IDLE/CONNECTING/LISTENING/SPEAKING/ERROR)
- `public/js/gemini-client.js` — WebSocket client for BidiGenerateContentConstrained
- `public/js/audio-recorder.js` — Mic capture, downsample to 16kHz PCM16, 40ms chunks
- `public/js/audio-player.js` — 24kHz playback via AudioWorklet
- `public/css/widget.css` — Dark glassmorphic button with state-based colors (teal=listening, purple=speaking)

**To run:**

```bash
cd voice-chat-widget
npm install          # first time only
node server.js       # runs on http://localhost:3000
```

Requires `GEMINI_API_KEY` in `voice-chat-widget/.env`.

**Current state:** Minimal button-only interface (~100 lines JS). Uses API defaults — no custom VAD, no echo cancellation. Model: `gemini-3.1-flash-live-preview`.

### vision-voice-demo/

A vision + voice assistant that sees your camera and screen while having a real-time voice conversation. Showcases the Gemini Live API's strongest differentiator: simultaneous video + audio input.

**How it works:** Express backend provisions ephemeral tokens with configurable system prompt and voice. Browser captures camera (`getUserMedia`) and screen (`getDisplayMedia`) simultaneously, composites them on an offscreen canvas (screen = main, camera = PiP), and sends JPEG frames at 1 FPS to Gemini alongside continuous audio. Preview shows live video streams at full frame rate.

**Architecture:**

- `server.js` — Express server, `POST /api/token` accepts `systemPrompt` and `voice` in body, creates ephemeral tokens with transcription enabled
- `public/js/app.js` — VisionVoiceApp class with 5-state machine + orthogonal video source flags (camera/screen/sending)
- `public/js/gemini-client.js` — WebSocket client with `sendAudio()` + `sendVideo()`, dispatches transcript events
- `public/js/video-capture.js` — Manages camera + screen streams, canvas compositing, 1 FPS JPEG export
- `public/js/audio-recorder.js` — Mic capture, 16kHz PCM16, 40ms chunks (copied from voice-chat-widget)
- `public/js/audio-player.js` — 24kHz playback via AudioWorklet (copied from voice-chat-widget)
- `public/css/vision-voice.css` — Dark glassmorphic theme with floating PiP, subtitles, state badge

**UI features:**

- Setup panel with editable system prompt and voice selector (8 voices)
- Floating draggable PiP preview with live camera/screen feeds (CSS overlay, not canvas)
- Floating subtitle captions that fade after 4 seconds
- State badge (connecting/listening/speaking)
- Auto language detection — responds in the user's spoken language

**To run:**

```bash
cd vision-voice-demo
npm install          # first time only
node server.js       # runs on http://localhost:3000
```

Requires `GEMINI_API_KEY` in `vision-voice-demo/.env`.

**Current state:** Fully working. Camera + screen share with PiP compositing, voice conversation, subtitles, voice selection, multilingual support. Model: `gemini-3.1-flash-live-preview`.

---

## Adding New Demos

Each demo gets its own directory at the workspace root. Follow this pattern:

- Own `package.json` and dependencies
- Own `.env` for API keys (git-ignored)
- Express backend for token provisioning (keep API keys server-side)
- Static frontend served from `public/`

---

## Workspace Structure

| Directory            | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| `voice-chat-widget/` | First demo — floating voice assistant button                 |
| `reference/`         | Gemini Live API documentation (8 reference files + index)    |
| `context/`           | Project overview, goals, and current state. Read by `/prime` |
| `plans/`             | Implementation plans (auto-copied from plan mode via hooks)  |
| `outputs/`           | Research data, deliverables                                  |
| `scripts/`           | Automation scripts                                           |
| `.claude/commands/`  | Slash commands (`/prime`)                                    |
| `.claude/skills/`    | Packaged skills (mcp-integration, skill-creator)             |
| `.claude/hooks/`     | Security hooks (block .env reads, redirect plans)            |

---

## Reference Documentation

The `reference/` directory contains comprehensive Gemini Live API docs:

| File                                        | Content                       |
| ------------------------------------------- | ----------------------------- |
| `GEMINI_LIVE_API_INDEX.md`                  | Master reference — start here |
| `GEMINI_LIVE_API_COMPLETE_REFERENCE.md`     | Full technical reference      |
| `GEMINI_LIVE_API_CAPABILITIES_REFERENCE.md` | API capabilities overview     |
| `GEMINI_LIVE_API_EPHEMERAL_TOKENS.md`       | Token provisioning docs       |
| `GEMINI_LIVE_API_SESSION_MANAGEMENT.md`     | Session lifecycle             |
| `GEMINI_LIVE_API_BEST_PRACTICES.md`         | Best practices                |
| `GEMINI_LIVE_API_TOOLS.md`                  | Tool use with Gemini Live     |

Sourced from https://ai.google.dev/gemini-api/docs/live-api/ (March 2026).

---

## The WAT Framework

This workspace uses the **WAT framework** — Workflows, Agents, Tools. Probabilistic AI handles reasoning and coordination; deterministic code handles execution.

### Layer 1: Workflows (Instructions)

| Location            | What It Provides                       |
| ------------------- | -------------------------------------- |
| `CLAUDE.md`         | Master workspace documentation         |
| `context/`          | Project overview, goals, current state |
| `.claude/commands/` | Slash commands (`/prime`)              |
| `plans/`            | Implementation plans                   |
| `reference/`        | Gemini Live API documentation          |

### Layer 2: Agents (Decision-Makers)

Claude is the primary agent. Agent teams can be spawned for parallel work (research, code, review).

### Layer 3: Tools (Execution)

| Tool Type          | Location                          |
| ------------------ | --------------------------------- |
| Automation scripts | `scripts/`                        |
| MCP tools          | Gemini, Firecrawl, Context7, etc. |
| Skills             | `.claude/skills/`                 |
| Built-in           | File ops, bash, web fetch, search |

**Before building anything new**, check existing tools: `scripts/` → MCP tools → `reference/` → `outputs/`.

### Operating Principles

- Orchestrate, don't execute directly — use tools and existing resources
- Reuse before creating
- Verify after modifying — never assume success
- Learn from failures — capture gotchas so they don't repeat

---

## Commands

### /prime

Initialize a new session. Claude reads CLAUDE.md and `context/`, then confirms understanding.

---

## Session Workflow

1. **Start**: Run `/prime` to load context
2. **Work**: Build demos, research API features, debug issues
3. **Plan**: Use plan mode for significant changes (auto-copied to `plans/`)
4. **Maintain**: Update CLAUDE.md and `context/` as the workspace evolves

---

## Agent Teams

When asked to create a team of agents, Claude:

1. **Analyzes** the task into independent subtasks
2. **Defines** agents with clear roles and self-contained prompts
3. **Launches** independent agents in parallel (single message, multiple Task calls)
4. **Coordinates** results — merges findings, resolves conflicts
5. **Iterates** — resumes agents or launches new ones as needed

Use `isolation: "worktree"` when agents write code that could conflict.

---

## Shell Aliases

| Alias | Command                                          | Use                            |
| ----- | ------------------------------------------------ | ------------------------------ |
| `gs`  | `claude "/prime"`                                | Safe mode — review each action |
| `gr`  | `claude --dangerously-skip-permissions "/prime"` | Autonomous mode                |

Both auto-navigate to workspace and run `/prime`.

---

## Critical: Maintain This File

After any workspace change, check if CLAUDE.md needs updating:

- New demo added? Document it in the Demos section.
- New reference docs? Add to the reference table.
- New command or script? Document it.
- Discovered a gotcha? Capture it.

---

## Context Awareness

The context window auto-compacts as it approaches limits. Do not stop tasks early due to token concerns — save progress to memory before compaction. Complete tasks fully.

### Key References

- **Agent Teams**: `reference/agent-teams-guide.md` — master guide for agent teams
- **Gemini Live API**: `reference/GEMINI_LIVE_API_INDEX.md` — start here for API docs
