const WORKFLOW = 'https://api.github.com/repos/resi-org/resi-org.github.io/actions/workflows/reading-group-sync.yml/dispatches';
const READING_GROUP = 'resi-ai-safety/reading-group';
const MAX_BYTES = 256_000;

async function readBody(request) {
  if (Number(request.headers.get('content-length')) > MAX_BYTES || !request.body) return null;
  const reader = request.body.getReader();
  let length = 0;
  const chunks = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

async function validSignature(body, signature, secret) {
  if (!secret || !/^sha256=[a-f0-9]{64}$/.test(signature || '')) return false;
  const digest = Uint8Array.from(signature.slice(7).match(/../g), hex => Number.parseInt(hex, 16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('HMAC', key, digest, body);
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/reading-group' || request.method !== 'POST') {
      return new Response(null, { status: 404 });
    }
    const body = await readBody(request);
    if (!body) return new Response(null, { status: 413 });
    if (!await validSignature(body, request.headers.get('x-hub-signature-256'), env.WEBHOOK_SECRET)) {
      return new Response(null, { status: 403 });
    }
    const event = request.headers.get('x-github-event');
    if (event === 'ping') return new Response(null, { status: 204 });
    if (event !== 'deployment_status') return new Response(null, { status: 204 });

    let payload;
    try {
      payload = JSON.parse(new TextDecoder().decode(body));
    } catch {
      return new Response(null, { status: 400 });
    }
    const { deployment, deployment_status: status, repository } = payload ?? {};
    if (repository?.full_name !== READING_GROUP || deployment?.environment !== 'github-pages' ||
        deployment?.ref !== 'main' || status?.state !== 'success') {
      return new Response(null, { status: 204 });
    }
    if (!env.DISPATCH_TOKEN) return new Response(null, { status: 503 });
    try {
      const result = await fetch(WORKFLOW, {
        method: 'POST',
        headers: {
          authorization: `Bearer ${env.DISPATCH_TOKEN}`,
          'content-type': 'application/json',
          'user-agent': 'RESI reading group webhook',
          accept: 'application/vnd.github+json',
        },
        body: JSON.stringify({ ref: 'main' }),
        signal: AbortSignal.timeout(7_000),
      });
      return new Response(null, { status: result.ok ? 204 : 502 });
    } catch {
      return new Response(null, { status: 502 });
    }
  },
};
