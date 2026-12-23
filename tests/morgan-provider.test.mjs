import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

// Exercise the actual Next route and Anthropic SDK against a loopback-only
// fixture. This never accesses a real account or requires payment.
test('Morgan recovers on the next question after a Claude billing error', async t => {
  const calls = [];
  const fixture = createServer(async (req, res) => {
    const parts = [];
    for await (const part of req) parts.push(part);
    const body = JSON.parse(Buffer.concat(parts).toString());
    calls.push({url: req.url, method: req.method, body});
    res.setHeader('Content-Type', 'application/json');
    if (calls.length === 1) {
      res.statusCode = 400;
      res.end(JSON.stringify({type:'error', error:{type:'invalid_request_error',message:'Your credit balance is too low.'}}));
      return;
    }
    res.end(JSON.stringify({
      type:'message', role:'assistant', id:'msg_fixture', model:body.model,
      content:[{type:'text',text:'See our capability statement at /federal.'}],
      stop_reason:'end_turn', stop_sequence:null, usage:{input_tokens:20,output_tokens:10},
    }));
  });
  fixture.listen(0, '127.0.0.1');
  await once(fixture, 'listening');
  t.after(() => { fixture.closeAllConnections(); fixture.close(); });
  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const origin = 'http://127.0.0.1:' + port;
  const app = spawn(process.execPath, ['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',String(port)], {
    stdio:'ignore',
    env: {
      PATH:process.env.PATH, NODE_ENV:'production', NEXT_TELEMETRY_DISABLED:'1',
      ANTHROPIC_BASE_URL:'http://127.0.0.1:' + fixture.address().port,
      ANTHROPIC_API_KEY:'synthetic-test-only', MORGAN_MODEL:'fixture-model',
    },
  });
  t.after(async () => {
    if (app.exitCode === null) {
      const done = once(app, 'exit');
      app.kill('SIGTERM');
      await done;
    }
  });
  for (let i = 0; i < 80; i++) {
    if (app.exitCode !== null) throw new Error('Local Morgan fixture exited');
    try { if ((await fetch(origin + '/')).ok) break; } catch {}
    await delay(250);
  }
  const ask = async content => {
    const res = await fetch(origin + '/api/morgan', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({messages:[{role:'user',content}]}),
    });
    assert.equal(res.status, 200);
    return res.json();
  };
  const guide = await ask('I scored 24/40. What should I do?');
  assert.equal(guide.mode, 'guide');
  assert.match(guide.reply, /Intermediate/);
  assert.doesNotMatch(guide.reply, /billing|credit balance|synthetic-test-only/i);
  assert.equal(calls.length, 1);
  const live = await ask('Where is your capability statement?');
  assert.deepEqual(live, {mode:'ai',reply:'See our capability statement at /federal.'});
  assert.equal(calls.length, 2);
  for (const {url,method,body} of calls) {
    assert.equal(method, 'POST');
    assert.match(url, /^\/v1\/messages(?:\?|$)/);
    assert.equal(body.model, 'fixture-model');
    assert.match(body.system, /Trapier Management LLC/);
    assert.equal(body.messages[0].role, 'user');
  }
});
