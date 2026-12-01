# PEACE-ZOO-001-R3 · Post-correction bounded Zoo rerun

**Date:** 2026-12-01 · **Audited revision:** [834c088](https://github.com/enuminous/Peace/tree/834c088d035efe135440ece5e4ed6ba34fd1236c) · **Disposition: QUALIFIED.**

This rerun evaluates the same four bounded Zoo kernel transcriptions used in [R1](../2026-12-01-zoo/README.md) on the corrected source, using the original revision as a negative control. The actual frozen JavaScript model bytes were retrieved from GitHub and executed in a JavaScript runtime, as was the actual R2 regression function. The UI integration was checked in source; no browser or deployed site behavior was tested. No upstream Lean runtime or full Python pipeline was executed.

## Roster

| | R1 | R3 |
|---|---:|---:|
| PASS | 1 | 2 |
| FAIL | 2 | 0 |
| UNRESOLVED | 43 | 44 |
| N/A | 0 | 0 |

No observed applicable failure remains in this narrowly scoped rerun. This is not a full Zoo pass: determined coverage is 2/46 (4.35%), below the alternative policy's 80% requirement, and 44/46 remain unresolved. The lower determined coverage is intentional: clearing TURTLE's veto reveals insufficient independent evidence instead of establishing support. The 46-row roster is retained, as are all five earlier listed extension rows in the scope file. The official alternative reporter has not been executed. No later roster additions are claimed.

## Exact replay and negative control

Both the legacy and corrected revisions were evaluated on the same 84,500 synthetic configurations each (169,000 model-revision comparisons in the R3 grid; separate R2 replay and fixtures are not counted in that total). An independent algebraic oracle uses BigInt trace/discriminant comparisons. The legacy negative control reproduced the identities and labels of all 23 historical discrepancies, including twelve false convergent labels. The corrected revision yields zero discrepancies.

| Condition | Convergent | Marginal | Divergent | Legacy errors | Corrected errors |
|---|---:|---:|---:|---:|---:|
| baseline | 6283 | 624 | 9993 | 12 | 0 |
| reciprocal | 8441 | 402 | 8057 | 0 | 0 |
| internal | 10033 | 42 | 6825 | 0 | 0 |
| combined | 13279 | 36 | 3585 | 8 | 0 |
| weaker | 10777 | 3 | 6120 | 3 | 0 |
| Total | 48813 | 1107 | 34580 | 23 | 0 |

All published synthetic sweep counts remain unchanged. The actual R2 function reproduces its recorded JSON result, including 23 corrected historical cases, 17 additional boundary controls, one natural string format check, and 12 invalid inputs rejected. The SAM gate returns its specified outputs on all 64 Boolean assignments. Neither the Boolean inputs nor the model establish actual independent review or peace.

## Selected animals

The same four operations are directly transcribed from [the previously pinned Zoo revision](https://github.com/enuminous/Monolithic-Zoo-Lean4/tree/44d9881e8878a702fdfa47da53d80436276d92a6); specific module blobs are in scope.json. These are bounded kernel applications, not full original animal pipelines or Lean execution.

| Animal | R1 → R3 | Interpretation |
|---|---|---|
| CAT | PASS → PASS | Synthetic nonconvergent-count penalties +3,246 (remove reciprocal reduction), +4,838 (remove internal reduction). |
| WEASEL | FAIL → PASS | Same one-coordinate budget, 43 anchor/neighborhood cases in the baseline grid. Legacy negative control retains two false-convergence findings; corrected model retains none. PASS means the named defect is not reproduced in the specified search; not absence of all defects. |
| TURTLE | FAIL → UNRESOLVED | Legacy veto yields notSupported; corrected no-veto input with one evidence group yields insufficient, below the default minimum of three. Repeated numerical tests from the same source do not create independent evidence groups. |
| RHINO | UNRESOLVED → UNRESOLVED | Retention 10,777/13,279 (81.1582%) is descriptive; no acceptance threshold or domain-invariant evidence. |

F01 is closed **within the bounded exact classifier regression**, with the old failure preserved. Full browser behavior, deployment of the correction, broad upstream Zoo coverage and independent scientific/empirical validation remain unresolved. No political or military prediction is established.

## Reproduce

```sh
git clone https://github.com/enuminous/Peace.git
cd Peace
node audits/2026-12-01-zoo-r3/run.cjs > /tmp/peace-zoo-r3.json
diff -u audits/2026-12-01-zoo-r3/results.json /tmp/peace-zoo-r3.json
```

The runner loads pinned Git objects and validates their blob hashes. The archived JSON results are the observed restricted-runtime run; the standalone committed runner is provided for replay and has not itself been run as a whole in hosted CI at publication. Inspect Actions for subsequent hosted results. See [raw results](results.json), [full roster](roster.csv), [scope and pins](scope.json). The existing R1 and R2 records are not modified.

**No known failure is not the same as complete assurance.**
