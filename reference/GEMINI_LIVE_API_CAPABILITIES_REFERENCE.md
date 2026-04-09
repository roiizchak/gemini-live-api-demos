# Gemini Live API overview | Generative AI on Vertex AI

**URL:** https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api

[Skip to main content](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#main-content)

[![Google Cloud Documentation](https://www.gstatic.com/devrel-devsite/prod/v4d48f48533ab79e337c1ef540cdee78fc2ebfef5357fb91b7a6b4a7aa8d0c6c8/clouddocs/images/lockup.svg)](https://docs.cloud.google.com/)

`/`

[Console](https://console.cloud.google.com/)Language

- [English](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api)
- [Deutsch](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=de)
- [Español](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=es)
- [Español – América Latina](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=es-419)
- [Français](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=fr)
- [Indonesia](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=id)
- [Italiano](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=it)
- [Português](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=pt)
- [Português – Brasil](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=pt-br)
- [עברית](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=he)
- [中文 – 简体](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=zh-cn)
- [中文 – 繁體](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=zh-tw)
- [日本語](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=ja)
- [한국어](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api?hl=ko)

[Sign in](https://docs.cloud.google.com/_d/signin?continue=https%3A%2F%2Fdocs.cloud.google.com%2Fvertex-ai%2Fgenerative-ai%2Fdocs%2Flive-api&prompt=select_account)

[![](https://docs.cloud.google.com/_static/clouddocs/images/icons/products/vertex-ai-color.svg)](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/overview)

- [Vertex AI](https://docs.cloud.google.com/vertex-ai/docs)
- [Generative AI on Vertex AI](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/overview)

[Start free](https://console.cloud.google.com/freetrial)

- On this page
- [Example use cases](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#use-cases)
- [Key features](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#key-features)
- [Technical specifications](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#technical-specifications)
- [Supported models](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#supported-models)
- [Get started](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#get-started)
  - [Partner integrations](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#partner-integrations)

- [Home](https://docs.cloud.google.com/)
- [Documentation](https://docs.cloud.google.com/docs)
- [AI and ML](https://docs.cloud.google.com/docs/ai-ml)
- [Vertex AI](https://docs.cloud.google.com/vertex-ai/docs)
- [Generative AI on Vertex AI](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/overview)
- [Guides](https://docs.cloud.google.com/vertex-ai/generative-ai/docs)

Was this helpful?



 Send feedback



# Gemini Live API overview    Stay organized with collections      Save and categorize content based on your preferences.

- On this page
- [Example use cases](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#use-cases)
- [Key features](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#key-features)
- [Technical specifications](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#technical-specifications)
- [Supported models](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#supported-models)
- [Get started](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#get-started)
  - [Partner integrations](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api#partner-integrations)

![](https://docs.cloud.google.com/static/vertex-ai/generative-ai/docs/live-api/liveapi.png)

Gemini Live API enables low-latency, real-time voice and video
interactions with Gemini. It processes continuous streams of audio,
video, or text to deliver immediate, human-like spoken responses. This creates a
natural conversational experience for your users.

[Try Gemini Live API in Vertex AI Studio](https://console.cloud.google.com/vertex-ai/studio/multimodal-live)

## Example use cases

Gemini Live API can be used to build real-time voice and video agents for a
variety of industries, including:

- **E-commerce and retail:** Shopping assistants that offer personalized
recommendations and support agents that resolve customer issues.
- **Gaming:** Interactive non-player characters (NPCs), in-game help
assistants, and real-time translation of in-game content.
- **Next-gen interfaces:** Voice- and video-enabled experiences in robotics,
smart glasses, and vehicles.
- **Healthcare:** Health companions for patient support and education.
- **Financial services:** AI advisors for wealth management and investment
guidance.
- **Education:** AI mentors and learner companions that provide personalized
instruction and feedback.

## Key features

Gemini Live API offers a comprehensive set of features for building
robust voice and video agents:

- [**High audio quality**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-gemini-capabilities#native-audio):
Gemini Live API provides natural, realistic-sounding speech across multiple languages.
- [**Multilingual support**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-language-voice#languages_supported):
Converse in 24 supported languages.
- [**Barge-in**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-language-voice#voice-activity-detection):
Users can interrupt the model at any time for responsive interactions.
- [**Affective dialog**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-gemini-capabilities#use-affective-dialog):
Adapts response style and tone to match the user's input expression.
- [**Tool use**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-gemini-capabilities#configure_tool_use):
Integrates tools like function calling and Google Search for dynamic
interactions.
- [**Audio transcriptions**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/start-manage-session#enable_audio_transcription_for_the_session):
Provides text transcripts of both user input and model output.
- [**Proactive audio**](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/configure-gemini-capabilities#use-proactive-audio): (Preview)
Lets you control when the model responds and in what contexts.

## Technical specifications

The following table outlines the technical specifications for the
Gemini Live API:

| Category | Details |
| --- | --- |
| Input modalities | Audio (raw 16-bit PCM audio, 16kHz, little-endian), images/video (JPEG 1FPS), text |
| Output modalities | Audio (raw 16-bit PCM audio, 24kHz, little-endian), text |
| Protocol | Stateful WebSocket connection (WSS) |

## Supported models

The following models support Gemini Live API. Select the appropriate model
based on your interaction requirements.

| Model ID | Availability | Use case | Key features |
| --- | --- | --- | --- |
| [`gemini-live-2.5-flash-native-audio`](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/2-5-flash-live-api) | Generally available | **Recommended**. Low-latency voice agents. Supports seamless<br> multilingual switching and emotional tone. | - Native audio<br>- Audio transcriptions<br>- Voice activity detection<br>- Affective dialog<br>- Proactive audio<br>- Tool use |
| [`gemini-live-2.5-flash-preview-native-audio-09-2025`](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/2-5-flash-live-api) | Public preview | Cost-efficiency in real-time voice agents. | - Native audio<br>- Audio transcriptions<br>- Voice activity detection<br>- Affective dialog<br>- Proactive audio<br>- Tool use |

## Get started

Select the guide that matches your development environment:


Recommended for ease of use




### [Gen AI SDK tutorial](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-sdk)


Connect to the Gemini Live API using the Gen AI SDK to build a real-time multimodal application with a Python backend.




Raw protocol control




### [WebSocket tutorial](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-websocket)


Connect to the Gemini Live API using WebSockets to build a real-time multimodal application with a JavaScript frontend and a Python backend.




Agent development kit




### [ADK tutorial](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api/get-started-adk)


Create an agent and use the Agent Development Kit (ADK) Streaming to enable voice and video communication.



### Partner integrations

If you want to integrate with some of our partners, these platforms have already
integrated Gemini Live API over the WebRTC protocol to streamline the
development of real-time audio and video applications.

- [Daily](https://www.daily.co/products/gemini/multimodal-live-api/)
- [LiveKit](https://docs.livekit.io/agents/integrations/google/#multimodal-live-api)
- [Twilio](https://www.twilio.com/docs)
- [Voximplant](https://voximplant.com/products/gemini-client)

Was this helpful?



 Send feedback



Except as otherwise noted, the content of this page is licensed under the [Creative Commons Attribution 4.0 License](https://creativecommons.org/licenses/by/4.0/), and code samples are licensed under the [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0). For details, see the [Google Developers Site Policies](https://developers.google.com/site-policies). Java is a registered trademark of Oracle and/or its affiliates.

Last updated 2026-03-26 UTC.


Need to tell us more?






\[\[\["Easy to understand","easyToUnderstand","thumb-up"\],\["Solved my problem","solvedMyProblem","thumb-up"\],\["Other","otherUp","thumb-up"\]\],\[\["Hard to understand","hardToUnderstand","thumb-down"\],\["Incorrect information or sample code","incorrectInformationOrSampleCode","thumb-down"\],\["Missing the information/samples I need","missingTheInformationSamplesINeed","thumb-down"\],\["Other","otherDown","thumb-down"\]\],\["Last updated 2026-03-26 UTC."\],\[\],\[\]\]

---


# Audio understanding | Gemini API | Google AI for Developers

**URL:** https://ai.google.dev/gemini-api/docs/audio

[Skip to main content](https://ai.google.dev/gemini-api/docs/audio#main-content)

[![Gemini API](https://ai.google.dev/_static/googledevai/images/gemini-api-logo.svg)](https://ai.google.dev/)

`/`

Language

- [English](https://ai.google.dev/gemini-api/docs/audio)
- [Deutsch](https://ai.google.dev/gemini-api/docs/audio?hl=de)
- [Español – América Latina](https://ai.google.dev/gemini-api/docs/audio?hl=es-419)
- [Français](https://ai.google.dev/gemini-api/docs/audio?hl=fr)
- [Indonesia](https://ai.google.dev/gemini-api/docs/audio?hl=id)
- [Italiano](https://ai.google.dev/gemini-api/docs/audio?hl=it)
- [Polski](https://ai.google.dev/gemini-api/docs/audio?hl=pl)
- [Português – Brasil](https://ai.google.dev/gemini-api/docs/audio?hl=pt-br)
- [Shqip](https://ai.google.dev/gemini-api/docs/audio?hl=sq)
- [Tiếng Việt](https://ai.google.dev/gemini-api/docs/audio?hl=vi)
- [Türkçe](https://ai.google.dev/gemini-api/docs/audio?hl=tr)
- [Русский](https://ai.google.dev/gemini-api/docs/audio?hl=ru)
- [עברית](https://ai.google.dev/gemini-api/docs/audio?hl=he)
- [العربيّة](https://ai.google.dev/gemini-api/docs/audio?hl=ar)
- [فارسی](https://ai.google.dev/gemini-api/docs/audio?hl=fa)
- [हिंदी](https://ai.google.dev/gemini-api/docs/audio?hl=hi)
- [বাংলা](https://ai.google.dev/gemini-api/docs/audio?hl=bn)
- [ภาษาไทย](https://ai.google.dev/gemini-api/docs/audio?hl=th)
- [中文 – 简体](https://ai.google.dev/gemini-api/docs/audio?hl=zh-cn)
- [中文 – 繁體](https://ai.google.dev/gemini-api/docs/audio?hl=zh-tw)
- [日本語](https://ai.google.dev/gemini-api/docs/audio?hl=ja)
- [한국어](https://ai.google.dev/gemini-api/docs/audio?hl=ko)

[Get API key](https://aistudio.google.com/apikey) [Cookbook](https://github.com/google-gemini/cookbook) [Community](https://discuss.ai.google.dev/c/gemini-api/)

[Sign in](https://ai.google.dev/_d/signin?continue=https%3A%2F%2Fai.google.dev%2Fgemini-api%2Fdocs%2Faudio&prompt=select_account)

- On this page
- [Overview](https://ai.google.dev/gemini-api/docs/audio#overview)
- [Transcribe speech to text](https://ai.google.dev/gemini-api/docs/audio#speech-to-text)
- [Input audio](https://ai.google.dev/gemini-api/docs/audio#input-audio)
  - [Upload an audio file](https://ai.google.dev/gemini-api/docs/audio#upload-audio)
  - [Pass audio data inline](https://ai.google.dev/gemini-api/docs/audio#inline-audio)
- [Get a transcript](https://ai.google.dev/gemini-api/docs/audio#transcript)
- [Refer to timestamps](https://ai.google.dev/gemini-api/docs/audio#timestamps)
- [Count tokens](https://ai.google.dev/gemini-api/docs/audio#count-tokens)
- [Supported audio formats](https://ai.google.dev/gemini-api/docs/audio#supported-formats)
- [Technical details about audio](https://ai.google.dev/gemini-api/docs/audio#technical-details)
- [What's next](https://ai.google.dev/gemini-api/docs/audio#whats-next)

Try the new [Gemini 3.1 Flash Live](https://ai.google.dev/gemini-api/docs/live-api) audio-to-audio model in [AI Studio](https://aistudio.google.com/live?model=gemini-3.1-flash-live-preview).


- [Home](https://ai.google.dev/)
- [Gemini API](https://ai.google.dev/gemini-api)
- [Docs](https://ai.google.dev/gemini-api/docs)

Was this helpful?



 Send feedback



# Audio understanding

- On this page
- [Overview](https://ai.google.dev/gemini-api/docs/audio#overview)
- [Transcribe speech to text](https://ai.google.dev/gemini-api/docs/audio#speech-to-text)
- [Input audio](https://ai.google.dev/gemini-api/docs/audio#input-audio)
  - [Upload an audio file](https://ai.google.dev/gemini-api/docs/audio#upload-audio)
  - [Pass audio data inline](https://ai.google.dev/gemini-api/docs/audio#inline-audio)
- [Get a transcript](https://ai.google.dev/gemini-api/docs/audio#transcript)
- [Refer to timestamps](https://ai.google.dev/gemini-api/docs/audio#timestamps)
- [Count tokens](https://ai.google.dev/gemini-api/docs/audio#count-tokens)
- [Supported audio formats](https://ai.google.dev/gemini-api/docs/audio#supported-formats)
- [Technical details about audio](https://ai.google.dev/gemini-api/docs/audio#technical-details)
- [What's next](https://ai.google.dev/gemini-api/docs/audio#whats-next)

Gemini can analyze audio input and generate text responses.

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)[REST](https://ai.google.dev/gemini-api/docs/audio#rest)More

```
from google import genai

client = genai.Client()

myfile = client.files.upload(file="path/to/sample.mp3")

response = client.models.generate_content(
    model="gemini-3-flash-preview", contents=["Describe this audio clip", myfile]
)

print(response.text)
```

```
import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const myfile = await ai.files.upload({
    file: "path/to/sample.mp3",
    config: { mimeType: "audio/mp3" },
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: createUserContent([\
      createPartFromUri(myfile.uri, myfile.mimeType),\
      "Describe this audio clip",\
    ]),
  });
  console.log(response.text);
}

await main();
```

```
package main

import (
    "context"
    "fmt"
    "os"
    "google.golang.org/genai"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    localAudioPath := "/path/to/sample.mp3"
    uploadedFile, _ := client.Files.UploadFromPath(
        ctx,
        localAudioPath,
        nil,
    )

    parts := []*genai.Part{
        genai.NewPartFromText("Describe this audio clip"),
        genai.NewPartFromURI(uploadedFile.URI, uploadedFile.MIMEType),
    }
    contents := []*genai.Content{
        genai.NewContentFromParts(parts, genai.RoleUser),
    }

    result, _ := client.Models.GenerateContent(
        ctx,
        "gemini-3-flash-preview",
        contents,
        nil,
    )

    fmt.Println(result.Text())
}
```

```
AUDIO_PATH="path/to/sample.mp3"
MIME_TYPE=$(file -b --mime-type "${AUDIO_PATH}")
NUM_BYTES=$(wc -c < "${AUDIO_PATH}")
DISPLAY_NAME=AUDIO

tmp_header_file=upload-header.tmp

# Initial resumable request defining metadata.
# The upload url is in the response headers dump them to a file.
curl "https://generativelanguage.googleapis.com/upload/v1beta/files" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -D upload-header.tmp \
  -H "X-Goog-Upload-Protocol: resumable" \
  -H "X-Goog-Upload-Command: start" \
  -H "X-Goog-Upload-Header-Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Header-Content-Type: ${MIME_TYPE}" \
  -H "Content-Type: application/json" \
  -d "{'file': {'display_name': '${DISPLAY_NAME}'}}" 2> /dev/null

upload_url=$(grep -i "x-goog-upload-url: " "${tmp_header_file}" | cut -d" " -f2 | tr -d "\r")
rm "${tmp_header_file}"

# Upload the actual bytes.
curl "${upload_url}" \
  -H "Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Offset: 0" \
  -H "X-Goog-Upload-Command: upload, finalize" \
  --data-binary "@${AUDIO_PATH}" 2> /dev/null > file_info.json

file_uri=$(jq ".file.uri" file_info.json)
echo file_uri=$file_uri

# Now generate content using that file
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{\
        "parts":[\
          {"text": "Describe this audio clip"},\
          {"file_data":{"mime_type": "${MIME_TYPE}", "file_uri": '$file_uri'}}]\
        }]
      }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

## Overview

Gemini can analyze and understand audio input and generate text responses to it,
enabling use cases like the following:

- Describe, summarize, or answer questions about audio content.
- Provide a transcription and translation of the audio (speech to text).
- Detect emotion in speech and music.
- Analyze specific segments of the audio, and provide timestamps.

As of now the Gemini API doesn't support real-time transcription use cases.
For real-time voice and video interactions refer to the [Live API](https://ai.google.dev/gemini-api/docs/live).
For dedicated speech to text models with support for real-time transcription,
use the [Google Cloud Speech-to-Text API](https://cloud.google.com/speech-to-text).

## Transcribe speech to text

This example application shows how to prompt the Gemini API to transcribe,
translate, and summarize speech, including timestamps and emotion detection
using [structured outputs](https://ai.google.dev/gemini-api/docs/structured-output).

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[REST](https://ai.google.dev/gemini-api/docs/audio#rest)More

```
from google import genai
from google.genai import types

client = genai.Client()

YOUTUBE_URL = "https://www.youtube.com/watch?v=ku-N-eS1lgM"

def main():
  prompt = """
    Process the audio file and generate a detailed transcription.

    Requirements:
    1. Provide accurate timestamps for each segment (Format: MM:SS).
    2. Detect the primary language of each segment.
    3. If the segment is in a language different than English, also provide the English translation.
    4. Identify the primary emotion of the speaker in this segment. You MUST choose exactly one of the following: Happy, Sad, Angry, Neutral.
    5. Provide a brief summary of the entire audio at the beginning.
  """

  response = client.models.generate_content(
    model="gemini-3-flash-preview",
    contents=[\
      types.Content(\
        parts=[\
          types.Part(\
            file_data=types.FileData(\
              file_uri=YOUTUBE_URL\
            )\
          ),\
          types.Part(\
            text=prompt\
          )\
        ]\
      )\
    ],
    config=types.GenerateContentConfig(
      response_mime_type="application/json",
      response_schema=types.Schema(
        type=types.Type.OBJECT,
        properties={
          "summary": types.Schema(
            type=types.Type.STRING,
            description="A concise summary of the audio content.",
          ),
          "segments": types.Schema(
            type=types.Type.ARRAY,
            description="List of transcribed segments with timestamp.",
            items=types.Schema(
              type=types.Type.OBJECT,
              properties={
                "timestamp": types.Schema(type=types.Type.STRING),
                "content": types.Schema(type=types.Type.STRING),
                "language": types.Schema(type=types.Type.STRING),
                "language_code": types.Schema(type=types.Type.STRING),
                "translation": types.Schema(type=types.Type.STRING),
                "emotion": types.Schema(
                  type=types.Type.STRING,
                  enum=["happy", "sad", "angry", "neutral"]
                ),
              },
              required=["timestamp", "content", "language", "language_code", "emotion"],
            ),
          ),
        },
        required=["summary", "segments"],
      ),
    ),
  )

  print(response.text)

if __name__ == "__main__":
  main()
```

```
import {
  GoogleGenAI,
  Type
} from "@google/genai";

const ai = new GoogleGenAI({});

const YOUTUBE_URL = "https://www.youtube.com/watch?v=ku-N-eS1lgM";

async function main() {
  const prompt = `
      Process the audio file and generate a detailed transcription.

      Requirements:
      1. Provide accurate timestamps for each segment (Format: MM:SS).
      2. Detect the primary language of each segment.
      3. If the segment is in a language different than English, also provide the English translation.
      4. Identify the primary emotion of the speaker in this segment. You MUST choose exactly one of the following: Happy, Sad, Angry, Neutral.
      5. Provide a brief summary of the entire audio at the beginning.
    `;

  const Emotion = {
    Happy: 'happy',
    Sad: 'sad',
    Angry: 'angry',
    Neutral: 'neutral'
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [\
        {\
          fileData: {\
            fileUri: YOUTUBE_URL,\
          },\
        },\
        {\
          text: prompt,\
        },\
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "A concise summary of the audio content.",
          },
          segments: {
            type: Type.ARRAY,
            description: "List of transcribed segments with timestamp.",
            items: {
              type: Type.OBJECT,
              properties: {
                timestamp: { type: Type.STRING },
                content: { type: Type.STRING },
                language: { type: Type.STRING },
                language_code: { type: Type.STRING },
                translation: { type: Type.STRING },
                emotion: {
                  type: Type.STRING,
                  enum: Object.values(Emotion)
                },
              },
              required: ["timestamp", "content", "language", "language_code", "emotion"],
            },
          },
        },
        required: ["summary", "segments"],
      },
    },
  });
  const json = JSON.parse(response.text);
  console.log(json);
}

await main();
```

```
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [\
        {\
          "parts": [\
            {\
              "file_data": {\
                "file_uri": "https://www.youtube.com/watch?v=ku-N-eS1lgM",\
                "mime_type": "video/mp4"\
              }\
            },\
            {\
              "text": "Process the audio file and generate a detailed transcription.\n\nRequirements:\n1. Provide accurate timestamps for each segment (Format: MM:SS).\n2. Detect the primary language of each segment.\n3. If the segment is in a language different than English, also provide the English translation.\n4. Identify the primary emotion of the speaker in this segment. You MUST choose exactly one of the following: Happy, Sad, Angry, Neutral.\n5. Provide a brief summary of the entire audio at the beginning."\
            }\
          ]\
        }\
      ],
      "generation_config": {
        "response_mime_type": "application/json",
        "response_schema": {
          "type": "OBJECT",
          "properties": {
            "summary": {
              "type": "STRING",
              "description": "A concise summary of the audio content."
            },
            "segments": {
              "type": "ARRAY",
              "description": "List of transcribed segments with timestamp.",
              "items": {
                "type": "OBJECT",
                "properties": {
                  "timestamp": { "type": "STRING" },
                  "content": { "type": "STRING" },
                  "language": { "type": "STRING" },
                  "language_code": { "type": "STRING" },
                  "translation": { "type": "STRING" },
                  "emotion": {
                    "type": "STRING",
                    "enum": ["happy", "sad", "angry", "neutral"]
                  }
                },
                "required": ["timestamp", "content", "language", "language_code", "emotion"]
              }
            }
          },
          "required": ["summary", "segments"]
        }
      }
    }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

You can prompt [AI Studio Build](https://aistudio.google.com/apps?e=0) to create
an app just like
[this example transcription app](https://aistudio.google.com/apps/bundled/echoscript)
, with the click of a button.

![A multilingual audio transcription Gemini app](https://ai.google.dev/static/gemini-api/docs/images/audio_understanding_demo.gif)

## Input audio

You can provide audio data to Gemini in the following ways:

- [Upload an audio file](https://ai.google.dev/gemini-api/docs/audio#upload-audio) before making a request to
`generateContent`.
- [Pass inline audio data](https://ai.google.dev/gemini-api/docs/audio#inline-audio) with the request to
`generateContent`.

To learn about other file input methods, see the
[File input methods](https://ai.google.dev/gemini-api/docs/file-input-methods) guide.

### Upload an audio file

You can use the [Files API](https://ai.google.dev/gemini-api/docs/files) to upload an audio file.
Always use the Files API when the total request size (including the files, text
prompt, system instructions, etc.) is larger than 20 MB.

The following code uploads an audio file and then uses the file in a call to
`generateContent`.

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)[REST](https://ai.google.dev/gemini-api/docs/audio#rest)More

```
from google import genai

client = genai.Client()

myfile = client.files.upload(file="path/to/sample.mp3")

response = client.models.generate_content(
    model="gemini-3-flash-preview", contents=["Describe this audio clip", myfile]
)

print(response.text)
```

```
import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const myfile = await ai.files.upload({
    file: "path/to/sample.mp3",
    config: { mimeType: "audio/mp3" },
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: createUserContent([\
      createPartFromUri(myfile.uri, myfile.mimeType),\
      "Describe this audio clip",\
    ]),
  });
  console.log(response.text);
}

await main();
```

```
package main

import (
  "context"
  "fmt"
  "os"
  "google.golang.org/genai"
)

func main() {
  ctx := context.Background()
  client, err := genai.NewClient(ctx, nil)
  if err != nil {
      log.Fatal(err)
  }

  localAudioPath := "/path/to/sample.mp3"
  uploadedFile, _ := client.Files.UploadFromPath(
      ctx,
      localAudioPath,
      nil,
  )

  parts := []*genai.Part{
      genai.NewPartFromText("Describe this audio clip"),
      genai.NewPartFromURI(uploadedFile.URI, uploadedFile.MIMEType),
  }
  contents := []*genai.Content{
      genai.NewContentFromParts(parts, genai.RoleUser),
  }

  result, _ := client.Models.GenerateContent(
      ctx,
      "gemini-3-flash-preview",
      contents,
      nil,
  )

  fmt.Println(result.Text())
}
```

```
AUDIO_PATH="path/to/sample.mp3"
MIME_TYPE=$(file -b --mime-type "${AUDIO_PATH}")
NUM_BYTES=$(wc -c < "${AUDIO_PATH}")
DISPLAY_NAME=AUDIO

tmp_header_file=upload-header.tmp

# Initial resumable request defining metadata.
# The upload url is in the response headers dump them to a file.
curl "https://generativelanguage.googleapis.com/upload/v1beta/files" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -D upload-header.tmp \
  -H "X-Goog-Upload-Protocol: resumable" \
  -H "X-Goog-Upload-Command: start" \
  -H "X-Goog-Upload-Header-Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Header-Content-Type: ${MIME_TYPE}" \
  -H "Content-Type: application/json" \
  -d "{'file': {'display_name': '${DISPLAY_NAME}'}}" 2> /dev/null

upload_url=$(grep -i "x-goog-upload-url: " "${tmp_header_file}" | cut -d" " -f2 | tr -d "\r")
rm "${tmp_header_file}"

# Upload the actual bytes.
curl "${upload_url}" \
  -H "Content-Length: ${NUM_BYTES}" \
  -H "X-Goog-Upload-Offset: 0" \
  -H "X-Goog-Upload-Command: upload, finalize" \
  --data-binary "@${AUDIO_PATH}" 2> /dev/null > file_info.json

file_uri=$(jq ".file.uri" file_info.json)
echo file_uri=$file_uri

# Now generate content using that file
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent" \
    -H "x-goog-api-key: $GEMINI_API_KEY" \
    -H 'Content-Type: application/json' \
    -X POST \
    -d '{
      "contents": [{\
        "parts":[\
          {"text": "Describe this audio clip"},\
          {"file_data":{"mime_type": "${MIME_TYPE}", "file_uri": '$file_uri'}}]\
        }]
      }' 2> /dev/null > response.json

cat response.json
echo

jq ".candidates[].content.parts[].text" response.json
```

To learn more about working with media files, see
[Files API](https://ai.google.dev/gemini-api/docs/files).

### Pass audio data inline

Instead of uploading an audio file, you can pass inline audio data in the
request to `generateContent`:

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)More

```
from google import genai
from google.genai import types

with open('path/to/small-sample.mp3', 'rb') as f:
    audio_bytes = f.read()

client = genai.Client()
response = client.models.generate_content(
  model='gemini-3-flash-preview',
  contents=[\
    'Describe this audio clip',\
    types.Part.from_bytes(\
      data=audio_bytes,\
      mime_type='audio/mp3',\
    )\
  ]
)

print(response.text)
```

```
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

const ai = new GoogleGenAI({});
const base64AudioFile = fs.readFileSync("path/to/small-sample.mp3", {
  encoding: "base64",
});

const contents = [\
  { text: "Please summarize the audio." },\
  {\
    inlineData: {\
      mimeType: "audio/mp3",\
      data: base64AudioFile,\
    },\
  },\
];

const response = await ai.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: contents,
});
console.log(response.text);
```

```
package main

import (
  "context"
  "fmt"
  "os"
  "google.golang.org/genai"
)

func main() {
  ctx := context.Background()
  client, err := genai.NewClient(ctx, nil)
  if err != nil {
      log.Fatal(err)
  }

  audioBytes, _ := os.ReadFile("/path/to/small-sample.mp3")

  parts := []*genai.Part{
      genai.NewPartFromText("Describe this audio clip"),
    &genai.Part{
      InlineData: &genai.Blob{
        MIMEType: "audio/mp3",
        Data:     audioBytes,
      },
    },
  }
  contents := []*genai.Content{
      genai.NewContentFromParts(parts, genai.RoleUser),
  }

  result, _ := client.Models.GenerateContent(
      ctx,
      "gemini-3-flash-preview",
      contents,
      nil,
  )

  fmt.Println(result.Text())
}
```

A few things to keep in mind about inline audio data:

- The maximum request size is 20 MB, which includes text prompts,
system instructions, and files provided inline. If your file's
size will make the _total request size_ exceed 20 MB, then
use the Files API to [upload an audio file](https://ai.google.dev/gemini-api/docs/audio#upload-audio) for use in
the request.
- If you're using an audio sample multiple times, it's more efficient
to [upload an audio file](https://ai.google.dev/gemini-api/docs/audio#upload-audio).

## Get a transcript

To get a transcript of audio data, just ask for it in the prompt:

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)More

```
from google import genai

client = genai.Client()
myfile = client.files.upload(file='path/to/sample.mp3')
prompt = 'Generate a transcript of the speech.'

response = client.models.generate_content(
  model='gemini-3-flash-preview',
  contents=[prompt, myfile]
)

print(response.text)
```

```
import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";

const ai = new GoogleGenAI({});
const myfile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mpeg" },
});

const result = await ai.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: createUserContent([\
    createPartFromUri(myfile.uri, myfile.mimeType),\
    "Generate a transcript of the speech.",\
  ]),
});
console.log("result.text=", result.text);
```

```
package main

import (
  "context"
  "fmt"
  "os"
  "google.golang.org/genai"
)

func main() {
  ctx := context.Background()
  client, err := genai.NewClient(ctx, nil)
  if err != nil {
      log.Fatal(err)
  }

  localAudioPath := "/path/to/sample.mp3"
  uploadedFile, _ := client.Files.UploadFromPath(
      ctx,
      localAudioPath,
      nil,
  )

  parts := []*genai.Part{
      genai.NewPartFromText("Generate a transcript of the speech."),
      genai.NewPartFromURI(uploadedFile.URI, uploadedFile.MIMEType),
  }
  contents := []*genai.Content{
      genai.NewContentFromParts(parts, genai.RoleUser),
  }

  result, _ := client.Models.GenerateContent(
      ctx,
      "gemini-3-flash-preview",
      contents,
      nil,
  )

  fmt.Println(result.Text())
}
```

## Refer to timestamps

You can refer to specific sections of an audio file using timestamps of the form
`MM:SS`. For example, the following prompt requests a transcript that

- Starts at 2 minutes 30 seconds from the beginning of the file.
- Ends at 3 minutes 29 seconds from the beginning of the file.


[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)More

```
# Create a prompt containing timestamps.
prompt = "Provide a transcript of the speech from 02:30 to 03:29."
```

```
// Create a prompt containing timestamps.
const prompt = "Provide a transcript of the speech from 02:30 to 03:29."
```

```
package main

import (
  "context"
  "fmt"
  "os"
  "google.golang.org/genai"
)

func main() {
  ctx := context.Background()
  client, err := genai.NewClient(ctx, nil)
  if err != nil {
      log.Fatal(err)
  }

  localAudioPath := "/path/to/sample.mp3"
  uploadedFile, _ := client.Files.UploadFromPath(
      ctx,
      localAudioPath,
      nil,
  )

  parts := []*genai.Part{
      genai.NewPartFromText("Provide a transcript of the speech " +
                            "between the timestamps 02:30 and 03:29."),
      genai.NewPartFromURI(uploadedFile.URI, uploadedFile.MIMEType),
  }
  contents := []*genai.Content{
      genai.NewContentFromParts(parts, genai.RoleUser),
  }

  result, _ := client.Models.GenerateContent(
      ctx,
      "gemini-3-flash-preview",
      contents,
      nil,
  )

  fmt.Println(result.Text())
}
```

## Count tokens

Call the `countTokens` method to get a count of the number of tokens in an
audio file. For example:

[Python](https://ai.google.dev/gemini-api/docs/audio#python)[JavaScript](https://ai.google.dev/gemini-api/docs/audio#javascript)[Go](https://ai.google.dev/gemini-api/docs/audio#go)More

```
from google import genai

client = genai.Client()
response = client.models.count_tokens(
  model='gemini-3-flash-preview',
  contents=[myfile]
)

print(response)
```

```
import {
  GoogleGenAI,
  createUserContent,
  createPartFromUri,
} from "@google/genai";

const ai = new GoogleGenAI({});
const myfile = await ai.files.upload({
  file: "path/to/sample.mp3",
  config: { mimeType: "audio/mpeg" },
});

const countTokensResponse = await ai.models.countTokens({
  model: "gemini-3-flash-preview",
  contents: createUserContent([\
    createPartFromUri(myfile.uri, myfile.mimeType),\
  ]),
});
console.log(countTokensResponse.totalTokens);
```

```
package main

import (
  "context"
  "fmt"
  "os"
  "google.golang.org/genai"
)

func main() {
  ctx := context.Background()
  client, err := genai.NewClient(ctx, nil)
  if err != nil {
      log.Fatal(err)
  }

  localAudioPath := "/path/to/sample.mp3"
  uploadedFile, _ := client.Files.UploadFromPath(
      ctx,
      localAudioPath,
      nil,
  )

  parts := []*genai.Part{
      genai.NewPartFromURI(uploadedFile.URI, uploadedFile.MIMEType),
  }
  contents := []*genai.Content{
      genai.NewContentFromParts(parts, genai.RoleUser),
  }

  tokens, _ := client.Models.CountTokens(
      ctx,
      "gemini-3-flash-preview",
      contents,
      nil,
  )

  fmt.Printf("File %s is %d tokens\n", localAudioPath, tokens.TotalTokens)
}
```

## Supported audio formats

Gemini supports the following audio format MIME types:

- WAV - `audio/wav`
- MP3 - `audio/mp3`
- AIFF - `audio/aiff`
- AAC - `audio/aac`
- OGG Vorbis - `audio/ogg`
- FLAC - `audio/flac`

## Technical details about audio

- Gemini represents each second of audio as 32 tokens; for example,
one minute of audio is represented as 1,920 tokens.
- Gemini can "understand" non-speech components, such as birdsong or sirens.
- The maximum supported length of audio data in a single prompt is 9.5 hours.
Gemini doesn't limit the _number_ of audio files in a single prompt; however,
the total combined length of all audio files in a single prompt can't exceed
9.5 hours.
- Gemini downsamples audio files to a 16 Kbps data resolution.
- If the audio source contains multiple channels, Gemini combines those channels
into a single channel.

## What's next

This guide shows how to generate text in response to audio data. To learn more,
see the following resources:

- [File prompting strategies](https://ai.google.dev/gemini-api/docs/files#prompt-guide): The
Gemini API supports prompting with text, image, audio, and video data, also
known as multimodal prompting.
- [System instructions](https://ai.google.dev/gemini-api/docs/text-generation#system-instructions):
System instructions let you steer the behavior of the model based on your
specific needs and use cases.
- [Safety guidance](https://ai.google.dev/gemini-api/docs/safety-guidance): Sometimes generative AI
models produce unexpected outputs, such as outputs that are inaccurate,
biased, or offensive. Post-processing and human evaluation are essential to
limit the risk of harm from such outputs.

Was this helpful?



 Send feedback



Except as otherwise noted, the content of this page is licensed under the [Creative Commons Attribution 4.0 License](https://creativecommons.org/licenses/by/4.0/), and code samples are licensed under the [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0). For details, see the [Google Developers Site Policies](https://developers.google.com/site-policies). Java is a registered trademark of Oracle and/or its affiliates.

Last updated 2026-03-25 UTC.


Need to tell us more?






\[\[\["Easy to understand","easyToUnderstand","thumb-up"\],\["Solved my problem","solvedMyProblem","thumb-up"\],\["Other","otherUp","thumb-up"\]\],\[\["Missing the information I need","missingTheInformationINeed","thumb-down"\],\["Too complicated / too many steps","tooComplicatedTooManySteps","thumb-down"\],\["Out of date","outOfDate","thumb-down"\],\["Samples / code issue","samplesCodeIssue","thumb-down"\],\["Other","otherDown","thumb-down"\]\],\["Last updated 2026-03-25 UTC."\],\[\],\[\]\]

---


# Gemini Live — get real-time voice assistance from Gemini

**URL:** https://gemini.google/overview/gemini-live/

# Gemini Live

Talk it out Live with Gemini. Gemini Live [1](https://gemini.google/overview/gemini-live/#footnote:gemini_live) is a more natural way to chat with Gemini. Go Live to brainstorm and organize your thoughts, or share your camera or screen and get real-time, spoken responses. Available to mobile users in 45+ languages and over 150 countries.

## Talk with Gemini about **anything** you see

Now you can have a conversation with Gemini about anything you’re looking at, around you or on your screen.

## Video

Now you can share your phone’s camera to get help with anything you’re looking at. Ask for storage ideas for this little corner of your apartment, help picking an outfit for your night out, or step-by-step guidance on fixing your coffee machine.

## Screenshare

Get instant help with anything on your screen. Share your screen with Gemini, select the perfect photos for your next post, hear a second opinion on that new purse, or even ask about the settings menu of your phone.

PreviousNext

- 1
- 2

## Chat Naturally

Go Live to brainstorm out loud. Gemini adapts to your conversational style so you can change your mind mid-sentence, ask follow-up questions, and multi-task with ease. Need to interrupt or want to change the subject? Gemini Live can easily pivot in whatever direction you want to take the conversation.

## Spark Your Curiosity

Unlock instant learning whenever inspiration strikes- whether you're practicing your French for an upcoming trip, preparing for an interview, or looking for advice while shopping. Refine your skills, explore new topics, and collaborate on ideas with a little help from Gemini. Experience the convenience of having an helpful guide and creative partner at your fingertips.

## Talk beyond Text

Bring context to your conversations. Share what you're seeing, working on, or watching, and Gemini will provide tailored assistance and insights. From asking questions about an article you’re reading to sharing your camera to get step-by-step project guidance, Gemini is ready to dive into what you're seeing, creating richer, more dynamic conversations.

## Connected Apps

Gemini Live integrates with the apps you rely on every day, starting with Google Maps, Calendar, Tasks, and Keep. Brainstorm, plan and stay up to date on what matters most to you in a natural, conversational way.

## Keep Exploring

[Prev\\
\\
Nano Banana Image editing in Gemini just got a major upgrade](https://gemini.google/overview/image-generation/)

[Next\\
\\
Get help with tasks in multiple apps at once](https://gemini.google/overview/apps/)

- 1\.
Check responses for accuracy. Compatible with certain features and accounts. Internet connection required. Available on select devices and in select countries, languages, and to users 18+.

---


# How to use Gemini Live API Native Audio in Vertex AI - Google Cloud

**URL:** https://cloud.google.com/blog/topics/developers-practitioners/how-to-use-gemini-live-api-native-audio-in-vertex-ai

Developers & Practitioners

# A developer's guide to Gemini Live API in Vertex AI

December 12, 2025

![https://storage.googleapis.com/gweb-cloudblog-publish/images/vertex_ai_nGcMhfy.max-2500x2500.jpg](https://storage.googleapis.com/gweb-cloudblog-publish/images/vertex_ai_nGcMhfy.max-2500x2500.jpg)

##### Shubham Saboo

Senior AI Product Manager

##### Zack Akil

Developer Relations Engineer

##### Try Nano Banana 2

State-of-the-art image generation and editing

[Try now](https://console.cloud.google.com/vertex-ai/studio/multimodal?model=gemini-3.1-flash-image-preview)

Give your AI apps and agents a natural, almost human-like interface, all through a single WebSocket connection.

Today, [we announced](https://cloud.google.com/blog/products/ai-machine-learning/gemini-live-api-available-on-vertex-ai) the general availability of Gemini Live API on Vertex AI, which is powered by the latest Gemini 2.5 Flash Native Audio model. This is more than just a model upgrade; it represents a fundamental move away from rigid, multi-stage voice systems towards a single, real-time, emotionally aware, and multimodal conversational architecture.

We’re thrilled to give developers a deep dive into what this means for building the next generation of multimodal AI applications. In this post we'll look at two templates and three reference demos that help you understand how to best use Gemini Live API.

## **Gemini Live API as your new voice foundation**

For years, building conversational AI involved stitching together a high-latency pipeline of Speech-to-Text (STT), a Large Language Model (LLM), and Text-to-Speech (TTS). This sequential process created the awkward, turn-taking delays that prevented conversations from ever feeling natural.

Gemini  Live API fundamentally changes the engineering approach with a unified, low-latency, native audio architecture.

- **Native audio processing:** Gemini 2.5 Flash Native Audio model processes raw audio natively through a single, low-latency model. This unification is the core technical innovation that dramatically reduces latency.
- **Real-time multimodality:** The API is designed for unified processing across audio, text, and visual modalities. Your agent can converse about topics informed by live streams of visual data (like charts or live video feeds shared by a user) simultaneously with spoken input.

## Next-generation conversation features

Gemini Live API  gives you a suite of production-ready features that define a new standard for AI agents:

- **Affective dialogue (emotional intelligence):** By natively processing raw audio, the model can interpret subtle **acoustic nuances** like tone, emotion, and pace. This allows the agent to automatically de-escalate stressful support calls or adopt an appropriately empathetic tone.
- **Proactive audio (smarter barge-in):** This feature moves beyond simple Voice Activity Detection (VAD). As demonstrated in our live demo, you can configure the agent to intelligently decide when to respond and when to remain a silent co-listener. This prevents unnecessary interruptions when passive listening is required, making the interaction feel truly natural.
- **Tool use:** Developers can seamlessly integrate tools like Function Calling and Grounding with Google Search into these real-time conversations, allowing agents to pull real-time world knowledge and execute complex actions immediately based on spoken and visual input.
- **Continuous memory:** Agents maintain long, continuous context across all modalities.
- **Enterprise-grade stability:** With GA release, you get the high availability required for production workloads, including multi-region support to ensure your agents remain responsive and reliable for users globally.

![https://storage.googleapis.com/gweb-cloudblog-publish/images/traditional_vs_live_api.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/traditional_vs_live_api.max-1400x1400.png)![https://storage.googleapis.com/gweb-cloudblog-publish/images/traditional_vs_live_api.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/traditional_vs_live_api.max-1400x1400.png)

## **Developer quickstart: Getting started**

For developers, the quickest way to experience the power of low-latency, real-time audio is to understand the flow of data. Unlike REST APIs where you make a request and wait, Gemini Live API requires managing a bi-directional stream.

### **Gemini Live API flow**

Before diving into code, it is critical to visualize the production architecture. While a direct connection is possible for prototyping, most enterprise applications require a secure, proxied flow: User-facing App -> Your Backend Server -> Gemini Live API (Google Backend).

In this architecture, your frontend captures media (microphone/camera) and streams it to your secure backend, which then manages the persistent WebSocket connection to Gemini Live API in Vertex AI. This ensures sensitive credentials never leave your server and allows you to inject business logic, persist conversation state, or manage access control before data flows to Google.

![https://storage.googleapis.com/gweb-cloudblog-publish/images/gemini_live_api_flow.max-2200x2200.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/gemini_live_api_flow.max-2200x2200.png)![https://storage.googleapis.com/gweb-cloudblog-publish/images/gemini_live_api_flow.max-2200x2200.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/gemini_live_api_flow.max-2200x2200.png)

​​To help you get started, we have released **two distinct Quickstart templates** \- one for understanding the raw protocol, and one for modern component-based development.

### **Option A:** [**Vanilla JS Template (zero dependency)**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/native-audio-websocket-demo-apps/plain-js-demo-app)

Best for: Understanding the raw WebSocket implementation and media handling without framework overhead.

This template handles the WebSocket handshakes and media streaming, giving you a clean slate to build your logic.

**Project Structure:**

1

```
/
```

2

```
├── server.py           # WebSocket proxy + HTTP server
```

3

```
└── frontend/
```

4

```
    ├── geminilive.js   # Gemini API client wrapper
```

5

```
    ├── mediaUtils.js   # Audio/video streaming logic
```

6

```
    └── script.js       # App logic
```

**Core implementation:** You interact with the gemini-live-2.5-flash-native-audio model via a stateful WebSocket connection.

​x

1

```
const client = new GeminiLiveAPI(proxyUrl, projectId, model);
```

2

```
​
```

3

```
// Connect using the access token handled by the proxy
```

4

```
client.connect(accessToken);
```

5

```
​
```

6

```
// Stream audio from the user's microphone
```

7

```
client.sendAudioMessage(base64AudioChunk);
```

**Running the Vanilla JS Demo:**

1

```
pip3 install -r requirements.txt
```

2

```
gcloud auth application-default login
```

3

```
python3 server.py
```

4

```
# Open http://localhost:8000
```

Follow along the step-by-step video [walkthrough](https://www.youtube.com/watch?v=RLM1Qsp64WU).

**Pro-tip: Debugging raw audio** Working with raw PCM audio streams can be tricky. If you need to verify your audio chunks or test Base64 strings, we’ve included a [**PCM Audio Debugger**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/pcm-audio-debugger) in the repository.

### **Option B:** [**React demo (modular & modern)**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/native-audio-websocket-demo-apps/react-demo-app)

Best for: Building scalable, production-ready applications with complex UIs.

If you are building a robust enterprise application, our React starter provides a modular architecture using **AudioWorklets** for high-performance, low-latency audio processing.

**Features:**

- **Real-time streaming:** Audio and video streaming to Gemini with React state management.
- **AudioWorklets:** Uses capture.worklet.js and playback.worklet.js for dedicated audio processing threads.
- **Secure proxy:** Python backend handles Google Cloud authentication.

**Project structure:**

1

```
/
```

2

```
├── server.py            # WebSocket proxy & auth handler
```

3

```
├── src/
```

4

```
│   ├── components/
```

5

```
│   │   └── LiveAPIDemo.jsx  # Main UI logic
```

6

```
│   └── utils/
```

7

```
│   │   ├── gemini-api.js    # Gemini WebSocket client
```

8

```
│   │   └── media-utils.js   # Audio/Video processing
```

9

```
└── public/
```

10

```
    └── audio-processors/    # Audio worklets
```

**Running the react demo:**

​x

1

```
# Terminal 1: Start the Backend
```

2

```
pip install -r requirements.txt
```

3

```
gcloud auth application-default login
```

4

```
python server.py
```

5

```
​
```

6

```
# Terminal 2: Start the Frontend
```

7

```
npm install
```

8

```
npm run dev
```

9

```
# Open http://localhost:5173
```

Follow along the step-by-step video [walkthrough](https://youtu.be/wCrz8tw6xXs?si=qNuEv6eJzkgWsDag).

### Partner Integrations

If you prefer a simpler development process for specific telephony or WebRTC environments, we have third-party partner integrations with [Daily](https://docs.pipecat.ai/server/services/s2s/gemini-live-vertex), [Twilio](https://www.twilio.com/docs), [LiveKit](https://docs.livekit.io/agents/models/realtime/plugins/gemini/), and [Voximplant](https://voximplant.com/products/gemini-client). These platforms have integrated the Gemini Live API over the WebRTC protocol, allowing you to drop these capabilities directly into your existing voice and video workflows without managing the networking stack yourself .

## **Gemini Live API: Three production-ready demos**

Once you have your foundation set with either template, how do you scale this into a product? We’ve built three demos showcasing the distinct "superpowers" of Gemini Live API.

### **1\. Real-time proactive advisor agent**

The core of building truly natural conversational AI lies in creating a partner, not just a chatbot. This specialized application demonstrates how to build a business advisor that listens to a conversation and provides relevant insights based on a provided knowledge base.

It showcases two critical capabilities for professional agents: **Dynamic Knowledge Injection** and **Dual Interaction Modes**.

- **The Scenario:** An advisor sits in on a business meeting. It has access to specific injected data (revenue stats, employee counts) that the user defines in the UI.

- **Dual modes:**


  - **Silent mode:** The advisor listens and "pushes" visual information via a show\_modal tool without speaking. This is perfect for unobtrusive assistance where you want data, not interruption.

  - **Outspoken mode:** The advisor politely interjects verbally to offer advice, combining audio response with visual data.


- **Barge-in control:** The demo uses activity\_handling configurations to prevent the user from accidentally interrupting the advisor, ensuring complete delivery of complex advice when necessary.

- **Tool use:** Uses a custom show\_modal tool to display structured information to the user.

![https://storage.googleapis.com/gweb-cloudblog-publish/images/3_dLy041m.max-1300x1300.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/3_dLy041m.max-1300x1300.png)![https://storage.googleapis.com/gweb-cloudblog-publish/images/3_dLy041m.max-1300x1300.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/3_dLy041m.max-1300x1300.png)

Check out the full source code for the real-time advisor agent implementation in our [**GitHub repository**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/native-audio-websocket-demo-apps/realtime-advisor-demo-app).

### **2\. Multimodal customer support agent**

Customer support agents must be able to act on what they "see" and "hear." This demo layers **Contextual Action** and **Affective Dialogue** onto the voice stream, creating a support agent that can resolve issues instantly.

This application simulates a futuristic customer support interaction where the agent can see what you see, understand your tone, and take real actions to resolve your issues instantly. Instead of describing an item for a return, the user simply shows it to the camera. The agent combines this visual input with emotional understanding to drive real actions:

- **Multimodal Understanding:** The agent visually inspects items shown by the customer (e.g., verifying a product for return) while listening to their request.
- **Empathetic Response:** Using affective dialogue, the agent detects the user's emotional state (frustration, confusion) and adjusts its tone to respond with appropriate empathy.
- **Action Taking and Tool Use:** It doesn't just chat; it uses custom tools like process\_refund (handling transaction IDs) or connect\_to\_human (transferring complex issues) to actually solve the problem.
- **Real-time Interaction:** Low-latency voice interaction using Gemini Live API over WebSockets.

![https://storage.googleapis.com/gweb-cloudblog-publish/images/4_cA7t4cF.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/4_cA7t4cF.max-1400x1400.png)![https://storage.googleapis.com/gweb-cloudblog-publish/images/4_cA7t4cF.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/4_cA7t4cF.max-1400x1400.png)

Check out the full source code for the multi-modal customer support agent implementation in our [**GitHub repository**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/native-audio-websocket-demo-apps/customer-support-demo-app).

### **3\. Real-time video game assistant**

Gaming is better with a co-pilot. In this demo, we build a **Real-Time Gaming Guide** that moves beyond simple chat to become a true companion that watches your gameplay and adapts to your style.

This React application streams both your screen capture and microphone audio to the model simultaneously, allowing the agent to understand the game state instantly. It showcases three advanced capabilities:

- **Multimodal awareness:** The agent acts as a second pair of eyes, analyzing your screen to spot enemies, loot, or puzzle clues that you might miss.
- **Persona switching:** You can dynamically toggle the agent's personality - from a "Wise Wizard" offering cryptic hints to a "SciFi Robot" or "Commander" giving tactical orders. This demonstrates how system instructions can instantly change the voice and style of assistance.
- **Google Search Grounding:** The agent pulls real-time information to provide up-to-date walkthroughs and tips, ensuring you never get stuck on a new level.

![https://storage.googleapis.com/gweb-cloudblog-publish/images/5_lOWwLJP.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/5_lOWwLJP.max-1400x1400.png)![https://storage.googleapis.com/gweb-cloudblog-publish/images/5_lOWwLJP.max-1400x1400.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/5_lOWwLJP.max-1400x1400.png)

Check out the full source code for the real-time video game assistant implementation in our [**GitHub repository**](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api/native-audio-websocket-demo-apps/gaming-assistant-demo-app).

## **Get started today**

- **Try it out today**: Experiment with Gemini Live API in [Vertex AI Studio](https://console.cloud.google.com/vertex-ai/studio/multimodal-live)
- **Start building:** Access [Gemini Live API on Vertex AI](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/live-api) today and move beyond chatbots to create truly intelligent, responsive, and empathetic user experiences.
- **Get the code:** All demos and quickstarts are available in our official [GitHub repository](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/gemini/multimodal-live-api).

Posted in

- [Developers & Practitioners](https://cloud.google.com/blog/topics/developers-practitioners)
- [AI & Machine Learning](https://cloud.google.com/blog/products/ai-machine-learning)

##### Related articles

[![https://storage.googleapis.com/gweb-cloudblog-publish/images/hero-image.max-700x700.jpg](https://storage.googleapis.com/gweb-cloudblog-publish/images/hero-image.max-700x700.jpg)\\
\\
Developers & Practitioners\\
\\
**Five techniques to reach the efficient frontier of LLM inference** \\
\\
By Karl Weinmeister • 9-minute read](https://cloud.google.com/blog/topics/developers-practitioners/five-techniques-to-reach-the-efficient-frontier-of-llm-inference)

[![https://storage.googleapis.com/gweb-cloudblog-publish/images/11_-_Developers__Practitioners_a4Y5EGr.max-700x700.jpg](https://storage.googleapis.com/gweb-cloudblog-publish/images/11_-_Developers__Practitioners_a4Y5EGr.max-700x700.jpg)\\
\\
Developers & Practitioners\\
\\
**The new AI literacy: Insights from student developers** \\
\\
By Andrew Harlan, Ph.D. • 8-minute read](https://cloud.google.com/blog/topics/developers-practitioners/how-uc-berkeley-students-use-ai-as-a-learning-partner)

[![https://storage.googleapis.com/gweb-cloudblog-publish/images/building-distributed-ai-agents-hero.max-700x700.jpg](https://storage.googleapis.com/gweb-cloudblog-publish/images/building-distributed-ai-agents-hero.max-700x700.jpg)\\
\\
Developers & Practitioners\\
\\
**Building Distributed AI Agents** \\
\\
By Amit Maraj • 5-minute read](https://cloud.google.com/blog/topics/developers-practitioners/building-distributed-ai-agents)

[![https://storage.googleapis.com/gweb-cloudblog-publish/images/devsignalheroimage.max-700x700.png](https://storage.googleapis.com/gweb-cloudblog-publish/images/devsignalheroimage.max-700x700.png)\\
\\
Developers & Practitioners\\
\\
**Build a Multi-Agent System for Expert Content with Google ADK, MCP and Cloud Run - Part 1** \\
\\
By Shir Meir Lador • 14-minute read](https://cloud.google.com/blog/topics/developers-practitioners/build-a-multi-agent-system-for-expert-content-with-google-adk-mcp-and-cloud-run-part-1)

---


# Get started with the Gemini Live API using Firebase AI Logic - Google

**URL:** https://firebase.google.com/docs/ai-logic/live-api

[Skip to main content](https://firebase.google.com/docs/ai-logic/live-api?api=dev#main-content)

[![Firebase](https://www.gstatic.com/devrel-devsite/prod/vd3309c0d80f416d7367081c5c5ffd3cd171f6ea37becda6136423538d770ce20/firebase/images/lockup.svg)](https://firebase.google.com/)

`/`

Language

- [English](https://firebase.google.com/docs/ai-logic/live-api)
- [Deutsch](https://firebase.google.com/docs/ai-logic/live-api?hl=de)
- [Español – América Latina](https://firebase.google.com/docs/ai-logic/live-api?hl=es-419)
- [Français](https://firebase.google.com/docs/ai-logic/live-api?hl=fr)
- [Indonesia](https://firebase.google.com/docs/ai-logic/live-api?hl=id)
- [Italiano](https://firebase.google.com/docs/ai-logic/live-api?hl=it)
- [Polski](https://firebase.google.com/docs/ai-logic/live-api?hl=pl)
- [Português – Brasil](https://firebase.google.com/docs/ai-logic/live-api?hl=pt-br)
- [Tiếng Việt](https://firebase.google.com/docs/ai-logic/live-api?hl=vi)
- [Türkçe](https://firebase.google.com/docs/ai-logic/live-api?hl=tr)
- [Русский](https://firebase.google.com/docs/ai-logic/live-api?hl=ru)
- [עברית](https://firebase.google.com/docs/ai-logic/live-api?hl=he)
- [العربيّة](https://firebase.google.com/docs/ai-logic/live-api?hl=ar)
- [فارسی](https://firebase.google.com/docs/ai-logic/live-api?hl=fa)
- [हिंदी](https://firebase.google.com/docs/ai-logic/live-api?hl=hi)
- [বাংলা](https://firebase.google.com/docs/ai-logic/live-api?hl=bn)
- [ภาษาไทย](https://firebase.google.com/docs/ai-logic/live-api?hl=th)
- [中文 – 简体](https://firebase.google.com/docs/ai-logic/live-api?hl=zh-cn)
- [中文 – 繁體](https://firebase.google.com/docs/ai-logic/live-api?hl=zh-tw)
- [日本語](https://firebase.google.com/docs/ai-logic/live-api?hl=ja)
- [한국어](https://firebase.google.com/docs/ai-logic/live-api?hl=ko)

[Blog](https://firebase.blog/) [Go to console](https://console.firebase.google.com/)

[Sign in](https://firebase.google.com/_d/signin?continue=https%3A%2F%2Ffirebase.google.com%2Fdocs%2Fai-logic%2Flive-api%3Fapi%3Ddev&prompt=select_account)

- [Documentation](https://firebase.google.com/docs)
- [Firebase AI Logic](https://firebase.google.com/docs/ai-logic)

- On this page
- [Check out helpful resources](https://firebase.google.com/docs/ai-logic/live-api?api=dev#helpful-resources)
- [Before you begin](https://firebase.google.com/docs/ai-logic/live-api?api=dev#before-you-begin)
- [Stream audio input and output](https://firebase.google.com/docs/ai-logic/live-api?api=dev#audio-in-audio-out)
- [Pricing and token counting](https://firebase.google.com/docs/ai-logic/live-api?api=dev#pricing-and-tokens)
- [What else can you do?](https://firebase.google.com/docs/ai-logic/live-api?api=dev#what-else-can-you-do)

The latest Gemini models, like Gemini 3.1 Flash Image (Nano Banana 2), are available to use with Firebase AI Logic! [Learn more.](https://firebase.google.com/docs/ai-logic/models)

Gemini 2.0 Flash and Flash-Lite models will shut down on June 1, 2026. To avoid service disruption, update to a newer model like `gemini-2.5-flash-lite`. [Learn more.](https://firebase.google.com/docs/ai-logic/faq-and-troubleshooting#discontinued-models)

All Imagen models will shut down on June 24, 2026. [Learn about migrating your apps to use Nano Banana.](https://firebase.google.com/docs/ai-logic/imagen-models-migration)

- [Firebase](https://firebase.google.com/)
- [Documentation](https://firebase.google.com/docs)
- [Firebase AI Logic](https://firebase.google.com/docs/ai-logic)
- [AI](https://firebase.google.com/docs/ai)

Was this helpful?



 Send feedback



# Get started with the Gemini Live API using Firebase AI Logic    Stay organized with collections      Save and categorize content based on your preferences.

- On this page
- [Check out helpful resources](https://firebase.google.com/docs/ai-logic/live-api?api=dev#helpful-resources)
- [Before you begin](https://firebase.google.com/docs/ai-logic/live-api?api=dev#before-you-begin)
- [Stream audio input and output](https://firebase.google.com/docs/ai-logic/live-api?api=dev#audio-in-audio-out)
- [Pricing and token counting](https://firebase.google.com/docs/ai-logic/live-api?api=dev#pricing-and-tokens)
- [What else can you do?](https://firebase.google.com/docs/ai-logic/live-api?api=dev#what-else-can-you-do)

The Gemini Live API enables low-latency, real-time voice and video
interactions with a Gemini model that is _bidirectional_.

The Live API and its special family of models can process continuous streams
of audio, video, or text to deliver immediate, human-like spoken responses,
creating a natural conversational experience for your users.

This page describes how to **get started with the most common capability —**
**streaming audio input and output**, but the Live API supports many different
[capabilities](https://firebase.google.com/docs/ai-logic/live-api/capabilities) and
[configuration options](https://firebase.google.com/docs/ai-logic/live-api/configuration).

The Live API is a stateful API that creates a WebSocket connection to
establish a **_session_** between the client and the Gemini server.
For details, see the Live API reference documentation
( [Gemini Developer API](https://ai.google.dev/api/live) \|
[Vertex AI Gemini API](https://cloud.google.com//vertex-ai/generative-ai/docs/model-reference/multimodal-live#messages)).

[arrow\_downward Jump to code samples](https://firebase.google.com/docs/ai-logic/live-api?api=dev#audio-in-audio-out)

## Check out helpful resources

- **Swift** \- [quickstart app](https://github.com/firebase/quickstart-ios/tree/main/firebaseai/FirebaseAIExample/Features/Live) \|
**Android** \- [quickstart app](https://github.com/firebase/quickstart-android/tree/master/firebase-ai/app/src/main/java/com/google/firebase/quickstart/ai/feature/live) \|
**Web** \- [quickstart app](https://github.com/firebase/quickstart-js/blob/master/ai/ai-react-app/src/views/LiveView.tsx) \|
**Flutter** \- [quickstart app](https://github.com/firebase/flutterfire/blob/main/packages/firebase_ai/firebase_ai/example/lib/pages/bidi_page.dart) \|
**Unity** \- coming soon!

- Experience the Gemini Live API in a real deployed app - check out the
[Flutter AI Playground app](https://g.co/firebase/flutter-ai-playground)
accessible via the Firebase console.


## Before you begin

If you haven't already, complete the
[getting started guide](https://firebase.google.com/docs/ai-logic/get-started),
which describes how to set up your Firebase project,
connect your app to Firebase, add the SDK,
initialize the backend service for your chosen Gemini API provider, and
create a `LiveModel` instance.

You can prototype with prompts and the Live API in
[Google AI Studio](https://aistudio.google.com/) or
[Vertex AI Studio](https://cloud.google.com/vertex-ai/generative-ai/docs/start/quickstarts/quickstart).

#### Models that support this capability

Gemini 2.5 Flash Live models are the _native audio_ models that support
the Gemini Live API. Even though the model has different model names depending
on the Gemini API provider, the behavior and features of the model are
the same.

- **Gemini Developer API**


  - `gemini-2.5-flash-native-audio-preview-12-2025`
  - `gemini-2.5-flash-native-audio-preview-09-2025`

Even though these are preview models, they're available on the "free tier" of
the Gemini Developer API.

- **Vertex AI Gemini API**


  - `gemini-live-2.5-flash-native-audio` _(released in December 2025)_
  - `gemini-live-2.5-flash-preview-native-audio-09-2025`

When using the Vertex AI Gemini API, the Live API models are _not_
supported in the `global` location.

## Stream audio input and output

|     |
| --- |
| _Click your Gemini API provider to view provider-specific content_<br>_and code on this page._<br>Gemini Developer APIVertex AI Gemini API |

The following example shows the **basic implementation** to
send streamed **_audio_ input** and receive streamed **_audio_ output**.

For additional options and capabilities for the Live API, review the
["What else can you do?"](https://firebase.google.com/docs/ai-logic/live-api?api=dev#what-else-can-you-do) section later on this page.

[Swift](https://firebase.google.com/docs/ai-logic/live-api?api=dev#swift)[Kotlin](https://firebase.google.com/docs/ai-logic/live-api?api=dev#kotlin-android)[Java](https://firebase.google.com/docs/ai-logic/live-api?api=dev#java-android)[Web](https://firebase.google.com/docs/ai-logic/live-api?api=dev#web-modular-api)[Dart](https://firebase.google.com/docs/ai-logic/live-api?api=dev#dart-flutter)[Unity](https://firebase.google.com/docs/ai-logic/live-api?api=dev#unity)More

To use the Live API, create a
[`LiveModel`](https://firebase.google.com/docs/reference/swift/firebaseailogic/api/reference/Classes/LiveGenerativeModel)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `audio`.

```

import FirebaseAILogic

// Initialize the Gemini Developer API backend service
// Create a `liveModel` instance with a model that supports the Live API
let liveModel = FirebaseAI.firebaseAI(backend: .googleAI()).liveModel(
  modelName: "gemini-2.5-flash-native-audio-preview-12-2025",
  // Configure the model to respond with audio
  generationConfig: LiveGenerationConfig(
    responseModalities: [.audio]
  )
)

do {
  let session = try await liveModel.connect()

  // Load the audio file, or tap a microphone
  guard let audioFile = NSDataAsset(name: "audio.pcm") else {
    fatalError("Failed to load audio file")
  }

  // Provide the audio data
  await session.sendAudioRealtime(audioFile.data)

  var outputText = ""
  for try await message in session.responses {
    if case let .content(content) = message.payload {
      content.modelTurn?.parts.forEach { part in
        if let part = part as? InlineDataPart, part.mimeType.starts(with: "audio/pcm") {
          // Handle 16bit pcm audio data at 24khz
          playAudio(part.data)
        }
      }
      // Optional: if you don't require to send more requests.
      if content.isTurnComplete {
        await session.close()
      }
    }
  }
} catch {
  fatalError(error.localizedDescription)
}
```

To use the Live API, create a
[`LiveModel`](https://firebase.google.com/docs/reference/kotlin/com/google/firebase/ai/LiveGenerativeModel)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `AUDIO`.

```

// Initialize the Gemini Developer API backend service
// Create a `liveModel` instance with a model that supports the Live API
val liveModel = Firebase.ai(backend = GenerativeBackend.googleAI()).liveModel(
    modelName = "gemini-2.5-flash-native-audio-preview-12-2025",
    // Configure the model to respond with audio
    generationConfig = liveGenerationConfig {
        responseModality = ResponseModality.AUDIO
   }
)

val session = liveModel.connect()

// This is the recommended approach.
// However, you can create your own recorder and handle the stream.
session.startAudioConversation()
```

To use the Live API, create a
[`LiveModel`](https://firebase.google.com/docs/reference/android/com/google/firebase/ai/LiveGenerativeModel)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `AUDIO`.

```

ExecutorService executor = Executors.newFixedThreadPool(1);
// Initialize the Gemini Developer API backend service
// Create a `liveModel` instance with a model that supports the Live API
LiveGenerativeModel lm = FirebaseAI.getInstance(GenerativeBackend.googleAI()).liveModel(
        "gemini-2.5-flash-native-audio-preview-12-2025",
        // Configure the model to respond with audio
        new LiveGenerationConfig.Builder()
                .setResponseModality(ResponseModality.AUDIO)
                .build()
);
LiveModelFutures liveModel = LiveModelFutures.from(lm);

ListenableFuture<LiveSession> sessionFuture =  liveModel.connect();

Futures.addCallback(sessionFuture, new FutureCallback<LiveSession>() {
    @Override
    public void onSuccess(LiveSession ses) {
	 LiveSessionFutures session = LiveSessionFutures.from(ses);
        session.startAudioConversation();
    }
    @Override
    public void onFailure(Throwable t) {
        // Handle exceptions
    }
}, executor);
```

To use the Live API, create a
[`LiveGenerativeModel`](https://firebase.google.com/docs/reference/js/ai.livegenerativemodel)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `AUDIO`.

```

import { initializeApp } from "firebase/app";
import { getAI, getLiveGenerativeModel, GoogleAIBackend, ResponseModality } from "firebase/ai";

// TODO(developer) Replace the following with your app's Firebase configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  // ...
};

// Initialize FirebaseApp
const firebaseApp = initializeApp(firebaseConfig);

// Initialize the Gemini Developer API backend service
const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() });

// Create a `LiveGenerativeModel` instance with a model that supports the Live API
const liveModel = getLiveGenerativeModel(ai, {
  model: "gemini-2.5-flash-native-audio-preview-12-2025",
  // Configure the model to respond with audio
  generationConfig: {
    responseModalities: [ResponseModality.AUDIO],
  },
});

const session = await liveModel.connect();

// Start the audio conversation
const audioConversationController = await startAudioConversation(session);

// ... Later, to stop the audio conversation
// await audioConversationController.stop()
```

To use the Live API, create a
[`LiveGenerativeModel`](https://pub.dev/documentation/firebase_ai/latest/firebase_ai/LiveGenerativeModel-class.html)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `audio`.

```

import 'package:firebase_ai/firebase_ai.dart';
import 'package:firebase_core/firebase_core.dart';
import 'firebase_options.dart';
import 'package:your_audio_recorder_package/your_audio_recorder_package.dart';

late LiveModelSession _session;
final _audioRecorder = YourAudioRecorder();

await Firebase.initializeApp(
  options: DefaultFirebaseOptions.currentPlatform,
);

// Initialize the Gemini Developer API backend service
// Create a `liveGenerativeModel` instance with a model that supports the Live API
final liveModel = FirebaseAI.googleAI().liveGenerativeModel(
  model: 'gemini-2.5-flash-native-audio-preview-12-2025',
  // Configure the model to respond with audio
  liveGenerationConfig: LiveGenerationConfig(
    responseModalities: [ResponseModalities.audio],
  ),
);

_session = await liveModel.connect();

final audioRecordStream = _audioRecorder.startRecordingStream();
// Map the Uint8List stream to InlineDataPart stream
final mediaChunkStream = audioRecordStream.map((data) {
  return InlineDataPart('audio/pcm', data);
});
await _session.startMediaStream(mediaChunkStream);

// In a separate thread, receive the audio response from the model
await for (final message in _session.receive()) {
   // Process the received message
}
```

To use the Live API, create a
[`LiveModel`](https://firebase.google.com/docs/reference/unity/class/firebase/a-i/live-generative-model)
instance and set the
[response modality](https://firebase.google.com/docs/ai-logic/model-parameters#config-gemini-live-api)
to `Audio`.

```

using Firebase;
using Firebase.AI;

async Task SendTextReceiveAudio() {
  // Initialize the Gemini Developer API backend service
  // Create a `LiveModel` instance with a model that supports the Live API
  var liveModel = FirebaseAI.GetInstance(FirebaseAI.Backend.GoogleAI()).GetLiveModel(
      modelName: "gemini-2.5-flash-native-audio-preview-12-2025",
      // Configure the model to respond with audio
      liveGenerationConfig: new LiveGenerationConfig(
          responseModalities: new[] { ResponseModality.Audio })
    );

  LiveSession session = await liveModel.ConnectAsync();

  // Start a coroutine to send audio from the Microphone
  var recordingCoroutine = StartCoroutine(SendAudio(session));

  // Start receiving the response
  await ReceiveAudio(session);
}

IEnumerator SendAudio(LiveSession liveSession) {
  string microphoneDeviceName = null;
  int recordingFrequency = 16000;
  int recordingBufferSeconds = 2;

  var recordingClip = Microphone.Start(microphoneDeviceName, true,
                                       recordingBufferSeconds, recordingFrequency);

  int lastSamplePosition = 0;
  while (true) {
    if (!Microphone.IsRecording(microphoneDeviceName)) {
      yield break;
    }

    int currentSamplePosition = Microphone.GetPosition(microphoneDeviceName);

    if (currentSamplePosition != lastSamplePosition) {
      // The Microphone uses a circular buffer, so we need to check if the
      // current position wrapped around to the beginning, and handle it
      // accordingly.
      int sampleCount;
      if (currentSamplePosition > lastSamplePosition) {
        sampleCount = currentSamplePosition - lastSamplePosition;
      } else {
        sampleCount = recordingClip.samples - lastSamplePosition + currentSamplePosition;
      }

      if (sampleCount > 0) {
        // Get the audio chunk
        float[] samples = new float[sampleCount];
        recordingClip.GetData(samples, lastSamplePosition);

        // Send the data, discarding the resulting Task to avoid the warning
        _ = liveSession.SendAudioAsync(samples);

        lastSamplePosition = currentSamplePosition;
      }
    }

    // Wait for a short delay before reading the next sample from the Microphone
    const float MicrophoneReadDelay = 0.5f;
    yield return new WaitForSeconds(MicrophoneReadDelay);
  }
}

Queue audioBuffer = new();

async Task ReceiveAudio(LiveSession liveSession) {
  int sampleRate = 24000;
  int channelCount = 1;

  // Create a looping AudioClip to fill with the received audio data
  int bufferSamples = (int)(sampleRate * channelCount);
  AudioClip clip = AudioClip.Create("StreamingPCM", bufferSamples, channelCount,
                                    sampleRate, true, OnAudioRead);

  // Attach the clip to an AudioSource and start playing it
  AudioSource audioSource = GetComponent();
  audioSource.clip = clip;
  audioSource.loop = true;
  audioSource.Play();

  // Start receiving the response
  await foreach (var message in liveSession.ReceiveAsync()) {
    // Process the received message
    foreach (float[] pcmData in message.AudioAsFloat) {
      lock (audioBuffer) {
        foreach (float sample in pcmData) {
          audioBuffer.Enqueue(sample);
        }
      }
    }
  }
}

// This method is called by the AudioClip to load audio data.
private void OnAudioRead(float[] data) {
  int samplesToProvide = data.Length;
  int samplesProvided = 0;

  lock(audioBuffer) {
    while (samplesProvided < samplesToProvide && audioBuffer.Count > 0) {
      data[samplesProvided] = audioBuffer.Dequeue();
      samplesProvided++;
    }
  }

  while (samplesProvided < samplesToProvide) {
    data[samplesProvided] = 0.0f;
    samplesProvided++;
  }
}
```

* * *

## Pricing and token counting

You can find pricing information for the Live API models in the
documentation for your chosen Gemini API provider:
[Gemini Developer API](https://ai.google.dev/gemini-api/docs/pricing)
\|
[Vertex AI Gemini API](https://cloud.google.com/vertex-ai/generative-ai/pricing).

Regardless of your Gemini API provider, the Live API does _not_ support
the Count Tokens API.

* * *

## What else can you do?

- Check out the full suite of
[capabilities](https://firebase.google.com/docs/ai-logic/live-api/capabilities) for the Live API,
like streaming various input modalities (audio, text, or video + audio).

- Customize your implementation by using various
[configuration options](https://firebase.google.com/docs/ai-logic/live-api/configuration),
like adding transcription or setting the response voice.

- Learn about
[managing sessions](https://firebase.google.com/docs/ai-logic/live-api/sessions), including updating
content mid-session and detecting when a session is about to end.

- Supercharge your implementation by giving the model access to
tools, like function calling and grounding with Google Search. Official
documentation for using tools with the Live API is coming soon!

- Learn about
[limits and specifications](https://firebase.google.com/docs/ai-logic/live-api/limits-and-specs),
for using the Live API,
like session length, rate limits, supported languages, etc.


Was this helpful?



 Send feedback



Except as otherwise noted, the content of this page is licensed under the [Creative Commons Attribution 4.0 License](https://creativecommons.org/licenses/by/4.0/), and code samples are licensed under the [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0). For details, see the [Google Developers Site Policies](https://developers.google.com/site-policies). Java is a registered trademark of Oracle and/or its affiliates.

Last updated 2026-03-27 UTC.


Need to tell us more?






\[\[\["Easy to understand","easyToUnderstand","thumb-up"\],\["Solved my problem","solvedMyProblem","thumb-up"\],\["Other","otherUp","thumb-up"\]\],\[\["Missing the information I need","missingTheInformationINeed","thumb-down"\],\["Too complicated / too many steps","tooComplicatedTooManySteps","thumb-down"\],\["Out of date","outOfDate","thumb-down"\],\["Samples / code issue","samplesCodeIssue","thumb-down"\],\["Other","otherDown","thumb-down"\]\],\["Last updated 2026-03-27 UTC."\],\[\],\[\]\]



Chat


## Ask about this page

bug\_reportfullscreenclose\_fullscreenclose

## Chat

### BETA

restart\_alt

Sign in

---


