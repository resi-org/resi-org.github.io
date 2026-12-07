import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { test } from 'node:test';
import receiver from './receiver.mjs';

const env = { WEBHOOK_SECRET: 'fixture-secret', DISPATCH_TOKEN: 'fixture-token' };
const endpoint = 'https://test.example/reading-group';
const deployment = {
  repository: { full_name: 'resi-ai-safety/reading-group' },
  deployment: { environment: 'github-pages', ref: 'main' },
  deployment_status: { state: 'success' },
};

function delivery(payload, event = 'deployment_status', secret = env.WEBHOOK_SECRET) {
  const body = JSON.stringify(payload);
  const signature = createHmac('sha256', secret).update(body).digest('hex');
  return new Request(endpoint, {
    method: 'POST',
    body,
    headers: { 'x-github-event': event, 'x-hub-signature-256': `sha256=${signature}` },
  });
}

test('a signed Pages success dispatches the single RESI workflow', async t => {
  const dispatch = t.mock.method(globalThis, 'fetch', async (url, request) => {
    assert.match(url, /\/resi-org\/resi-org\.github\.io\/actions\/workflows\/reading-group-sync\.yml\/dispatches$/);
    assert.equal(request.headers.authorization, 'Bearer fixture-token');
    assert.deepEqual(JSON.parse(request.body), { ref: 'main' });
    return new Response(null, { status: 204 });
  });

  assert.equal((await receiver.fetch(delivery(deployment), env)).status, 204);
  assert.equal(dispatch.mock.callCount(), 1);
  assert.equal((await receiver.fetch(delivery({}, 'ping'), env)).status, 204);
  assert.equal((await receiver.fetch(delivery(deployment, 'deployment_status', 'wrong-secret'), env)).status, 403);
  assert.equal((await receiver.fetch(delivery({ ...deployment, deployment_status: { state: 'failure' } }), env)).status, 204);
  assert.equal((await receiver.fetch(delivery({ ...deployment, repository: { full_name: 'other/repo' } }), env)).status, 204);
  assert.equal(dispatch.mock.callCount(), 1);
});

test('GitHub dispatch failure is reported as a failed webhook delivery', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 403 }));
  assert.equal((await receiver.fetch(delivery(deployment), env)).status, 502);
});
