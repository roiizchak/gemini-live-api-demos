# Gemini Live API - Ephemeral Tokens

**Source:** https://ai.google.dev/gemini-api/docs/live-api/ephemeral-tokens
**Last Updated:** 2026-03-26 UTC

---

## Overview

Ephemeral tokens are short-lived authentication tokens for accessing the Gemini API through WebSockets. Designed for **client-to-server** implementations where you don't want to expose long-lived API keys on user devices.

## How It Works

```
1. Client authenticates with your backend
2. Backend requests ephemeral token from Gemini API provisioning service
3. Gemini API issues short-lived token
4. Backend sends token to client
5. Client uses token as API key for WebSocket connections to Live API
```

**Security benefits:**

- Short-lived (unlike deployed API keys)
- Can be restricted to specific model configurations
- Client sends data directly to Gemini (better latency, no backend proxying)

---

## Creating an Ephemeral Token

### Default Configuration

**Python:**

```python
import datetime

now = datetime.datetime.now(tz=datetime.timezone.utc)

client = genai.Client(
    http_options={'api_version': 'v1alpha'}
)

token = client.auth_tokens.create(
    config={
        'uses': 1,  # Token can start a single session
        'expire_time': now + datetime.timedelta(minutes=30),  # Default: 30 min
        'new_session_expire_time': now + datetime.timedelta(minutes=1),  # Default: 1 min
        'http_options': {'api_version': 'v1alpha'},
    }
)
# Pass token.name back to client
```

**JavaScript:**

```javascript
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const expireTime = new Date(Date.now() + 30 * 60 * 1000).toISOString();

const token = await client.authTokens.create({
  config: {
    uses: 1,
    expireTime: expireTime,
    newSessionExpireTime: new Date(Date.now() + 1 * 60 * 1000),
    httpOptions: { apiVersion: "v1alpha" },
  },
});
// Pass token.name back to client
```

### Locked Configuration (Constrained Token)

Restrict the token to a specific model and config for enhanced security.

**Python:**

```python
token = client.auth_tokens.create(
    config={
        'uses': 1,
        'live_connect_constraints': {
            'model': 'gemini-3.1-flash-live-preview',
            'config': {
                'session_resumption': {},
                'temperature': 0.7,
                'response_modalities': ['AUDIO']
            }
        },
        'http_options': {'api_version': 'v1alpha'},
    }
)
```

**JavaScript:**

```javascript
const token = await client.authTokens.create({
  config: {
    uses: 1,
    expireTime: expireTime,
    liveConnectConstraints: {
      model: "gemini-3.1-flash-live-preview",
      config: {
        sessionResumption: {},
        temperature: 0.7,
        responseModalities: ["AUDIO"],
      },
    },
    httpOptions: { apiVersion: "v1alpha" },
  },
});
```

---

## Connecting with an Ephemeral Token

Use `token.name` as the API key (only works with Live API + `v1alpha`).

```javascript
import { GoogleGenAI, Modality } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: token.name });
const model = 'gemini-3.1-flash-live-preview';
const config = { responseModalities: [Modality.AUDIO] };

async function main() {
    const session = await ai.live.connect({
        model: model,
        config: config,
        callbacks: { ... },
    });
    // Send content...
    session.close();
}
```

---

## Parameters Reference

| Parameter                         | Type                | Default      | Notes                                               |
| --------------------------------- | ------------------- | ------------ | --------------------------------------------------- |
| `uses`                            | integer             | 1            | Number of sessions the token can start              |
| `expire_time`                     | datetime/ISO string | now + 30 min | When token expires for sending messages             |
| `new_session_expire_time`         | datetime/ISO string | now + 1 min  | When token expires for starting new sessions        |
| `api_version`                     | string              | —            | Must be `v1alpha` for Live API                      |
| `live_connect_constraints`        | object              | optional     | Lock token to specific model and config             |
| `live_connect_constraints.model`  | string              | —            | Model to restrict to                                |
| `live_connect_constraints.config` | object              | —            | Config restrictions (temperature, modalities, etc.) |

**Session resumption note:** Within the `expire_time` window, you can use `sessionResumption` to reconnect every ~10 minutes with the same token, even if `uses: 1`.

---

## Best Practices

1. **Set short expiration** — Use the `expire_time` parameter to minimize exposure
2. **Plan for token expiration** — Implement re-provisioning flow for expired tokens
3. **Secure your backend auth** — Ephemeral tokens are only as secure as your backend
4. **Don't use for backend-to-Gemini** — Only needed for client-side (browser/mobile) connections

## Limitations

- **Live API only** — Not compatible with standard REST API endpoints
- **v1alpha only** — Must use `v1alpha` API version
- Only adds value in client-to-server implementations

---

## Resources

- [API Reference](https://ai.google.dev/api/live#ephemeral-auth-tokens)
- [Session Resumption Guide](https://ai.google.dev/gemini-api/docs/live-session#session-resumption)
- [SDK Docs (lock_additional_fields)](https://googleapis.github.io/python-genai/genai.html#genai.types.CreateAuthTokenConfig.lock_additional_fields)
