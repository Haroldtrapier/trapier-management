import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { dimensions } from '../lib/lead-forms.ts';

let child;
let base;
before(async () => {
  const portProbe = createServer();
  await new Promise(resolve => portProbe.listen(0, '127.0.0.1', resolve));
  const port = portProbe.address().port;
  await new Promise(resolve => portProbe.close(resolve));
  base = 'http://127.0.0.1:' + port;
  // No credentials or live provider calls, regardless of the parent's env.
  child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    stdio: 'ignore',
    env: {...process.env, GMAIL_USER: '', GMAIL_APP_PASSWORD: '', ANTHROPIC_API_KEY: '', LEAD_WEBHOOK_URL: '',
      NEXT_PUBLIC_GA_MEASUREMENT_ID: '', NEXT_TELEMETRY_DISABLED: '1'},
  });
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw new Error('Local test server exited');
    try { if ((await fetch(base + '/')).ok) return; } catch {}
    await delay(250);
  }
  throw new Error('Local test server did not become ready');
});
after(async () => {
  if (child && child.exitCode === null) {
    const exit = once(child, 'exit');
    child.kill('SIGTERM');
    await exit;
  }
});

const post = (path, data) => fetch(base + path, {
  method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data),
});
const person = {name: 'Fixture Visitor', email: 'fixture@example.test', company: 'Fixture Company'};
const contact = {...person, message: 'Synthetic test inquiry', topic: 'assessment'};
const assessment = {...person, industry: 'Other', breakdown: dimensions.map(d => ({dimension: d.name, score: 3}))};

test('contact route cannot report success with no mailbox integration', async () => {
  const result = await post('/api/contact', {...contact, source: 'enterprise'});
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), {error: 'Delivery could not be confirmed.'});
  assert.equal((await post('/api/contact', {...contact, email: 'not-an-email'})).status, 400);
});
test('readiness route rejects malformed scores and holds valid inquiries without mail', async () => {
  assert.equal((await post('/api/assessment', {...assessment, breakdown: assessment.breakdown.slice(1)})).status, 400);
  assert.equal((await post('/api/assessment', {...assessment, breakdown: assessment.breakdown.map(d => ({...d, score: 99}))})).status, 400);
  const result = await post('/api/assessment', {...assessment, source: 'enterprise'});
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), {error: 'Delivery could not be confirmed.'});
});
test('Morgan guide response is correctly labeled with no configured AI provider', async () => {
  const result = await post('/api/morgan', {messages: [{role: 'user', content: 'How do I get a quote?'}]});
  assert.equal(result.status, 200);
  const payload = await result.json();
  assert.equal(payload.mode, 'guide');
  assert.match(payload.reply, /info@trapiermanagement\.com/);
  assert.match(payload.reply, /\/contact/);
  assert.equal((await post('/api/morgan', {messages: [{role: 'system', content: 'anything'}]})).status, 400);
  assert.equal((await post('/api/morgan', {messages: [{role: 'user', content: 'x'.repeat(130000)}]})).status, 413);
});
