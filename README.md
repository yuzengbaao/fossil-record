# The Fossil Record — RustChain Attestation Archaeology

Interactive stratigraphy visualization of RustChain attestations since genesis.

## Bounty

- **Issue**: [#2311](https://github.com/Scottcjn/rustchain-bounties/issues/2311)
- **Reward**: 75 RTC
- **Wallet**: RTC0ce483f7be5eec8069d9f4f05a2f89c5b0ad6ac0

## Features

- 🪨 **Geological strata** view of attestation history
- 🎨 **Color-coded architectures**: 68K (amber) → G4 (copper) → POWER8 (blue) → x86 (grey)
- 📊 **Interactive timeline**: Click any point for miner details
- 🏛️ **Milestone markers**: Genesis, epoch milestones
- 📱 **Responsive design**: Works on all devices

## Architecture Layers

| Layer | Color | Era |
|-------|-------|-----|
| 68K | Dark amber | Deepest (Genesis) |
| G3/G4 | Warm copper | Early PowerPC |
| G5 | Bronze | Late PowerPC |
| SPARC | Crimson | Enterprise |
| MIPS | Jade | Embedded |
| POWER8 | Deep blue | Big iron |
| Apple Silicon | Silver | Modern ARM |
| Modern x86 | Pale grey | Recent sediment |

## Quick Start

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Tech Stack

- D3.js v7
- Pure HTML/JS (no build step)
- Mock data (pending real API)

## Data Integration

Current: Mock attestation data
Future: Connect to RustChain API `/v1/attestations/history`

## Deployment

```bash
# GitHub Pages
git push origin main
# Enable Pages in repo settings
```

## License

MIT — Part of RustChain ecosystem
