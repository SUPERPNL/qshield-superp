import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const wrapper = join(root, 'bin', 'qshield-superp.mjs');
const brandDir = join(root, 'brand');

function run(args, env = {}) {
  const { QSHIELD_BRAND, ...rest } = process.env;
  return spawnSync(process.execPath, [wrapper, ...args], {
    cwd: root,
    encoding: 'utf8',
    env: { ...rest, ...env },
  });
}

test('brand pack validates (qshield brand check --json)', () => {
  const r = run(['brand', 'check', 'brand', '--json']);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const out = JSON.parse(r.stdout);
  assert.equal(out.schema, 'qshield.brand-check/v1');
  assert.equal(out.ok, true);
  assert.equal(out.brand.displayName, 'Superp');
  assert.equal(out.brand.logo, true);
  assert.equal(out.brand.fonts, true);
  assert.deepEqual(out.agent.defaultRegions, ['NL', 'EU']);
});

test('sample PDF renders with the pack', () => {
  const pdf = join(mkdtempSync(join(tmpdir(), 'qshield-superp-')), 'sample.pdf');
  const r = run(['brand', 'check', 'brand', '--out', pdf]);
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.ok(existsSync(pdf) && statSync(pdf).size > 10_000, 'sample PDF missing or empty');
  assert.equal(readFileSync(pdf).subarray(0, 5).toString(), '%PDF-');
});

test('wrapper activates the bundled pack when QSHIELD_BRAND is unset', () => {
  const r = run(['brand', 'check', '--json']);
  // Without a dir argument qshield falls back to QSHIELD_BRAND, which the wrapper sets.
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.equal(JSON.parse(r.stdout).dir, brandDir);
});

test('fonts ship with their OFL licence', () => {
  for (const f of ['Raleway-Regular.ttf', 'Raleway-Bold.ttf', 'OFL.txt']) {
    assert.ok(existsSync(join(brandDir, 'fonts', f)), `missing brand/fonts/${f}`);
  }
});
