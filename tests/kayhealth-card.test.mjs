// KH-294: the /kayhealth card must not carry unproven claims, and its call to action
// must be safe while the KayHealth site address is unset.
// Run with: npm test   (node's built-in test runner; Node 22.18+ reads the .ts helper directly)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { KAYHEALTH_SITE_URL, resolveKayhealthCta } from '../lib/kayhealth.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// Everything a visitor can read on /kayhealth, plus the shared components under components/kayhealth.
// app/kayhealth/kayscribe/KayScribeContent.tsx is deliberately not listed: it is unreachable
// (the route redirects) and belongs to another product; it is tracked separately.
const files = [
  'app/kayhealth/page.tsx',
  'app/kayhealth/KayHealthContent.tsx',
  'app/kayhealth/kayscribe/page.tsx',
  'lib/kayhealth.ts',
  ...readdirSync(join(root, 'components/kayhealth')).map((f) => `components/kayhealth/${f}`),
];

// Per-file exceptions, with the reason. app/kayhealth/kayscribe/page.tsx is another product's
// metadata on a route that redirects; KH-294 removes only its HIPAA claim.
const skip = { 'app/kayhealth/kayscribe/page.tsx': ['outcome claims'] };

const banned = [
  ['HIPAA', /hipaa/i],
  ['SOC 2', /soc\s*(2|ii)\b/i],
  ['ISO certification', /\biso\s*\d{4,5}\b/i],
  ['21 CFR / Part 11', /21\s*cfr|part\s*11/i],
  ['HL7 / FHIR', /\bhl7\b|\bfhir\b/i],
  ['ABDM compliant/certified/integrated', /abdm[^.]{0,20}(compliant|certified|integrated)/i],
  ['2x', /\b2\s*x\b/i],
  ['70%', /\b70\s*%/],
  ['99.2', /99\.2/],
  ['"physician approved"', /physician[- ]approved/i],
  ['"#1"', /#\s*1\b/],
  ['"best"', /\bbest\b/i],
  ['"leading"', /\bleading\b(?!-)/i],
  ['telemedicine', /telemedicine/i],
  ['e-prescribing', /e-?prescri/i],
  ['outcome claims', /burnout|patient outcomes/i],
  ['testimonial wording', /testimonial|\btrusted by\b/i],
];

for (const file of files) {
  test(`${file} has no banned claim`, () => {
    const text = read(file);
    for (const [name, re] of banned) {
      if (skip[file]?.includes(name)) continue;
      assert.ok(!re.test(text), `${file} contains banned claim: ${name}`);
    }
  });
}

test('KayHealth card shows the status line and the one-line positioning', () => {
  const text = read('app/kayhealth/KayHealthContent.tsx');
  assert.match(text, /Now onboarding founding clinics in Lucknow/);
  assert.match(text, /The front desk for India(&apos;|')s small clinics/);
});

test('the site address is unset until the domain exists, and the CTA falls back to email', () => {
  assert.equal(KAYHEALTH_SITE_URL, '');
  const cta = resolveKayhealthCta();
  assert.match(cta.href, /^mailto:/);
  assert.equal(cta.external, false);
});

test('a real https address becomes an external link', () => {
  const cta = resolveKayhealthCta('https://kayhealth.in/');
  assert.equal(cta.href, 'https://kayhealth.in/');
  assert.equal(cta.external, true);
});

test('unusable addresses never become a link to nowhere', () => {
  for (const bad of ['', '   ', 'kayhealth.in', 'http://kayhealth.in', 'javascript:alert(1)', 'https://kayhealth.example', 'https://localhost']) {
    const cta = resolveKayhealthCta(bad);
    assert.match(cta.href, /^mailto:/, `expected fallback for ${JSON.stringify(bad)}`);
  }
});

test('the footer call-to-action band, with its unproven wording, is hidden on /kayhealth', () => {
  const text = read('components/Footer.tsx');
  assert.match(text, /hideFooterCTA = pathname === '\/contact' \|\| isKayHealth/);
});
