# Peace — Towards a Corrigible Civilization

**Monolithic LLC · EFMW–PEACE–001 · v1.0.0 · 2026-12-01**

An evidence-bounded research site, synthetic laboratory and proposed architecture for peaceful coordination. This is a dated research release, not a live conflict tracker, a military advisory tool, a validated predictive model, or an endorsed policy.

- [Site entry](index.html) · [GitHub Pages candidate](https://enuminous.github.io/Peace/) (deployment status must be checked)
- [Full paper](research/PAPER.md) · [original pinned publication](https://github.com/enuminous/papers/blob/dccf3a2620b088b7e68377cac9a79a183602eea2/EFMW-PEACE-001-Towards-a-Corrigible-Civilization-2026-12-01.md)
- [Protocol](docs/PROTOCOL.md) · [Evidence and privacy](docs/EVIDENCE.md) · [Claim ledger](research/CLAIMS.md)
- [Exact synthetic experiment](research/EXPERIMENT.md) · [Source and agenda registry](data/registry.json)
- [Contributing and correction process](CONTRIBUTING.md)

## Zoo audit

[PEACE-ZOO-001 — published bounded execution](audits/2026-12-01-zoo/README.md) · [46-row ledger](audits/2026-12-01-zoo/roster.csv) · [Raw results](audits/2026-12-01-zoo/results.json). 1 PASS, 2 FAIL (same underlying boundary defect), 43 UNRESOLVED. Exact synthetic sweep reproduced; interactive label defect preserved in the historical report. [R2 correction and regression](audits/2026-12-01-zoo-r2/README.md): exact decimal classification; 0/84,500 mismatches and all 23 historical counterexamples corrected in the bounded regression. No full Zoo or Lean execution claimed.

[R3 post-correction bounded Zoo rerun](audits/2026-12-01-zoo-r3/README.md): **2 PASS, 0 FAIL, 44 UNRESOLVED**. Legacy negative control reproduces 23 errors; corrected replay yields zero. TURTLE returns insufficient, not PASS. Overall disposition remains QUALIFIED. [Roster](audits/2026-12-01-zoo-r3/roster.csv) · [Results](audits/2026-12-01-zoo-r3/results.json) · [Replay](audits/2026-12-01-zoo-r3/run.cjs).

[PEACE-ZOO-SIM-001 — full-roster conditional simulation](audits/2026-12-01-zoo-sim/README.md): 52 selected operation simulations (46 main + 5 decision extensions + Pegasus), 640 matched paths, 15,360 synthetic states, 32,641 operation outputs. Harlequinn remains undefined. All empirical verdicts remain UNRESOLVED; no political or military forecasts. [Config](audits/2026-12-01-zoo-sim/config.json) · [Results](audits/2026-12-01-zoo-sim/results.json) · [Replay](audits/2026-12-01-zoo-sim/run.cjs).

## Run locally

Clone the repository and open `index.html` directly in a modern browser. No remote APIs, package installation, analytics, accounts or network calls are needed for the interactive panels. External links navigate to cited sources. Alternatively:

```sh
python3 -m http.server 8000
# open http://localhost:8000
node tests/test.js
python3 scripts/replay.py
```

Node.js 20+ and Python 3.9+ suffice for tests, with no third-party packages. The site includes region filters, two-actor trajectories, an exact five-condition replay, a synthetic evidence gate and a hypothetical peace dividend.

## Evidence and governance

The source links and dated figures are inherited from the previously published paper. Individual external claims and links were not independently revalidated for this repository release. The regional entries are a selective proposed agenda, not verified current conflict status. No field deployment, full Zoo execution, Lean verification, empirical validation or independent expert review is claimed. SAM is symbolic epistemic memory, not quantum computing. Orion conceptual origin: A. Beth Jones / TGS:ATE; this repository does not assert ownership, equity or joint authorship. No confidential evidence or personally identifying witness material should be posted.

## Hosting

The included GitHub Actions workflow tests the replay and deploys a whitelisted static site using GitHub Pages. A repository administrator may need to select **Settings → Pages → Build and deployment → Source → GitHub Actions**. A workflow file is not proof of a successful deployment.

## Reuse

No new license is asserted by this release; consult the repository owner for permission to redistribute or modify material. External sources retain their own rights.

*Coherence imposed through terror is not peace. Agreement imposed through falsehood is not truth.*
