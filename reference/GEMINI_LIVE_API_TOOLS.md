# Tool Use with Gemini Live API

**Source:** https://ai.google.dev/gemini-api/docs/live-api/tools
**Last Updated:** 2026-03-26 UTC

---

## Overview

Tool use allows the Live API to perform actions in the real world and pull in external context while maintaining a real-time connection. You can define tools such as **Function calling** and **Google Search** with the Live API.

## Supported Tools by Model

| Tool                 | Gemini 3.1 Flash Live Preview | Gemini 2.5 Flash Live Preview |
| -------------------- | ----------------------------- | ----------------------------- |
| **Search**           | Supported                     | Supported                     |
| **Function calling** | Synchronous only              | Synchronous and asynchronous  |
| **Google Maps**      | Not supported                 | Not supported                 |
| **Code execution**   | Not supported                 | Not supported                 |
| **URL context**      | Not supported                 | Not supported                 |

---

## Function Calling

Define function declarations as part of session configuration. After receiving tool calls, respond with `FunctionResponse` objects using `session.send_tool_response`. The model can generate multiple function calls and chain their outputs from a single prompt.

### Python Example

```python
import asyncio
import wave
from google import genai
from google.genai import types

client = genai.Client()
model = "gemini-3.1-flash-live-preview"

# Function definitions
turn_on_the_lights = {"name": "turn_on_the_lights"}
turn_off_the_lights = {"name": "turn_off_the_lights"}

tools = [{"function_declarations": [turn_on_the_lights, turn_off_the_lights]}]
config = {"response_modalities": ["AUDIO"], "tools": tools}

async def main():
    async with client.aio.live.connect(model=model, config=config) as session:
        prompt = "Turn on the lights please"
        await session.send_client_content(turns={"parts": [{"text": prompt}]})

        wf = wave.open("audio.wav", "wb")
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)  # Output is 24kHz

        async for response in session.receive():
            if response.data is not None:
                wf.writeframes(response.data)
            elif response.tool_call:
                print("The tool was called")
                function_responses = []
                for fc in response.tool_call.function_calls:
                    function_response = types.FunctionResponse(
                        id=fc.id,
                        name=fc.name,
                        response={"result": "ok"}
                    )
                    function_responses.append(function_response)

                await session.send_tool_response(function_responses=function_responses)

        wf.close()

if __name__ == "__main__":
    asyncio.run(main())
```

### JavaScript Example

```javascript
import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "node:fs";
import pkg from "wavefile";
const { WaveFile } = pkg;

const ai = new GoogleGenAI({});
const model = "gemini-3.1-flash-live-preview";

const turn_on_the_lights = { name: "turn_on_the_lights" };
const turn_off_the_lights = { name: "turn_off_the_lights" };

const tools = [
  { functionDeclarations: [turn_on_the_lights, turn_off_the_lights] },
];
const config = {
  responseModalities: [Modality.AUDIO],
  tools: tools,
};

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
      } else if (message.toolCall) {
        done = true;
      }
    }
    return turns;
  }

  const session = await ai.live.connect({
    model: model,
    callbacks: {
      onopen: function () {
        console.debug("Opened");
      },
      onmessage: function (message) {
        responseQueue.push(message);
      },
      onerror: function (e) {
        console.debug("Error:", e.message);
      },
      onclose: function (e) {
        console.debug("Close:", e.reason);
      },
    },
    config: config,
  });

  const inputTurns = "Turn on the lights please";
  session.sendClientContent({ turns: inputTurns });

  let turns = await handleTurn();

  for (const turn of turns) {
    if (turn.toolCall) {
      const functionResponses = [];
      for (const fc of turn.toolCall.functionCalls) {
        functionResponses.push({
          id: fc.id,
          name: fc.name,
          response: { result: "ok" },
        });
      }
      session.sendToolResponse({ functionResponses: functionResponses });
    }
  }

  // Get response after tool call
  turns = await handleTurn();

  const combinedAudio = turns.reduce((acc, turn) => {
    if (turn.data) {
      const buffer = Buffer.from(turn.data, "base64");
      const intArray = new Int16Array(
        buffer.buffer,
        buffer.byteOffset,
        buffer.byteLength / Int16Array.BYTES_PER_ELEMENT,
      );
      return acc.concat(Array.from(intArray));
    }
    return acc;
  }, []);

  const audioBuffer = new Int16Array(combinedAudio);
  const wf = new WaveFile();
  wf.fromScratch(1, 24000, "16", audioBuffer);
  fs.writeFileSync("audio.wav", wf.toBuffer());

  session.close();
}

live().catch((e) => console.error("got error", e));
```

