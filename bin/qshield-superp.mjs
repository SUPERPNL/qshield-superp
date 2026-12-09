#!/usr/bin/env node
// Runs the pinned upstream qshield CLI with the Superp brand pack active.
// An explicit QSHIELD_BRAND in the environment still wins.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const qshield = require.resolve('@opensf/qshield/bin/qshield.mjs');
const brand = fileURLToPath(new URL('../brand', import.meta.url));
const { status } = spawnSync(process.execPath, [qshield, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, QSHIELD_BRAND: process.env.QSHIELD_BRAND ?? brand },
});
process.exit(status ?? 1);
