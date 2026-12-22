import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Claims that do not match the product. See ETURF_LANDING_CLAIMS_REVIEW.md.
// Pilot: manual bKash/Nagad payments, 10% commission (admin can change it),
// 24-hour cancellation rule, launch city Sylhet.
const FORBIDDEN = [
  [/rocket|roket/i, 'Rocket is not supported'],
  [/\b15% (platform )?commission|7% platform fee|\b85%/i, 'old commission figures'],
  [/256-bit|bank-grade/i, 'security claims we cannot back'],
  [/12&ndash;24 hours|50% refund|5&ndash;7 business days/i, 'refund tiers we do not offer'],
  [/Chittagong and Sylhet/i, 'Sylhet is the launch city'],
  [/payment gateways?/i, 'there is no payment gateway at the pilot'],
  [/one[- ]tap/i, 'confirmation is not one tap'],
  [/digital (entry )?pass|scan your|scan and play/i, 'there is no scannable pass; venues check in from their own app'],
  [/zero (double|conflicts)|every second/i, 'absolute booking promises we cannot guarantee'],
  [/each venue sets its own cancellation/i, 'the cancellation window is one platform rule (24 hours)'],
];

function files(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.next' || name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...files(p));
    else if (/\.(tsx?|json)$/.test(name) && !/package(-lock)?\.json$/.test(name)) out.push(p);
  }
  return out;
}

test('site copy makes no claim the product does not back', () => {
  const found = [];
  for (const dir of ['app', 'components']) {
    for (const f of files(dir)) {
      const text = readFileSync(f, 'utf8');
      for (const [re, why] of FORBIDDEN) if (re.test(text)) found.push(`${f}: ${why}`);
    }
  }
  assert.deepEqual(found, []);
});

test('the commission shown to owners is 10%', () => {
  const owners = readFileSync('components/Owners.tsx', 'utf8');
  assert.match(owners, /flat 10% commission/);
  const terms = readFileSync('app/terms/page.tsx', 'utf8');
  assert.match(terms, /currently 10%/);
});
