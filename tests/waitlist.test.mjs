// The public waitlist form: what it accepts, what it refuses, and that visitor text can never become markup.
import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, parseWaitlist, createRateLimiter } from '../lib/waitlist.ts';

const ok = (o = {}) => ({ name: 'Rafi Ahmed', email: 'Rafi@Example.com ', role: 'player', phone: '01712345678', consent: true, ...o });

test('a normal sign-up is accepted and tidied (spaces trimmed, email lower-cased)', () => {
  const r = parseWaitlist(ok({ name: '  Rafi   Ahmed ' }));
  assert.equal(r.ok, true);
  assert.deepEqual(r.value, { name: 'Rafi Ahmed', email: 'rafi@example.com', role: 'player', phone: '01712345678', consent: true });
});

test('phone is optional; role defaults to player; the three real roles work', () => {
  assert.equal(parseWaitlist(ok({ phone: '' })).value.phone, '');
  assert.equal(parseWaitlist({ name: 'A B', email: 'a@b.co', consent: true }).value.role, 'player');
  for (const role of ['player', 'owner', 'both']) assert.equal(parseWaitlist(ok({ role })).ok, true, role);
  for (const phone of ['+8801712345678', '01712-345678', '01712 345 678']) assert.equal(parseWaitlist(ok({ phone })).ok, true, phone);
});

test('names that are empty, huge or carry control characters are refused', () => {
  for (const name of ['', '   ', 'x'.repeat(101), 'Rafi\nBcc: evil@x.com', 'Rafi\u0000', 5, null, ['Rafi']]) {
    assert.equal(parseWaitlist(ok({ name })).ok, false, JSON.stringify(name));
  }
});

test('anything that is not one plain email address is refused', () => {
  for (const email of ['', 'nope', 'a@b', 'a b@c.com', 'a@b.com, evil@x.com', 'a@b.com>', '"a"@b.com', 'a@b.com\nBcc: x@y.com',
    `${'a'.repeat(65)}@b.com`, `a@${'b'.repeat(250)}.com`, 12, null, {}]) {
    assert.equal(parseWaitlist(ok({ email })).ok, false, JSON.stringify(email));
  }
});

test('unknown roles, bad phones and wrong shapes of body are refused', () => {
  for (const role of ['admin', 'PLAYER', '', 5, ['owner']]) assert.equal(parseWaitlist(ok({ role })).ok, false, JSON.stringify(role));
  for (const phone of ['abc', '12', '<script>', '0171234567801234567890', 12345678901, {}]) assert.equal(parseWaitlist(ok({ phone })).ok, false, JSON.stringify(phone));
  for (const body of [null, undefined, 'x', 7, [], [ok()]]) assert.equal(parseWaitlist(body).ok, false, JSON.stringify(body));
});

test('escapeHtml turns every character that could start markup into plain text', () => {
  assert.equal(escapeHtml('<a href="x">O\'Brien & co</a>'), '&lt;a href=&quot;x&quot;&gt;O&#39;Brien &amp; co&lt;/a&gt;');
  assert.equal(escapeHtml('Rafi Ahmed'), 'Rafi Ahmed');
  const evil = escapeHtml('"><img src=x onerror=alert(1)>');
  assert.ok(!/[<>"]/.test(evil), evil);
});

test('a name full of markup is accepted as text only: escaping it leaves nothing clickable', () => {
  const r = parseWaitlist(ok({ name: '<a href="https://evil.example">Click here to claim</a>' }));
  assert.equal(r.ok, true);
  const safe = escapeHtml(r.value.name);
  assert.ok(!safe.includes('<a') && !safe.includes('href="'), safe);
});

test('rate limiter: five tries, then refused until the window passes; each address counts alone', () => {
  let now = 1_000_000;
  const allow = createRateLimiter(5, 600_000, () => now);
  for (let i = 0; i < 5; i++) assert.equal(allow('1.1.1.1'), true, 'try ' + i);
  assert.equal(allow('1.1.1.1'), false, 'sixth try');
  assert.equal(allow('2.2.2.2'), true, 'another address is not affected');
  now += 599_000; assert.equal(allow('1.1.1.1'), false, 'still inside the window');
  now += 2_000; assert.equal(allow('1.1.1.1'), true, 'the window has passed');
});

test('ET-132: a sign-up without agreement is refused; only the boolean true counts', () => {
  const refusal = 'Please agree to the Privacy Policy so we can contact you about the launch.';
  for (const consent of [undefined, false, 'true', 'yes', 1, null, {}, []]) {
    const r = parseWaitlist(ok({ consent }));
    assert.equal(r.ok, false, JSON.stringify(consent));
    assert.equal(r.message, refusal);
  }
  const noField = ok();
  delete noField.consent;
  assert.equal(parseWaitlist(noField).ok, false, 'a missing consent field is a refusal');
  assert.equal(parseWaitlist(ok({ consent: true })).value.consent, true);
});

test('ET-132: the form has a required tickbox linked to the Privacy Policy and the button needs it', async () => {
  const fs = await import('node:fs');
  const form = fs.readFileSync(new URL('../components/Waitlist.tsx', import.meta.url), 'utf8');
  assert.match(form, /id="wl-consent"[\s\S]*?type="checkbox"[\s\S]*?required/);
  assert.match(form, /href="\/privacy"/);
  assert.match(form, /disabled=\{isSubmitting \|\| !formData\.consent\}/);
  const route = fs.readFileSync(new URL('../app/api/waitlist/route.ts', import.meta.url), 'utf8');
  assert.match(route, /Agreed to Privacy Policy and contact: yes/);
});
