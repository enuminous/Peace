# PEACE-SIM-001-R1 · exact exploratory replay

**Status:** synthetic; exact replay, not empirical; not preregistered; independent replication outstanding.

For x[t+1]=a*x[t]+b*y[t], y[t+1]=c*x[t]+d*y[t], nonnegative coefficients, asymptotic stability is equivalent to a<1, d<1, (1-a)(1-d)>bc. Equality is excluded. a,d in {0,.1,...,1.2}; b,c in {0,.1,...,.9}. Multipliers are illustrative. With scaled integers A=a_index*p etc and denominator 1000 the comparison is exact.

| Condition | p/100 | q/100 | Stable / 16900 |
|---|---:|---:|---:|
| Baseline | 1 | 1 | 6283 |
| Reciprocal reduction | 1 | 0.6 | 8441 |
| Internal reduction | 0.8 | 1 | 10033 |
| Combined | 0.8 | 0.6 | 13279 |
| Weaker reciprocal benefit | 0.8 | 0.9 | 10777 |

Combined condition leaves 3,621 marginal or unstable configurations. Reducing nonnegative entries cannot increase spectral radius, so the direction is a consequence of the construction, not an empirical discovery. Grid fractions are not peace probabilities.

Run `node tests/test.js` and `python3 scripts/replay.py`. The browser uses the same JavaScript functions tested by Node. Python provides a separately written exact enumeration, not independent human review.

Omissions: exogenous forcing, intentional aggression, deceptive reports, alliances, nonlinearity, delays, credible deterrence, legal/rights outcomes and reporting biases. Stable dynamics can hide harm. Next: preregister a comparative model and independently evaluate limited, lawful, non-sensitive data with domain review.