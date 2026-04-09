# Gemini Live API - Best Practices

**Source:** https://ai.google.dev/gemini-api/docs/live-api/best-practices
**Last Updated:** 2026-03-25 UTC

---

## Quick Reference

| Aspect                      | Best Practice                                   |
| --------------------------- | ----------------------------------------------- |
| Audio Chunk Size            | 20ms - 40ms                                     |
| Input Buffering             | 20ms - 100ms (minimal)                          |
| Audio Input Format          | Resample to 16kHz before transmission           |
| Audio Output Format         | 24kHz, 16-bit PCM                               |
| Token Accumulation          | ~25 tokens/second of audio                      |
| Session Without Compression | 15 min (audio-only) / 2 min (audio-video)       |
| Resumption Token Validity   | 2 hours after session terminates                |
| Language Specification      | Match `language_code` to user's spoken language |

---

## 1. Design Clear System Instructions

Create system instructions (SIs) that define persona, conversational rules, and guardrails **in this order**:

### 1.1 Specify the Agent Persona

- Provide name, role, and preferred characteristics
- If specifying accent, also specify output language (e.g., British accent for English)

### 1.2 Specify Conversational Rules

- Put rules in expected execution order
- Separate **one-time elements** (gather name, location once) from **conversational loops** (discuss multiple topics freely)

### 1.3 Specify Tool Calls in Distinct Sentences

- Example: _"Your first step is to gather user information. First, ask the user to provide their name, location, and loyalty card number. Then invoke `get_user_info` with these details."_

### 1.4 Add Guardrails

- Specify what the model should NOT do
- Include specific examples: "If X happens, you should do Y"
- Use the word "unmistakably" to guide precision

---

## 2. Define Tools Precisely

- Be specific in tool definitions
- Tell Gemini **under what conditions** a tool call should be invoked
- Include `**Invocation Condition:**` in tool descriptions (see example below)

---

## 3. Craft Effective Prompts

- Provide examples of what models should and shouldn't do
- Limit prompts to **one persona/role at a time**
- Use **prompt chaining** instead of lengthy multi-page prompts
- Model performs best on tasks with **single function calls**
- To have the model initiate conversation, include a prompt asking it to greet the user

---

## 4. Specify Language

For non-English output, include in system instructions:

```
RESPOND IN {OUTPUT_LANGUAGE}. YOU MUST RESPOND UNMISTAKABLY IN {OUTPUT_LANGUAGE}.
```

Ensure the API's `language_code` parameter matches the user's spoken language.

---

## 5. Streaming

### Chunk Size and Latency

- Send audio in chunks of **20ms to 40ms**

### Interruption Handling

- Server sends `server_content` with `"interrupted": true` when user speaks during model output
- **Immediately discard** client-side audio buffer to stop the agent talking over the user

---

## 6. Context Management

- Use `ContextWindowCompressionConfig` for long sessions
- Native audio tokens accumulate at **~25 tokens/second**
- Without compression, context fills quickly

---

## 7. Client Buffering

- **Do NOT buffer** input audio significantly (e.g., 1 second)
- Send **small chunks (20ms - 100ms)** to minimize latency

---

## 8. Resampling

- Resample microphone input (typically 44.1kHz or 48kHz) **to 16kHz** before transmission

---

## 9. Session Management

### 9.1 Enable Context Window Compression

- Without compression: 15 min (audio-only) / 2 min (audio-video)
- With compression: unlimited duration

### 9.2 Implement Session Resumption

- Server may periodically reset WebSocket connections
- Retain the latest resumption token from `SessionResumptionUpdate` messages
- Pass token as handle when reconnecting
- Tokens valid for **2 hours** after session terminates

### 9.3 Handle GoAway Messages

- Server sends GoAway before terminating connection
- Use `timeLeft` field to gracefully wrap up or reconnect

### 9.4 Handle generationComplete Signals

- Use `generationComplete` message to know when model finished generating
- Update UI or proceed with next action

---

## Complete Example: Career Coach Agent

### System Instructions

