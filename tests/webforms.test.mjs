import test from 'node:test';
import assert from 'node:assert/strict';
import { publicFormId, submitLead, prepareWebForm } from '../lib/form-submission.ts';

const id = '12345678-1234-4abc-8def-123456789abc';
const prepared = prepareWebForm(id, 'Website inquiry', {Name:'Tester', Email:'test@example.test', Message:'Example'});

test('Web3Forms route accepts public form IDs only', () => {
  assert.equal(publicFormId(' '+id+' '), id);
  for (const bad of ['', undefined, {}, true, 'invalid', '00000000-0000-0000-0000-000000000000', 'https://example.test/'+id])
    assert.equal(publicFormId(bad), null);
});

test('Web3Forms errors and ambiguous replies never report sent or trigger a second send', async () => {
  for (const failure of [
    () => Response.json({success:false}),
    () => Response.json({success:'true'}),
    () => Response.json({success:true}, {status:429}),
    () => new Response('not json'),
    () => { throw new Error('Network failure'); },
  ]) {
    const calls = [];
    const result = await submitLead('/api/assessment', {}, async url => {
      calls.push(url);
      return calls.length === 1 ? Response.json(prepared) : failure();
    });
    assert.equal(result, 'error');
    assert.deepEqual(calls, ['/api/assessment', 'https://api.web3forms.com/submit']);
  }
});

test('no provider request on missing details, errors or successful Gmail delivery', async () => {
  for (const [reply, status, outcome] of [
    [{success:true}, 200, 'sent'], [{}, 400, 'invalid'], [{}, 503, 'error'],
    [{...prepared, formId:'broken', success:true}, 200, 'error'],
    [{...prepared, email:''}, 200, 'error'],
  ]) {
    const calls = [];
    const result = await submitLead('/api/contact', {}, async url => {
      calls.push(url);
      return Response.json(reply, {status});
    });
    assert.equal(result, outcome);
    assert.deepEqual(calls, ['/api/contact']);
  }
});
