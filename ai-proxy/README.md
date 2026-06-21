# Invariant AI proxy (Cloudflare Worker)

Holds the Azure OpenAI key server-side so it is never in the public site. Same pattern as
`Projects/browser-extensions/ai-proxy`, trimmed to one chat route. The app calls this Worker;
the Worker injects the key and forwards to Azure.

## Fastest: one script (recommended)

`wrangler` is already installed. From this folder (`Projects/invariant/ai-proxy/`), in your own
Terminal (it needs an interactive shell for the Cloudflare login):

```bash
bash setup-proxy.sh
```

It opens a browser to log in to Cloudflare (approve it), creates the KV namespace, prompts you to
paste your Resource 1 Azure key (stored only as a Wrangler secret), deploys, and prints the Worker
URL. Paste that URL into the app's gear and you are done.

To let Claude run it for you instead, create a Cloudflare API token (dashboard → My Profile → API
Tokens → "Edit Cloudflare Workers" template), and Claude can run
`CLOUDFLARE_API_TOKEN=<token> AZURE_KEY=<key> bash setup-proxy.sh` non-interactively. Revoke the
token afterwards.

## Manual steps (what the script does)

From this folder (`Projects/invariant/ai-proxy/`):

```bash
npm i -g wrangler            # if not already installed
wrangler login              # personal Cloudflare account

# 1. Rate-limit store (so one visitor can't burn your credit)
wrangler kv namespace create RATE_LIMIT
#   copy the printed id into wrangler.toml -> kv_namespaces, and uncomment that line

# 2. Lock it to your hosted site origin(s). No trailing slash.
#   Edit wrangler.toml -> ALLOWED_ORIGINS, e.g.
#   ALLOWED_ORIGINS = "https://invariant.z20.web.core.windows.net"

# 3. The secret key. NEVER goes in any file. Paste the Resource 1 key at the prompt.
wrangler secret put AZURE_API_KEY

# 4. Ship it
wrangler deploy
```

`wrangler deploy` prints a URL like `https://invariant-ai.<you>.workers.dev`.

## Point the app at it

Open Invariant, click the gear (top right), paste the Worker URL, Save. That URL is stored in
your browser's localStorage only (it is not a secret). Done: the command bar now falls back to
real AI matching when keywords miss, and every result gets a "Tailor to my words" button.

For local testing, `http://localhost` and `http://127.0.0.1` origins are always allowed, so you
can point the gear at the Worker URL while running the site from `python3 -m http.server`.

## Guardrails

- **Key**: only ever a Wrangler secret. Not in `wrangler.toml`, not in the site.
- **Origin allowlist**: non-local origins must be listed in `ALLOWED_ORIGINS` or the Worker returns 403.
- **Daily cap**: `DAILY_CHAT` (default 25) per anonymous client id, 4x that per IP. A `429` is handled gracefully in the app.
- **Token ceiling**: the Worker caps `max_tokens` at 700 regardless of what the client asks.
- **Cost backstop**: set an Azure Cost Management budget alert on the subscription, same as the extensions runbook.

## Endpoints

- `POST /v1/chat/completions` — body `{ messages, json?, temperature?, max_tokens? }`, header `X-Client-Id`.
- `GET /health` — `{ ok: true }`.