---

## Asynchronous Function Calling

Available on **Gemini 2.5 Flash Live Preview** only. Allows continued interaction while functions execute in the background.

### Non-Blocking Function Definition

**Python:**

```python
turn_on_the_lights = {"name": "turn_on_the_lights", "behavior": "NON_BLOCKING"}
turn_off_the_lights = {"name": "turn_off_the_lights"}  # default: blocks interaction
```

**JavaScript:**

```javascript
import { GoogleGenAI, Modality, Behavior } from "@google/genai";

const turn_on_the_lights = {
  name: "turn_on_the_lights",
  behavior: Behavior.NON_BLOCKING,
};
const turn_off_the_lights = { name: "turn_off_the_lights" }; // default: blocks
```

### Scheduling Parameter

Controls how the model behaves when receiving a `FunctionResponse`:

| Value       | Behavior                                                           |
| ----------- | ------------------------------------------------------------------ |
| `INTERRUPT` | Interrupt current operations, immediately tell user about response |
| `WHEN_IDLE` | Wait until finished with current task before processing            |
| `SILENT`    | Do nothing immediately; use knowledge later in discussion          |

**Python:**

```python
function_response = types.FunctionResponse(
    id=fc.id,
    name=fc.name,
    response={"result": "ok", "scheduling": "INTERRUPT"}
)
```

**JavaScript:**

```javascript
import { FunctionResponseScheduling } from "@google/genai";

const functionResponse = {
  id: fc.id,
  name: fc.name,
  response: { result: "ok", scheduling: FunctionResponseScheduling.INTERRUPT },
};
```

---

## Grounding with Google Search

Enable Google Search to increase accuracy and prevent hallucinations.

### Python

```python
tools = [{'google_search': {}}]
config = {"response_modalities": ["AUDIO"], "tools": tools}

async def main():
    async with client.aio.live.connect(model=model, config=config) as session:
        prompt = "When did the last Brazil vs. Argentina soccer match happen?"
        await session.send_client_content(turns={"parts": [{"text": prompt}]})

        async for chunk in session.receive():
            if chunk.server_content:
                if chunk.data is not None:
                    wf.writeframes(chunk.data)
                model_turn = chunk.server_content.model_turn
                if model_turn:
                    for part in model_turn.parts:
                        if part.executable_code is not None:
                            print(part.executable_code.code)
                        if part.code_execution_result is not None:
                            print(part.code_execution_result.output)
```

### JavaScript

```javascript
const tools = [{ googleSearch: {} }];
const config = { responseModalities: [Modality.AUDIO], tools: tools };
```

---

## Combining Multiple Tools

You can combine function calling and Google Search in a single session.

### Python

```python
tools = [
    {"google_search": {}},
    {"function_declarations": [turn_on_the_lights, turn_off_the_lights]},
]
config = {"response_modalities": ["AUDIO"], "tools": tools}
```

### JavaScript

```javascript
const tools = [
  { googleSearch: {} },
  { functionDeclarations: [turn_on_the_lights, turn_off_the_lights] },
];
const config = { responseModalities: [Modality.AUDIO], tools: tools };
```

---

## Key Technical Details

### Response Types

- **`BidiGenerateContentToolCall`** — Generated when function calls are made; contains function call details for chaining
- **`FunctionResponse`** — Required response format with `id`, `name`, and `response` fields

### Audio Output Configuration

| Property    | Value    |
| ----------- | -------- |
| Sample Rate | 24kHz    |
| Bit Depth   | 16-bit   |
| Channels    | Mono (1) |
| Format      | PCM WAV  |

### Session Configuration Structure

```python
config = {
    "response_modalities": ["AUDIO"],
    "tools": [
        {"function_declarations": [...]},
        {"google_search": {}},
    ]
}
```

---

## Resources

- [Function Calling Tutorial](https://ai.google.dev/gemini-api/docs/function-calling)
- [Grounding with Google Search](https://ai.google.dev/gemini-api/docs/grounding)
- [Tool Use Cookbook (Colab)](https://colab.research.google.com/github/google-gemini/cookbook/blob/main/quickstarts/Get_started_LiveAPI_tools.ipynb)
