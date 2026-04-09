# Gemini Live API - Session Management Reference
**Source:** https://ai.google.dev/gemini-api/docs/live-api/session-management
**Last Updated:** 2026-03-26 UTC

---

## Overview

In the Live API, a **session** refers to a persistent connection where input and output are streamed continuously over the same connection. This unique session design enables low latency and supports unique features, but can also introduce challenges like session time limits and early termination.

This guide covers strategies for overcoming the session management challenges that can arise when using the Live API.

---

## Table of Contents

1. [Session Lifetime](#session-lifetime)
2. [Context Window Compression](#context-window-compression)
3. [Session Resumption](#session-resumption)
4. [GoAway Messages](#goaway-messages)
5. [Generation Complete Messages](#generation-complete-messages)
6. [Code Examples](#code-examples)

---

## Session Lifetime

### Time Limits

**Without compression:**
- **Audio-only sessions:** Limited to **15 minutes**
- **Audio-video sessions:** Limited to **2 minutes**

Exceeding these limits will terminate the session (and therefore, the connection).

### Connection Limits

- The lifetime of a connection is limited to approximately **10 minutes**
- When the connection terminates, the session terminates as well
- You can configure a single session to stay active over multiple connections using [session resumption](#session-resumption)

### Solutions

To extend sessions beyond these limits, use:
- **Context window compression** - extends sessions to unlimited duration
- **Session resumption** - maintains session state across connection resets

---

## Context Window Compression

### Purpose

Enable longer sessions and avoid abrupt connection termination by compressing the context window as conversation history accumulates.

### Configuration

Enable context window compression by setting the `contextWindowCompression` field in the session configuration.

### API Fields

- **Field:** `contextWindowCompression` (part of `BidiGenerateContentSetup`)
- **Type:** `ContextWindowCompressionConfig`
- **Sub-fields:**
  - `sliding_window` - Configures the sliding-window mechanism
  - `trigger_tokens` (int64) - Number of tokens that triggers compression

### Python Example

```python
from google.genai import types

config = types.LiveConnectConfig(
    response_modalities=["AUDIO"],
    context_window_compression=(
        # Configures compression with default parameters.
        types.ContextWindowCompressionConfig(
            sliding_window=types.SlidingWindow(),
        )
    ),
)
```

### JavaScript Example

```javascript
const config = {
  responseModalities: [Modality.AUDIO],
  contextWindowCompression: { slidingWindow: {} }
};
```

---

## Session Resumption

### Purpose

Prevent session termination when the server periodically resets the WebSocket connection by maintaining session state across multiple connections.

### How It Works

1. Configure `sessionResumption` in the setup configuration
2. Server sends `SessionResumptionUpdate` messages periodically
3. Extract the resumption token/handle from these messages
4. Pass the handle to the next connection to resume the session

### Token Validity

- Resumption tokens are valid for **2 hours** after the session termination

### API Fields

- **Field:** `sessionResumption` (part of `BidiGenerateContentSetup`)
- **Type:** `SessionResumptionConfig`
- **Key field:** `handle` (string) - The resumption token to reconnect with

### Python Implementation

```python
import asyncio
from google import genai
from google.genai import types

client = genai.Client()
model = "gemini-3.1-flash-live-preview"

async def main():
    print(f"Connecting to the service with handle {previous_session_handle}...")
    async with client.aio.live.connect(
        model=model,
        config=types.LiveConnectConfig(
            response_modalities=["AUDIO"],
            session_resumption=types.SessionResumptionConfig(
                # The handle of the session to resume is passed here,
                # or else None to start a new session.
                handle=previous_session_handle
            ),
        ),
    ) as session:
        while True:
            await session.send_client_content(
                turns=types.Content(
                    role="user", parts=[types.Part(text="Hello world!")]
                )
            )
            async for message in session.receive():
                # Periodically, the server will send update messages that may
                # contain a handle for the current state of the session.
                if message.session_resumption_update:
                    update = message.session_resumption_update
                    if update.resumable and update.new_handle:
                        # The handle should be retained and linked to the session.
                        return update.new_handle

                # For the purposes of this example, placeholder input is continually fed
                # to the model. In non-sample code, the model inputs would come from
                # the user.
                if message.server_content and message.server_content.turn_complete:
                    break

if __name__ == "__main__":
    asyncio.run(main())
```

### JavaScript Implementation

```javascript
import { GoogleGenAI, Modality } from '@google/genai';

const ai = new GoogleGenAI({});
const model = 'gemini-3.1-flash-live-preview';

async function live() {
  const responseQueue = [];

  async function waitMessage() {
    let done = false;
    let message = undefined;
    while (!done) {
      message = responseQueue.shift();
      if (message) {
        done = true;
      } else {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }
    return message;
  }

  async function handleTurn() {
    const turns = [];
    let done = false;
    while (!done) {
      const message = await waitMessage();
      turns.push(message);
      if (message.serverContent && message.serverContent.turnComplete) {
        done = true;
      }
    }
    return turns;
  }

  console.debug('Connecting to the service with handle %s...', previousSessionHandle)
  const session = await ai.live.connect({
    model: model,
    callbacks: {
      onopen: function () {
        console.debug('Opened');
      },
      onmessage: function (message) {
        responseQueue.push(message);
      },
      onerror: function (e) {
        console.debug('Error:', e.message);
      },
      onclose: function (e) {
        console.debug('Close:', e.reason);
      },
    },
    config: {
      responseModalities: [Modality.AUDIO],
      sessionResumption: { handle: previousSessionHandle }
      // The handle of the session to resume is passed here, or else null to start a new session.
    }
  });

  const inputTurns = 'Hello how are you?';
  session.sendClientContent({ turns: inputTurns });

  const turns = await handleTurn();
  for (const turn of turns) {
    if (turn.sessionResumptionUpdate) {
      if (turn.sessionResumptionUpdate.resumable && turn.sessionResumptionUpdate.newHandle) {
        let newHandle = turn.sessionResumptionUpdate.newHandle
        // ...Store newHandle and start new session with this handle here
      }
    }
  }

  session.close();
}

async function main() {
  await live().catch((e) => console.error('got error', e));
}

main();
```

---

## GoAway Messages

### Purpose

Signals that the current connection will soon be terminated, allowing you to take action before termination.

### Message Type

- **API Type:** `GoAway`
- **Key field:** `timeLeft` (Duration) - Remaining time before connection terminates
- **Termination reason:** The connection will be terminated as ABORTED

### Python Example

```python
async for response in session.receive():
    if response.go_away is not None:
        # The connection will soon be terminated
        print(response.go_away.time_left)
```

### JavaScript Example

```javascript
const turns = await handleTurn();

for (const turn of turns) {
  if (turn.goAway) {
    console.debug('Time left: %s\n', turn.goAway.timeLeft);
  }
}
```

### Best Practices

- Monitor for GoAway messages during long sessions
- Use the `timeLeft` value to implement graceful shutdown
- Prepare session state for resumption when GoAway is received

---

## Generation Complete Messages

### Purpose

Signals that the model has finished generating the response, allowing you to determine when a turn is complete.

### Message Type

- **API Field:** `generationComplete` (boolean)
- **Type:** `BidiGenerateContentServerContent`
- **Value:** `True` when generation is complete

### Python Example

```python
async for response in session.receive():
    if response.server_content.generation_complete is True:
        # The generation is complete
```

### JavaScript Example

```javascript
const turns = await handleTurn();

for (const turn of turns) {
  if (turn.serverContent && turn.serverContent.generationComplete) {
    // The generation is complete
  }
}
```

---

## Code Examples

All code examples are provided in both Python and JavaScript.

### Models

- **Current model:** `gemini-3.1-flash-live-preview`
- **Focus:** Audio-to-audio streaming

### Common Imports

**Python:**
```python
import asyncio
from google import genai
from google.genai import types
```

**JavaScript:**
```javascript
import { GoogleGenAI, Modality } from '@google/genai';
```

---

## Key Configuration Objects

### LiveConnectConfig

Main configuration object for establishing Live API connections:

```python
types.LiveConnectConfig(
    response_modalities=["AUDIO"],  # or ["AUDIO", "VIDEO"]
    context_window_compression=(...),
    session_resumption=(...)
)
```

### ContextWindowCompressionConfig

Configuration for context compression:

```python
types.ContextWindowCompressionConfig(
    sliding_window=types.SlidingWindow(),
    trigger_tokens=4096  # Optional: number of tokens to trigger compression
)
```

### SessionResumptionConfig

Configuration for session resumption:

```python
types.SessionResumptionConfig(
    handle=previous_session_handle  # Pass None for new session
)
```

---

## Session Management Summary Table

| Aspect | Limit/Behavior | Solution |
|--------|---|---|
| Audio-only session duration | 15 minutes | Context window compression |
| Audio-video session duration | 2 minutes | Context window compression |
| Connection duration | ~10 minutes | Session resumption |
| Resumption token validity | 2 hours | Store and use within 2 hours |
| Advance disconnection notice | GoAway message | Listen for GoAway events |
| Generation completion check | generationComplete flag | Monitor server_content |

---

## Next Steps

- **Capabilities:** Full [capabilities guide](https://ai.google.dev/gemini-api/docs/live)
- **Tool Use:** [Tool use guide](https://ai.google.dev/gemini-api/docs/live-tools)
- **Cookbook:** [Live API cookbook](https://colab.research.google.com/github/google-gemini/cookbook/blob/main/quickstarts/Get_started_LiveAPI.ipynb)
- **API Reference:** [Complete API reference](https://ai.google.dev/api/live)

---

## License

Except as otherwise noted, the content of this page is licensed under the [Creative Commons Attribution 4.0 License](https://creativecommons.org/licenses/by/4.0/), and code samples are licensed under the [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0).

---

**Note:** This reference document was extracted from the official Google Gemini API documentation on 2026-03-28.
