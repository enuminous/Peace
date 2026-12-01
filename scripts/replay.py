"""Exact synthetic enumeration; no dependencies."""
CASES = [("baseline",100,100,6283),("reciprocal",100,60,8441),("internal",80,100,10033),("combined",80,60,13279),("weaker",80,90,10777)]
for name,p,q,expected in CASES:
    count = sum(
        A < 1000 and D < 1000 and (1000-A)*(1000-D)>B*C
        for a in range(13) for d in range(13)
        for b in range(10) for c in range(10)
        for A,D,B,C in [(a*p,d*p,b*q,c*q)]
    )
    assert count == expected, (name,count,expected)
    print(name,count,16900,f"{100*count/16900:.3f}%")
