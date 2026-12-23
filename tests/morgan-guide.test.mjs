import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { leadSource, levelFor, MAX, topics } from '../lib/lead-forms.ts';

// Match Next's extensionless imports only for the guide's local dependencies.
const guideModule = new URL('../lib/morgan-prompt.ts', import.meta.url);
const hooks = registerHooks({
  resolve(name, context, resolve) {
    if (context.parentURL === guideModule.href && ['./site', './lead-forms'].includes(name))
      return resolve(name + '.ts', context);
    return resolve(name, context);
  },
});
const { siteGuide } = await import(guideModule);
hooks.deregister();

test('Morgan explains every possible score with the same level and percentage as the assessment', () => {
  for (let n = 0; n <= MAX; n++) {
    const pct = Math.round(n / MAX * 100);
    const expected = n + '/' + MAX + ' (' + pct + '%) is ' + levelFor(n).level;
    for (const question of [n + '/40', 'I scored ' + n, 'My score is ' + pct + '%', n + ' out of 40']) {
      const answer = siteGuide(question);
      assert.ok(answer.includes(expected), question);
      assert.ok(answer.includes('/contact?topic=assessment'));
      assert.doesNotMatch(answer, /undefined/);
    }
  }
});

test('Morgan asks for clarification on invalid totals and distinguishes assessment questions from unrelated numbers', () => {
  for (const q of ['41/40', 'My score was 25/30', 'I scored 28.5', 'score -1', 'my score was 110%'])
    assert.match(siteGuide(q), /whole numbers from 0 to 40/);
  assert.doesNotMatch(siteGuide('Is 24/7 support available?'), /whole numbers|Beginner/);
  assert.match(siteGuide('How do I get my score?'), /\/ai-maturity-assessment/);
  assert.match(siteGuide('What does my score mean?'), /\/ai-maturity-model/);
});

test('Product and capture questions point to real pages and recognized contact topics', () => {
  const answers = [
    ['What is Sturgeon AI?', '/products/sturgeon-ai'],
    ['I need a Sturgeon demo', '/contact?topic=govcon&source=sturgeon'],
    ['Free government contracting training', '/products/govcon-command-center'],
    ['What does Harpoon AI do?', '/products/harpoon-ai'],
    ['Who is Empire Build Lab for?', '/products/empire-build-lab'],
    ['How can Capture Desk help?', '/contact?topic=capture-desk&source=capture-desk'],
    ['Should we bid?', '/contact?topic=capture-desk&source=capture-desk'],
    ['We are a prime seeking a partner', '/contact?topic=teaming&source=federal'],
    ['How do I implement AI?', '/enterprise'],
    ['Where is the capability statement?', '/federal'],
    ['How do we submit a proposal?', '/government-contracting'],
  ];
  for (const [question, path] of answers) {
    assert.ok(siteGuide(question).includes(path), question);
    const { pathname, searchParams } = new URL(path, 'https://example.test');
    assert.ok(existsSync('app' + pathname + '/page.tsx'), path);
    if (searchParams.has('topic')) assert.ok(topics.some(t => t.value === searchParams.get('topic')));
    if (searchParams.has('source')) assert.ok(leadSource(searchParams.get('source')));
    if (pathname.startsWith('/products/')) assert.ok(siteGuide('Which product fits my needs?').includes(path));
  }
});

test('Morgan never implies that the chat sends email or verifies a receipt', () => {
  for (const q of ['Can you send my score?', 'Did my email get delivered?', 'Have you received my message?']) {
    assert.match(siteGuide(q), /can’t send messages or verify delivery/);
    assert.match(siteGuide(q), /info@trapiermanagement\.com/);
  }
});
