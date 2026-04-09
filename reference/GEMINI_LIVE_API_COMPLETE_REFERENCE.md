# Gemini Live API - Complete Reference Documentation

**Last Updated:** March 26, 2026

---

## Table of Contents

1. [Overview](#overview)
2. [Key Capabilities](#key-capabilities)
3. [Technical Specifications](#technical-specifications)
4. [Supported Models](#supported-models)
5. [Use Cases](#use-cases)
6. [Getting Started](#getting-started)
7. [References](#references)

---

## Overview

**Gemini Live API** enables low-latency, real-time voice and video interactions with Gemini. It processes continuous streams of audio, video, or text to deliver immediate, human-like spoken responses, creating a natural conversational experience for users.

**Official Documentation:**
- Main Overview: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api
- Google AI Developers: https://ai.google.dev/gemini-api/docs/live-api/capabilities
- Try in Studio: https://console.cloud.google.com/vertex-ai/studio/multimodal-live

---

## Key Capabilities

### 1. Native Audio Processing
- **Input:** Raw 16-bit PCM audio at 16kHz, little-endian
- **Output:** Raw 16-bit PCM audio at 24kHz, little-endian
- **Quality:** Natural, realistic-sounding speech across multiple languages
- **Support:** High audio quality with minimal latency

### 2. Multilingual Support
- **Languages:** 24 supported languages
- **Switching:** Seamless multilingual switching
- **Tone Adaptation:** Emotional tone matching and response adaptation

### 3. Voice Activity Detection (VAD)
- **Barge-in:** Users can interrupt the model at any time
- **Responsive Interactions:** Immediate recognition and interruption handling
- **Natural Conversation Flow:** Maintains natural turn-taking

### 4. Audio Transcriptions
- **User Input:** Real-time transcription of user speech
- **Model Output:** Text transcripts of generated responses
- **Format:** Full conversation transcripts available
- **Use Case:** Logging, analysis, and accessibility

### 5. Affective Dialog
- **Expression Recognition:** Analyzes user's input expression
- **Response Adaptation:** Adjusts response style and tone to match user emotion
- **Emotional Intelligence:** Contextual emotional awareness
- **Tone Matching:** Empathetic response generation

### 6. Tool Use and Integration
- **Function Calling:** Direct integration with custom functions
- **Google Search Integration:** Dynamic information retrieval
- **Tool Orchestration:** Seamless function execution within conversations
- **Dynamic Interactions:** Context-aware tool selection

### 7. Proactive Audio (Preview)
- **Response Control:** Developer can control when the model responds
- **Context Management:** Define response contexts and triggers
- **Active Conversation Steering:** Guide conversation flow
- **Custom Activation:** Application-defined response conditions

### 8. Video Input Support
- **Format:** JPEG or PNG images
- **Frame Rate:** 1 FPS (frames per second)
- **Modality:** Full multimodal (audio + video + text)
- **Use Cases:** Vision-enabled agents, context-aware interactions

### 9. Text Input
- **Parallel Input:** Text can be sent alongside audio
- **Format:** String-based input
- **Use Cases:** Supplementary information, commands, context

### 10. Session Management
- **Protocol:** Stateful WebSocket connection (WSS)
- **Duration Audio-only:** 15 minutes maximum
- **Duration Audio+Video:** 2 minutes maximum
- **State Persistence:** Maintains conversation context

---

## Technical Specifications

| Specification | Details |
|---|---|
| **Protocol** | Stateful WebSocket connection (WSS) |
| **Input Audio Format** | Raw 16-bit PCM audio, 16kHz, little-endian |
| **Output Audio Format** | Raw 16-bit PCM audio, 24kHz, little-endian |
| **Video Input** | JPEG or PNG, 1 FPS |
| **Text Input** | String format |
| **Session Duration (Audio-only)** | 15 minutes maximum |
| **Session Duration (Audio+Video)** | 2 minutes maximum |
| **Languages** | 24 supported languages |
| **Authentication** | API key or service account required |
| **Endpoint** | Vertex AI and Google AI for Developers platforms |

### API Parameters

#### Audio Parameters
- **Type:** Blob (PCM format)
- **Sample Rate:** 16 kHz
- **Bit Depth:** 16-bit
- **Byte Order:** Little-endian
- **Transcription Option:** Boolean flag for audio transcription

#### Video Parameters
- **Type:** Blob (JPEG/PNG)
- **Frame Rate:** 1 FPS
- **Resolution:** Variable (optimized automatically)
- **Purpose:** Context provision for multimodal interactions

#### Text Parameters
- **Type:** String
- **Required:** No (optional supplementary input)
- **Use Case:** Commands, queries, supplementary context

#### Configuration Parameters
- **output_audio_transcription:** Boolean - enable transcription of model output
- **input_audio_transcription:** Boolean - enable transcription of user input
- **speechConfig:** Object - voice and language configuration
- **affectiveDialogConfig:** Object - emotional response settings
- **toolConfig:** Object - tool use and function calling configuration

---

## Supported Models

### Model: gemini-live-2.5-flash-native-audio
- **Availability:** Generally available (GA)
- **Recommended Use Case:** Low-latency voice agents with seamless multilingual switching
- **Special Features:** Emotional tone recognition and adaptation
- **Status:** Production-ready

#### Supported Features:
- Native audio processing
- Audio transcriptions (input and output)
- Voice activity detection (barge-in)
- Affective dialog (emotional tone adaptation)
- Proactive audio (preview)
- Tool use and function calling

### Model: gemini-live-2.5-flash-preview-native-audio-09-2025
- **Availability:** Public preview
- **Recommended Use Case:** Cost-efficient real-time voice agents
- **Focus:** Improved cost efficiency while maintaining quality
- **Status:** Preview

#### Supported Features:
- Native audio processing
- Audio transcriptions (input and output)
- Voice activity detection (barge-in)
- Affective dialog (emotional tone adaptation)
- Proactive audio (preview)
- Tool use and function calling

---

## Use Cases

### 1. E-commerce and Retail
- **Shopping Assistants:** Personalized product recommendations
- **Support Agents:** Real-time customer issue resolution
- **Interactive Experience:** Voice-enabled shopping experience

### 2. Gaming
- **Interactive NPCs:** Non-player character conversations
- **In-game Assistance:** Real-time help and tutorials
- **Live Translation:** In-game content translation

### 3. Next-Gen Interfaces
- **Robotics:** Voice and video communication with robots
- **Smart Glasses:** Augmented reality interactions
- **Vehicles:** In-car voice assistant and entertainment

### 4. Healthcare
- **Health Companions:** Patient support and education
- **Remote Consultation:** Preliminary assessment and guidance
- **Wellness Education:** Personalized health information

### 5. Financial Services
- **AI Advisors:** Wealth management assistance
- **Investment Guidance:** Personalized investment recommendations
- **Financial Planning:** Interactive financial coaching

### 6. Education
- **AI Mentors:** Personalized tutoring and instruction
- **Learner Companions:** Study assistance and feedback
- **Interactive Learning:** Real-time educational interactions

---

## Getting Started

### 1. Gen AI SDK (Recommended for Python)
- **Best For:** Python backend development
- **Approach:** High-level SDK with simplified abstractions
- **Tutorial:** https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-sdk
- **Advantage:** Easiest to use, production-ready

### 2. WebSocket Protocol (Raw Control)
- **Best For:** Custom implementations and real-time control
- **Approach:** Direct WebSocket connection management
- **Frontend:** JavaScript recommended
- **Backend:** Python recommended
- **Tutorial:** https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-websocket
- **Advantage:** Maximum control over protocol details

### 3. Agent Development Kit (ADK)
- **Best For:** Building complete agents
- **Approach:** Framework for voice and video agents
- **Tutorial:** https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-adk
- **Advantage:** Pre-built agent patterns and utilities

### Partner Integrations (WebRTC)

Partners that have integrated Gemini Live API:

1. **Daily** - https://www.daily.co/products/gemini/multimodal-live-api/
2. **LiveKit** - https://docs.livekit.io/agents/integrations/google/#multimodal-live-api
3. **Twilio** - https://www.twilio.com/docs
4. **Voximplant** - https://voximplant.com/products/gemini-client

---

## Code Examples Overview

### Python (Gen AI SDK - Recommended)

```python
# Pseudo-code structure
from google.generativeai import GenerativeModel

model = GenerativeModel("gemini-live-2.5-flash-native-audio")
session = model.start_multimodal_live_session()

# Send audio stream
await session.send_realtime_input(audio=audio_data)

# Receive audio response
response = await session.receive_audio_output()
```

### JavaScript/WebSocket

```javascript
// Pseudo-code structure
const ws = new WebSocket('wss://generativelanguage.googleapis.com/...');

// Send audio
ws.send(audioData);

// Receive response
ws.onmessage = (event) => {
  const audioResponse = event.data;
};
```

---

## Key Technical Notes

### Audio Format Requirements
- Use raw PCM format (not compressed formats like MP3 or AAC)
- Ensure correct sample rate (16kHz input, 24kHz output)
- Maintain little-endian byte order for PCM data
- 16-bit depth is required

### Session Lifecycle
- Sessions have strict time limits
- Audio-only sessions: 15 minutes maximum
- Audio+Video sessions: 2 minutes maximum
- Plan session management accordingly

### Performance Considerations
- Low-latency protocol (WebSocket)
- Stateful connection maintains context
- Continuous streaming for real-time response
- Efficient audio encoding/decoding

### Integration Best Practices
- Use Gen AI SDK for standard use cases
- Consider partner integrations for WebRTC scenarios
- Implement proper error handling for stream interruptions
- Monitor session duration to prevent timeouts

---

**Document Generated:** March 28, 2026
**Source:** Google Cloud Vertex AI & Google AI for Developers
**Format:** Markdown Reference Document
