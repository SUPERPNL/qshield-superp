# qshield-superp

Superp brand pack for [QuantumShield](https://github.com/OpenSystemsFoundation/quantum-shield),
the local, read-only post-quantum readiness scanner for Salesforce orgs.

This repo holds **no QuantumShield code**. It pins the upstream CLI
(`@opensf/qshield`, exact version in `package.json`) and adds:

| Path | What |
| --- | --- |
| `brand/brand.json` | `qshield.brand/v1` pack: colours, texts, agent defaults (NL/EU, NIS2/DORA/GDPR) |
| `brand/logo.png` | "superp" wordmark, 2452 px, rendered from `brand/source/logo.svg` |
| `brand/fonts/` | Raleway Regular + Bold (`.ttf`) with the OFL licence |
| `bin/qshield-superp.mjs` | runs the pinned `qshield` with the Superp pack active |
| `test/brand.test.mjs` | brand check, sample PDF render, wrapper behaviour |

## Use

```sh
npm install                                   # or: npm install -g github:SUPERPNL/qshield-superp
npx qshield-superp skill install              # once per machine: ~/.claude/skills/quantumshield
npx qshield-superp scan -o <org-alias>        # Superp-branded report, NL/EU + NIS2/DORA/GDPR defaults
```

`qshield-superp` passes every argument through to `qshield`. It sets
`QSHIELD_BRAND` to this repo's `brand/` unless you set it yourself.

## Check the pack

```sh
npm run brand:sample      # validates and writes sample.pdf for a visual check
npm test
```

CI runs the same on every pull request and uploads `sample.pdf` as an artifact.

## Staying in sync with upstream

Upstream updates are one version bump of `@opensf/qshield`. Renovate opens a PR
per release; CI renders the sample report against the new version. Review the
sample PDF, merge.

## Open items (Superp marketing)

- **Logo:** `brand/source/logo.svg` is the wordmark from the Superp PowerPoint
  template. Replace it with the official master file when marketing provides one
  and re-export: `rsvg-convert -w 2400 brand/source/logo.svg > brand/logo.png`.
- **Navy:** the pack uses `#00343C` (PowerPoint theme, HTML house style, Word
  heading styles use `#01343D`). The `#0E2841` in the Word template is the
  Office 2023 default theme colour left in its theme, not a Superp colour.
- **Accent contrast:** white text on `#39C2DD` (the HNDL pill) is 2.1:1, below
  WCAG AA. See the PR discussion.

## Licence

See [NOTICE](NOTICE). Superp brand assets are not Apache-licensed.
