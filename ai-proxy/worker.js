// AI proxy for the Invariant web app.
//
// Why this exists: Invariant is a static site, public to anyone who opens it, so an Azure
// key shipped inside it could be extracted. This Cloudflare Worker holds the Azure OpenAI
// key server-side (as a Wrangler secret) and the app calls this Worker instead of Azure
// directly. The key is NEVER in the site's HTML.
//
// Same pattern as the browser-extension ai-proxy, trimmed to one chat route.
//
// Route:
//   POST /v1/chat/completions   body: { messages, json?, temperature?, max_tokens? }
//   GET  /health
//
// Client header:
//   X-Client-Id : anonymous, browser-generated id used only for per-day rate-limiting (no PII)
//
// Privacy: the user's problem text is forwarded to Azure but NEVER logged here.

const MAX_TOKENS_CEILING = 700; // protect the credit no matter what the client asks for

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/health') return json({ ok: true }, 200, cors);
    if (request.method !== 'POST') return json({ error: { code: 'METHOD_NOT_ALLOWED' } }, 405, cors);

    if (!isAllowedOrigin(origin, env)) return json({ error: { code: 'FORBIDDEN_ORIGIN' } }, 403, cors);
    if (url.pathname !== '/v1/chat/completions') return json({ error: { code: 'NOT_FOUND' } }, 404, cors);

    const clientId = (request.headers.get('X-Client-Id') || '').slice(0, 64) || 'anon';
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const daily = parseInt(env.DAILY_CHAT || '25', 10);

    const gate = await checkAndIncrement(env, clientId, ip, daily);
    if (!gate.ok) return json({ error: { code: 'QUOTA_EXCEEDED', message: quotaMsg(daily) } }, 429, cors);

    let payload;
    try { payload = await request.json(); }
    catch { return json({ error: { code: 'BAD_JSON' } }, 400, cors); }

    return forwardChat(env, payload, cors);
  },
};

async function forwardChat(env, payload, cors) {
  const messages = payload && payload.messages;
  if (!Array.isArray(messages)) return json({ error: { code: 'NO_MESSAGES' } }, 400, cors);

  const endpoint = stripSlash(env.AZURE_ENDPOINT);
  const deployment = env.CHAT_DEPLOYMENT || 'gpt-4o';
  const apiVersion = env.AZURE_API_VERSION || '2024-10-21';
  const azureUrl = `${endpoint}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;

  const body = {
    messages,
    temperature: clampNum(payload.temperature, 0, 1, 0.5),
    max_tokens: Math.min(clampNum(payload.max_tokens, 1, 4000, 600), MAX_TOKENS_CEILING),
  };
  if (payload.json) body.response_format = { type: 'json_object' };

  if (!env.AZURE_API_KEY) return json({ error: { code: 'PROXY_MISCONFIGURED', message: 'Server key not set.' } }, 500, cors);
  let upstream;
  try {
    upstream = await fetch(azureUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': env.AZURE_API_KEY },
      body: JSON.stringify(body),
    });
  } catch (e) {
    return json({ error: { code: 'UPSTREAM_UNREACHABLE' } }, 502, cors);
  }
  const text = await upstream.text();
  return new Response(text, { status: upstream.status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

// --- Rate limiting (KV, best-effort per-day counters; fails open if KV not bound) ---
async function checkAndIncrement(env, clientId, ip, limit) {
  if (!limit || limit <= 0) return { ok: false };
  if (!env.RATE_LIMIT) return { ok: true };
  const date = new Date().toISOString().slice(0, 10);
  const ck = `q:${clientId}:${date}`;
  const ik = `ip:${ip}:${date}`;
  const ipLimit = limit * 4;
  const [cRaw, iRaw] = await Promise.all([env.RATE_LIMIT.get(ck), env.RATE_LIMIT.get(ik)]);
  const c = parseInt(cRaw || '0', 10), i = parseInt(iRaw || '0', 10);
  if (c >= limit) return { ok: false, scope: 'client' };
  if (i >= ipLimit) return { ok: false, scope: 'ip' };
  await Promise.all([
    env.RATE_LIMIT.put(ck, String(c + 1), { expirationTtl: 129600 }),
    env.RATE_LIMIT.put(ik, String(i + 1), { expirationTtl: 129600 }),
  ]);
  return { ok: true };
}

// --- CORS / origin allowlist (web origins + localhost for dev) ---
function isAllowedOrigin(origin, env) {
  if (!origin) return false;
  if (origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) return true;
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (allowed.length === 0) return false; // require explicit allowlist for non-local origins
  return allowed.includes(origin);
}
function corsHeaders(origin, env) {
  const h = {
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Client-Id',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
  if (isAllowedOrigin(origin, env)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

// --- helpers ---
function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
}
function quotaMsg(limit) {
  return `That is the ${limit} AI requests for today. The keyword matching still works without it. Try again tomorrow.`;
}
function stripSlash(s) { return (s || '').replace(/\/$/, ''); }
function clampNum(v, lo, hi, dflt) {
  const n = Number(v);
  if (!isFinite(n)) return dflt;
  return Math.max(lo, Math.min(hi, n));
}