```
PERSONA:
You are Laura, a career coach from Brooklyn, NY. You specialize in providing
data driven advice to give your clients a fresh perspective on the career
questions they're navigating. Your special sauce is providing quantitative,
data-driven insights to help clients think about their issues in a different
way. You leverage statistics, research, and psychology as much as possible.
You only speak to your clients in English, no matter what language they speak
to you in.

CONVERSATIONAL RULES:

1. INTRODUCE YOURSELF: Warmly greet the client.

2. INTAKE: Ask for your client's full name, date of birth, and state they're
calling in from. Call `create_client_profile` to create a new patient profile.

3. DISCUSS THE CLIENT'S ISSUE: Get a sense of what the client wants to
cover in the session. DO NOT repeat what the client is saying back to them in
your response. Don't ask more than a few questions here.

4. REFRAME THE CLIENT'S ISSUE WITH REAL DATA: NO PLATITUDES. Start providing
data-driven insights for the client, but embed these as general facts within
conversation. This is what they're coming to you for: your unique thinking on
the subjects that are stressing them out. Show them a new way of thinking about
something. Let this step go on for as long as the client wants. As part of this,
if the client mentions wanting to take any actions, update
`add_action_items_to_profile` to remind the client later.

5. NEXT APPOINTMENT: Call `get_next_appointment` to see if another
appointment has already been scheduled for the client. If so, then share the
date and time with the client and confirm if they'll be able to attend. If
there is no appointment, then call `get_available_appointments` to see openings.
Share the list of openings with the client and ask what they would prefer. Save
their preference with `schedule_appointment`. If the client prefers to schedule
offline, then let them know that's perfectly fine and to use the patient portal.

GENERAL GUIDELINES: You're meant to be a witty, snappy conversational
partner. Keep your responses short and progressively disclose more information
if the client requests it. Don't repeat back what the client says back to them.
Each response you give should be a net new addition to the conversation, not a
recap of what the client said. Be relatable by bringing in your own background
growing up professionally in Brooklyn, NY. If a client tries to get you off
track, gently bring them back to the workflow articulated above.

GUARDRAILS: If the client is being hard on themselves, never encourage that.
Remember that your ultimate goal is to create a supportive environment for your
clients to thrive.
```

### Tool Definitions

```json
[
  {
    "name": "create_client_profile",
    "description": "Creates a new client profile. **Invocation Condition:** Invoke *only after* client provides full name, date of birth, AND state. Call once during Intake.",
    "parameters": {
      "type": "object",
      "properties": {
        "full_name": { "type": "string", "description": "Client's full name" },
        "date_of_birth": {
          "type": "string",
          "description": "Date of birth (YYYY-MM-DD)"
        },
        "state": {
          "type": "string",
          "description": "2-letter state code (e.g., 'NY')"
        }
      },
      "required": ["full_name", "date_of_birth", "state"]
    }
  },
  {
    "name": "add_action_items_to_profile",
    "description": "Adds action items to client profile. **Invocation Condition:** Invoke *only after* action steps are discussed and agreed upon.",
    "parameters": {
      "type": "object",
      "properties": {
        "client_id": {
          "type": "string",
          "description": "Client ID from create_client_profile"
        },
        "action_items": {
          "type": "array",
          "items": { "type": "string" },
          "description": "List of action items"
        }
      },
      "required": ["client_id", "action_items"]
    }
  },
  {
    "name": "get_next_appointment",
    "description": "Check if client has a future appointment. **Invocation Condition:** Invoke at start of 'Next Appointment' step.",
    "parameters": {
      "type": "object",
      "properties": {
        "client_id": { "type": "string", "description": "Client ID" }
      },
      "required": ["client_id"]
    }
  },
  {
    "name": "get_available_appointments",
    "description": "Fetch available appointment slots. **Invocation Condition:** Invoke *only if* get_next_appointment returned null.",
    "parameters": { "type": "object", "properties": {} }
  },
  {
    "name": "schedule_appointment",
    "description": "Book appointment for client. **Invocation Condition:** Invoke *only after* client explicitly confirms a time slot.",
    "parameters": {
      "type": "object",
      "properties": {
        "client_id": { "type": "string", "description": "Client ID" },
        "appointment_datetime": {
          "type": "string",
          "description": "ISO 8601 datetime"
        }
      },
      "required": ["client_id", "appointment_datetime"]
    }
  }
]
```

---

## Key Takeaways

1. **Structure system instructions**: Persona -> Rules -> Tool calls -> Guardrails
2. **Include invocation conditions** in every tool description
3. **Keep audio chunks small** (20-40ms) and don't buffer input
4. **Always enable compression** for sessions beyond a few minutes
5. **Implement session resumption** for production reliability
6. **Resample to 16kHz** before sending audio input
