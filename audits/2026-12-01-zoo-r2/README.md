# PEACE-ZOO-001-R2 — F01 correction and regression

**Date:** 2026-12-01. **Status:** bounded numerical correction passes the exploratory regression; hosted CI and live browser deployment must be checked separately.

This is a follow-up to [the immutable original failure report](https://github.com/enuminous/Peace/blob/3e2b7d33d2c49be4d865e38623dfb5916b04bded/audits/2026-12-01-zoo/README.md). It does not modify that audit or its observed results. The original full-roster disposition remains QUALIFIED. This correction is not a new 46-animal execution, geopolitical validation, or independent audit.

## Change

The original browser label compared a floating spectral radius with 1. The plotted/displayed radius remains approximate. The classification now parses the actual decimal slider strings into integer hundredths, multiplies persistence and reciprocal coefficients exactly, and uses denominator 10,000. All integer products and determinant differences fit exactly within the JavaScript safe-integer range for the documented domain.

For a nonnegative matrix, any diagonal above the scale is divergent. Otherwise the sign of (scale-A)(scale-D)-B*C distinguishes divergent (<0), marginal (=0), convergent (>0). This also handles repeated unit eigenvalues, triangular matrices and zero multipliers. A marginal spectral radius of one is not a guarantee of bounded trajectories. Invalid decimal values and out-of-range inputs are rejected rather than silently rounded.

## Regression result

| Condition | Convergent | Marginal | Divergent | Classifier mismatches |
|---|---:|---:|---:|---:|
| baseline | 6283 | 624 | 9993 | 0 |
| reciprocal | 8441 | 402 | 8057 | 0 |
| internal | 10033 | 42 | 6825 | 0 |
| combined | 13279 | 36 | 3585 | 0 |
| weaker | 10777 | 3 | 6120 | 0 |

All 84,500 grid configurations agree with a separately written exact BigInt oracle based on the eigenvalue discriminant and trace, and with the previous stable/not-stable predicate. All five sweep counts are unchanged. All 23 previously observed display mismatches now return their correct labels, including all 12 false convergence classifications. Seventeen additional 0.01-resolution/domain boundary controls and one natural slider string control pass; twelve malformed or out-of-range inputs are rejected.

The classifier and regression functions were exercised in a JavaScript tool runtime before publication. The source is serialized from those functions; the unchanged grid methods were transcribed from the pinned target for that run. The committed test imports the actual revised model and verifies the report and site wiring. No end-to-end browser execution, hosted CI completion or independent human replication is asserted.

## Replay

```sh
node audits/2026-12-01-zoo-r2/run.cjs > /tmp/peace-r2.json
diff -u audits/2026-12-01-zoo-r2/results.json /tmp/peace-r2.json
node tests/test.js
```

The existing Pages workflow invokes tests/test.js before deployment, so the new regression is a deployment gate. Full slider combinations are not exhausted; the exact result applies to the declared decimal domain by the stated arithmetic criterion. No claims about real-world peace or new Zoo coverage follow from this correction.
