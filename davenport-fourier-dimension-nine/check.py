"""Verify the signed 44-point spectrum in dimension nine (Python 3.10+)."""
def mul(a: int, b: int) -> int:
    """F_4 in basis 1,t, t^2=t+1."""
    c = 0
    while b:
        if b & 1:
            c ^= a
        b >>= 1
        a <<= 1
        if a & 4:
            a ^= 7
    return c

lines = [{u + 4 * mul(m, u) for u in range(4)} for m in range(4)]
lines.append({4 * u for u in range(4)})
assert all(len(line) == 4 for line in lines)
assert set.union(*lines) == set(range(16))
assert all(lines[i] & lines[j] == {0} for i in range(5) for j in range(i))
a = {}
for i in range(5):
    block = [i] if i < 4 else [4 * y for y in range(1, 8)]
    for x in block:
        for z in lines[i]:
            u = x + 32 * z
            assert u not in a
            a[u] = -1 if i < 4 else 1
assert len(a) == 44 and a[0] == -1
f = [sum((-1 if (u & x).bit_count() & 1 else 1) * c
         for u, c in a.items()) % 3 for x in range(512)]
assert [x for x, v in enumerate(f) if not v] == [0]
print("44 Fourier coefficients; unique zero at 0; all 512 inputs checked")
