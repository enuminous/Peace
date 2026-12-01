# PEACE-ZOO-001 · Monolithic Zoo bounded execution report
**Date:** 2026-12-01 · **Target:** [Peace 425762e](https://github.com/enuminous/Peace/tree/425762e3f50daf6bde3c147b614b770474be9ad5) · **Status:** QUALIFIED — applicable defect and incomplete coverage.

This is a first-party, bounded source audit and synthetic adapter run, not an independent full Zoo build, certification, or evaluation of real geopolitical conditions. The original Peace source was not modified. The local Node runtime executed a byte-identical copy of the actual target model (Git blob `bf83d12268dfcf1f95bbf8fd6a73f2001124b4ec`), reproducing its five counts and label boundary defects. The selected Zoo definitions were directly transcribed into JavaScript and exercised in the tool runtime, not executed by Lean or the original Python pipelines. The full replay script is provided for independent checking. No invented geopolitical data or feature vectors.

## Roster and decision

| PASS | FAIL | UNRESOLVED | N/A | Determined |
|---:|---:|---:|---:|---:|
| 1 | 2 | 43 | 0 | 3/46 (6.52%) |

The fixed 46-animal roster is taken from [coverage.json at the pinned Zoo revision](https://github.com/enuminous/Monolithic-Zoo-Lean4/blob/44d9881e8878a702fdfa47da53d80436276d92a6/coverage.json). Four narrow adapters were exercised, three yield determinate bounded findings and RHINO yields a descriptive metric only. All 42 remaining main animals are not run, and five published extension decision models are explicitly unresolved. This is not a claim to cover later additions to the Zoo. The alternative limiter's published policy uses a zero-FAIL gate, at least 80% determined and at most 10% unresolved, plus mandatory obligations; these counts cannot satisfy it. **QUALIFIED** is a manual coverage disposition; the original alternative reporter was not executed. No empirical or geopolitical claim is established.

## Observed exact replay and boundary discrepancy

| Condition | Stable / 16,900 | Display mismatches | False convergent |
|---|---:|---:|---:|
| baseline | 6,283 | 12 | 12 |
| reciprocal | 8,441 | 0 | 0 |
| internal | 10,033 | 0 | 0 |
| combined | 13,279 | 8 | 0 |
| weaker | 10,777 | 3 | 0 |
| Total evaluations | 84,500 | 23 | 12 |

All 84,500 exact stability decisions agree with the independent three-way integer criterion, and all five published stable counts reproduce. The 23 discrepancies refer to the interactive floating-point label, not to the exact sweep. Eleven exactly marginal configurations are labeled Divergent; twelve are labeled Convergent. These are synthetic model cases, not observed wars or peace probabilities.

## F01 — FAIL: interactive marginal classification

The site evaluates `r2<1 ? 'Convergent' : r2>1 ? 'Divergent' : 'Marginal'` on the binary floating-point spectral radius. For the slider values a=0.2, d=0.3, b=0.7, c=0.8, both multipliers 1, the exact determinant of I−M is (1−0.2)(1−0.3)−0.7×0.8 = 0. With diagonals below 1 the exact spectral radius is 1. The actual JS function returns 0.9999999999999999; the site branch therefore labels it Convergent, although the display rounds to 1.000. A one-coordinate change from the stable anchor a=.2,d=.3,b=.7,c=.7 produces this defect. A second one-coordinate counterexample interchanges b and c.

**Recommended correction:** use integer-scaled slider coefficients to classify strictly convergent / marginal / divergent, with exact comparisons and domain checks. Keep the floating radius only as a displayed approximation. For slider step 0.01 and multipliers in hundredths, scale products by 10,000; classify using the determinant and diagonal conditions as in the replay. Re-run the complete grid and slider boundary controls after the patch. This audit intentionally leaves the original app unchanged.

## Selected Zoo operations

| Animal | Scoped result | Evidence |
|---|---|---|
| [CAT](https://github.com/enuminous/Monolithic-Zoo-Lean4/blob/44d9881e8878a702fdfa47da53d80436276d92a6/Cat.lean) | PASS | Exact penalty = ablated loss − full loss. Combined loss 3,621; remove reciprocal reduction: 6,867, penalty +3,246; remove internal reduction: 8,459, penalty +4,838. Loss is the count of unstable/marginal synthetic configurations. This is not a prospective ablation or a causal discovery. |
| [WEASEL](https://github.com/enuminous/Monolithic-Zoo-Lean4/blob/44d9881e8878a702fdfa47da53d80436276d92a6/Weasel.lean) | FAIL | Enumerate the defined grid; retain findings with at most one changed coordinate from the anchor and positive categorical severity. Two counterexamples retained. Severity=1 denotes a wrong label, not a calibrated risk score. |
| [TURTLE](https://github.com/enuminous/Monolithic-Zoo-Lean4/blob/44d9881e8878a702fdfa47da53d80436276d92a6/Turtle.lean) | FAIL | A known applicable violation vetoes support; result notSupported. All cases derive from one evidence group; this is the same F01, not a second independent defect. Score placeholder is not evaluated because the veto takes precedence. |
| [RHINO](https://github.com/enuminous/Monolithic-Zoo-Lean4/blob/44d9881e8878a702fdfa47da53d80436276d92a6/Rhino.lean) | UNRESOLVED | Retention of the number of stable grid cases under weaker reciprocal reduction = 10,777/13,279 = 0.8115821974546276. Descriptive output only. No domain invariants, real shock performance or predeclared acceptance threshold. |

The 17 rank-aggregation animals lack justified input columns. No prospective data, held-out outcomes, independent reviewers, verified rollback or empirical causal identification were established. Missing evidence is not a failed experiment and not inapplicability. See the complete [46-row ledger](roster.csv), [machine-readable scope](scope.json) and [raw results](results.json).

## Additional bounded control

All 64 Boolean assignments to the SAM gate were compared with its documented branch contract, with zero discrepancies. This is a conformance test of the typed synthetic gate, not authentication, proof of external reviewer independence, or evidence of actual compliance. Malformed/untyped inputs and browser DOM behavior were not tested.

## Replay

```sh
git clone https://github.com/enuminous/Peace.git
cd Peace
node audits/2026-12-01-zoo/run.cjs > /tmp/peace-zoo.json
diff -u audits/2026-12-01-zoo/results.json /tmp/peace-zoo.json
```

The runner reads frozen Git objects, verifies both blob hashes and executes the actual model in Node. It includes the four narrow transcriptions and preserves every observed mismatch. Original source blobs for all four Zoo modules are recorded in scope.json. The committed CI workflow is a replay request, not proof of a completed hosted run. The full committed runner has not been independently executed as a single file prior to publication; its constituent calculations were executed and checked in the local Node/tool runtimes.

## Disposition

F01 remains open. Fix exact classification, retain this dated failure, and publish a subsequent regression run. A comprehensive Zoo evaluation requires actual adapters, evidence custody, applicable outcome data, a pinned complete toolchain run, and independent reviewers. No real-world policy recommendation is validated by this audit.
