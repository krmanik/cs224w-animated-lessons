"""Works out every number used in the lessons again. Run: python tests/math/verify.py (a wrong number stops it)"""

import math, itertools
import numpy as np

ok = 0


def eq(name, got, want, tol=5e-3):
    global ok
    g, w = np.asarray(got, float), np.asarray(want, float)
    assert g.shape == w.shape and np.all(np.abs(g - w) <= tol), f"{name}: got {got}, the lesson says {want}"
    ok += 1


def adj(nodes, edges, directed=False):
    A = np.zeros((len(nodes), len(nodes)), int)
    for e in edges.split():
        a, b = nodes.index(e[0]), nodes.index(e[1])
        A[a, b] = 1
        if not directed:
            A[b, a] = 1
    return A


def dist(A):
    n = len(A)
    D = np.where(A > 0, 1, 99).astype(int)
    np.fill_diagonal(D, 0)
    for k in range(n):
        D = np.minimum(D, D[:, [k]] + D[[k], :])
    return D


# 1.3
A = adj("ABCD", "AB AC BC CD")
eq("1.3 degrees", A.sum(1), [2, 2, 3, 1])
eq("1.3 average", 2 * 4 / 4, 2)
eq("1.3 sum", A.sum(), 8)
# 2.1
A = adj("ABCDE", "AC BC BD CD DE")
D = dist(A)
eq("2.1 degrees", A.sum(1), [1, 2, 3, 3, 1])
eq("2.1 closeness sums", D.sum(1), [8, 6, 5, 5, 8])


def between(A):
    n = len(A)
    D = dist(A)
    c = np.zeros(n)
    P = lambda s, t: [
        p
        for r in range(n - 1)
        for m in itertools.permutations([x for x in range(n) if x not in (s, t)], r)
        for p in [(s, *m, t)]
        if len(p) - 1 == D[s, t] and all(A[p[i], p[i + 1]] for i in range(len(p) - 1))
    ]
    for s in range(n):
        for t in range(s + 1, n):
            ps = P(s, t)
            for v in range(n):
                if v not in (s, t):
                    c[v] += sum(v in p for p in ps) / len(ps)
    return c


eq("2.1 betweenness", between(A), [0, 0, 3, 3, 0])
w, V = np.linalg.eigh(A)
v = np.abs(V[:, -1])
v = v / v.max()
eq("2.1 eigenvector", v, [0.43, 0.87, 1, 1, 0.43])
eq("2.1 lambda", w[-1], 2.30)
eq("2.1 A c for C", (A @ np.round(v, 2))[2], 2.30, 0.001)
B = adj("vabcd", "va vb vc vd ab ac cd")
N = [1, 2, 3, 4]
eq("2.1 clustering", B[np.ix_(N, N)].sum() / 2 / 6, 0.5)


def gdv(A, v):
    n = len(A)
    N = [u for u in range(n) if A[v, u]]
    tri = sum(A[a, b] for a, b in itertools.combinations(N, 2))
    mid = len(N) * (len(N) - 1) // 2 - tri
    end = sum(1 for u in N for w in range(n) if w != v and A[u, w] and not A[v, w])
    return [len(N), mid, tri, end]


eq("2.1 GDV", gdv(adj("vxypq", "vx vy xp yq"), 0), [2, 1, 0, 2])
# 2.2
A = adj("ABCDEFGH", "AC BC BD CH DH HE")
eq("2.2 distance B H", dist(A)[1, 7], 2)
eq("2.2 distance A B", dist(A)[0, 1], 2)
eq("2.2 shared", [(A[1] & A[7]).sum(), (A[0] & A[1]).sum()], [2, 1])
eq("2.2 Jaccard A B", (A[0] & A[1]).sum() / (A[0] | A[1]).sum(), 0.5)
eq("2.2 Adamic", [1 / math.log(3), 1 / math.log(1000)], [0.91, 0.14], 0.006)
A = adj("ABCD", "AB AC BC BD")
A2 = A @ A
A3 = A2 @ A
eq("2.2 walks A D", [A[0, 3], A2[0, 3], A3[0, 3]], [0, 1, 1])
eq("2.2 A2", A2, [[2, 1, 1, 1], [1, 3, 1, 0], [1, 1, 2, 1], [1, 0, 1, 1]])
b = 0.1
S = np.linalg.inv(np.eye(4) - b * A) - np.eye(4)
eq("2.2 Katz", S[0, 3], 0.0115, 6e-5)
eq("2.2 A3", A3, [[2, 4, 3, 1], [4, 2, 4, 3], [3, 4, 2, 1], [1, 3, 1, 0]])
eq("2.2 Katz first terms", b**2 * 1 + b**3 * 1, 0.011, 1e-9)


# 2.3
def g3(A):
    c = [0] * 4
    for t in itertools.combinations(range(len(A)), 3):
        c[3 - A[np.ix_(t, t)].sum() // 2] += 1
    return c


eq("2.3 graphlets", g3(adj("ABCDE", "AB AC BC CD DE")), [1, 3, 6, 0])
eq(
    "2.3 bag",
    [
        np.bincount(adj("ABCD", "AB AC BC CD").sum(1), minlength=4)[1:],
        np.bincount(adj("ABCD", "AB BC CD DA AC").sum(1), minlength=4)[1:],
    ],
    [[1, 2, 1], [0, 2, 2]],
)


def wl(Gs, K):
    tab = {}
    col = [[1] * len(A) for A in Gs]
    hist = [[c[:] for c in col]]
    for _ in range(K):
        new = []
        for A, c in zip(Gs, col):
            new.append([(c[i], tuple(sorted(c[j] for j in range(len(A)) if A[i, j]))) for i in range(len(A))])
        for s in sorted({x for l in new for x in l}, key=lambda s: (len(s[1]), s)):
            tab.setdefault(s, len(tab) + 2)
        col = [[tab[s] for s in l] for l in new]
        hist.append([c[:] for c in col])
    return hist


h = wl([adj("ABCD", "AB AC BC CD"), adj("ABCD", "AB BC CD DA")], 2)
eq("2.3 WL round 1", h[1], [[3, 3, 4, 2], [3, 3, 3, 3]])
cnt = lambda l, k: sum(x == k for r in l for x in r)
eq("2.3 WL kernel", sum(cnt([r[0] for r in h[:2]], k) * cnt([r[1] for r in h[:2]], k) for k in range(1, 9)), 24)
eq("2.3 nothing shared in round 2", len(set(h[2][0]) & set(h[2][1])), 0)
# 3.1 to 3.3
za, zb, zc = np.array([0.9, 0.2]), np.array([0.8, 0.1]), np.array([0.1, 0.9])
eq("3.1 dot products", [za @ zb, za @ zc], [0.74, 0.27], 1e-9)
sm = lambda x: np.exp(x) / np.exp(x).sum()
eq("3.2 softmax", sm(np.array([2, 1, 0.0])), [0.67, 0.24, 0.09])
eq("3.2 exp", np.exp([2, 1, 0]), [7.4, 2.7, 1], 0.02)
eq("3.2 exp sum", np.exp([2, 1, 0]).sum(), 11.1, 0.02)
eq("3.2 node2vec p=4 q=2", np.array([1 / 4, 1, 1 / 2, 1 / 2]) / 2.25, [0.11, 0.44, 0.22, 0.22])
sg = lambda x: 1 / (1 + np.exp(-x))
eq("3.2 sigmoid", sg(np.array([3, 0, -3])), [0.95, 0.5, 0.05])


def bell(n):
    r = [1]
    for _ in range(n - 1):
        q = [r[-1]]
        for x in r:
            q.append(q[-1] + x)
        r = q
    return r[-1]


eq("3.3 walk patterns", [bell(3), bell(7)], [5, 877])
eq("3.3 walks needed", 2 / 0.1**2 * (877 * math.log(2) - math.log(0.01)) / 122500, 1, 1e-4)
# 4.2 to 4.4  (pages News, Blog, Shop)
M = np.array([[0, 0, 1], [0.5, 0, 0], [0.5, 1, 0]])
r = np.ones(3) / 3
R = [r]
for _ in range(60):
    R.append(M @ R[-1])
eq("4.2 rounds", R[1:4], [[0.333, 0.167, 0.5], [0.5, 0.167, 0.333], [0.333, 0.25, 0.417]], 6e-4)
eq("4.2 limit", R[-1], [0.4, 0.2, 0.4])
De = M.copy()
De[:, 2] = 0
r = np.ones(3) / 3
d1 = De @ r
d2 = De @ d1
d3 = De @ d2
eq("4.2 dead end totals", [d1.sum(), d2.sum(), d3.sum()], [0.667, 0.167, 0], 6e-4)
eq("4.2 dead end", [d1, d2], [[0, 0.167, 0.5], [0, 0, 0.167]], 6e-4)
Sp = M.copy()
Sp[:, 2] = [0, 0, 1]
s1 = Sp @ r
s2 = Sp @ s1
eq("4.2 trap", [s1, s2], [[0, 0.167, 0.833], [0, 0, 1]], 6e-4)
x = r
for _ in range(400):
    x = 0.8 * Sp @ x + 0.2 / 3
eq("4.2 with jumps", x, [0.07, 0.09, 0.84])
eq("4.2 Blog by hand", 0.8 * 0.0667 / 2 + 0.2 / 3, 0.093, 6e-4)
eq("4.2 clicks per jump", 1 / (1 - 0.8), 5)
I = "QPRT"
U = ["QP", "QP", "PR", "RT"]
W = np.zeros((4, 4))
for a in I:
    us = [u for u in U if a in u]
    for u in us:
        for c in u:
            W[I.index(c), I.index(a)] += 1 / len(us) / 2
q = np.array([1.0, 0, 0, 0])
x = q
for _ in range(400):
    x = 0.5 * W @ x + 0.5 * W @ q
eq("4.3 visits", x, [0.44, 0.49, 0.06, 0.01])
Z = np.array([[0.77, 0.77, 0.90, 0.42], [0.21, 0.21, -0.14, -0.45]])
G = Z.T @ Z
eq("4.4 dot products", [G[0, 1], G[0, 2], G[2, 3], G[0, 3]], [0.64, 0.66, 0.44, 0.23])
A = adj("ABCD", "AB AC BC CD")
w, V = np.linalg.eigh(A)
B2 = (V[:, 2:] * np.maximum(w[2:], 0)) @ V[:, 2:].T
eq("4.4 best two numbers", B2, G, 0.011)
# 5.2: averaging neighbors. known: 1,2 -> 0 and 6,7 -> 1
nb = {3: [1, 2, 4], 4: [3, 5, 6], 5: [4, 6, 7]}
p = {1: 0, 2: 0, 6: 1, 7: 1, 3: 0.5, 4: 0.5, 5: 0.5}
hist = []
for _ in range(60):
    for v in (3, 4, 5):
        p[v] = sum(p[u] for u in nb[v]) / len(nb[v])
    hist.append([p[3], p[4], p[5]])
eq("5.2 round 1", hist[0], [0.17, 0.56, 0.85])
eq("5.2 round 2", hist[1], [0.19, 0.68, 0.89])
eq("5.2 settled", hist[-1], [0.24, 0.71, 0.90])
# 5.3
psi = np.array([[0.8, 0.2], [0.2, 0.8]])
m1 = psi.T @ [0.7, 0.3]
m2 = psi.T @ [0.9, 0.1]
eq("5.3 messages", [m1, m2], [[0.62, 0.38], [0.74, 0.26]], 1e-9)
b = 0.5 * m1 * m2
eq("5.3 products", b, [0.229, 0.049], 6e-4)
eq("5.3 belief", b / b.sum(), [0.82, 0.18])
# 6.2
eq("6.2 cross entropy", [-math.log(0.4), -math.log(0.9), -math.log(0.1)], [0.92, 0.11, 2.30])
w = 1.0
seq = [w]
L = []
for _ in range(3):
    L.append((6 - 2 * w) ** 2)
    w = w - 0.1 * (-2 * 2 * (6 - 2 * w))
    seq.append(w)
eq("6.2 descent", seq[:3], [1, 2.6, 2.92], 1e-9)
eq("6.2 losses", L, [16, 0.64, 0.0256], 1e-9)
eq("6.2 layer", np.maximum(np.array([[1, -1], [2, 1]]) @ [1, 2], 0), [0, 4])
eq("6.2 raw", np.array([[1, -1], [2, 1]]) @ [1, 2], [-1, 4])
# 6.3
av = np.mean([[1, 0], [3, 2], [2, 4]], 0)
eq("6.3 average", av, [2, 2])
h = 0.5 * av + np.array([2, -2])
eq("6.3 layer", [h, np.maximum(h, 0)], [[3, -1], [3, 0]])
# 7.2
sm = lambda x: np.exp(x) / np.exp(x).sum()
eq("7.2 softmax", sm(np.array([2.0, 1, 0])), [0.67, 0.24, 0.09])
eq("7.2 unit length", np.array([3, 4]) / 5, [0.6, 0.8])
eq("7.2 mix", 0.5 * np.array([2, 4]).mean() + 0, 1.5)
x = np.array([2.0, 4, 6])
eq("7.2 batch norm", [x.mean(), x.std(), *((x - x.mean()) / x.std())], [4, 1.63, -1.22, 0, 1.22])
eq("7.2 GCN average", np.mean([[2, 0], [0, 2], [4, 1]], 0), [2, 1])
# 7.3: averaging with yourself, again and again, on two triangles joined by one edge
Es = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4), (3, 5), (4, 5)]
A = np.eye(6)
for i, j in Es:
    A[i, j] = A[j, i] = 1
A /= A.sum(1, keepdims=True)
x0 = np.array([1, 1, 1, 0, 0, 0.0])
sp = lambda k: np.ptp(np.linalg.matrix_power(A, k) @ x0)
eq("7.3 spread", [sp(0), sp(1), sp(3), sp(20)], [1, 1, 0.72, 0.06])
eq("7.3 paths", 2**3, 8)
# 8.1
A2 = np.zeros((6, 6))
for i, j in [(0, 3), (0, 4), (1, 4), (2, 5), (1, 5)]:
    A2[i, j] = A2[j, i] = 1
print("  8.1 A^2 author-author", (A2 @ A2)[:3, :3].astype(int).tolist())
# 8.2
eq("8.2 sums", [sum([-1, -2, 0, 1, 2]), sum([-10, -20, 0, 10, 20])], [0, 0])
r = lambda *v: max(0, sum(v))
eq("8.2 step by step", [r(r(-1, -2), r(0, 1, 2)), r(r(-10, -20), r(0, 10, 20))], [3, 30])
eq("8.2 squared error", sum((a - b) ** 2 for a, b in zip([1.4, 2.3, 1.0, 0.5, 0.6], [0.9, 2.8, 2.0, 0.3, 0.8])), 1.58)
TP, FN, FP, TN = 8, 2, 4, 86
P, R = TP / (TP + FP), TP / (TP + FN)
eq("8.2 accuracy, precision, recall, F1", [(TP + TN) / 100, P, R, 2 * P * R / (P + R)], [0.94, 0.67, 0.8, 0.73])
eq("8.2 dot product", np.dot([1, 2], [2, 1]), 4)
# 9
Y, B = [1, 0], [0, 1]
m1, m2 = np.array([Y, B]), np.array([Y, Y, B, B])
eq("9.1 average cannot tell", m1.mean(0), m2.mean(0))
eq("9.1 maximum cannot tell", m1.max(0), m2.max(0))
eq("9.2 sums differ", [m1.sum(0), m2.sum(0)], [[1, 1], [2, 2]])
eq("9.2 GIN sum", 1.5 * np.array([2, 0]) + np.array([[1, 0], [0, 1], [1, 1]]).sum(0), [5, 2])
# 10.1: 100 relations, width 100, 2 layers. all / 10 blocks / 10 shared tables
eq(
    "10.1 numbers to learn",
    [100 * 100, 100 * 100 * 100, 10 * 10 * 10, 10 * 10 * 10 * 100, 10 * 100 * 100 + 10 * 100],
    [10_000, 1_000_000, 1000, 100_000, 101_000],
)
eq("10.1 average per relation", [np.mean([2, 4]), np.mean([6]), 0.5 * 3 + 1 * 6 + 1], [3, 6, 8.5])
eq("10.1 reciprocal rank", 1 / 2, 0.5)
# 10.3
h, r = np.array([1, 2]), np.array([2, 1])
eq("10.3 TransE", [-np.linalg.norm(h + r - [3, 3]), -np.linalg.norm(h + r - [1, 4])], [0, -2.24])
f = lambda h, r, t: (np.array(h) * r * t).sum()
eq("10.3 DistMult", [f([1, 2], [2, 1], [3, 1]), f([3, 1], [2, 1], [1, 2])], [8, 8])
c = lambda h, r, t: (np.array(h) * r * np.conj(t)).sum().real
eq("10.3 ComplEx", [c([1], [1j], [1j]), c([1j], [1j], [1])], [1, -1])
# 11
eq("11.1 branching", 100**3, 1_000_000)
eq("11.2 two hops", np.array([1, 1]) + [3, 2] + [2, -1], [6, 2])
cen, off = np.array([4, 3]), np.array([2, 1])
eq("11.3 edges", [cen - off, cen + off], [[2, 2], [6, 4]])


def box(v, al=0.2):
    v = np.array(v)
    lo, hi = cen - off, cen + off
    out = np.maximum(v - hi, 0).sum() + np.maximum(lo - v, 0).sum()
    inn = np.abs(cen - np.clip(v, lo, hi)).sum()
    return [out, inn, out + al * inn]


eq("11.3 inside point", box([5, 3]), [0, 1, 0.2])
eq("11.3 outside point", box([8, 3]), [2, 2, 2.4])
eq("11.3 move a box", [np.array([1, 2]) + [3, 1], np.array([0, 0]) + [2, 1]], [[4, 3], [2, 1]])
eq("11.3 smaller overlap", np.minimum([2, 3], [3, 1]), [2, 1])
# 12
eq("12.1 star counts", math.comb(10, 3), 120)
eq("12.1 Z", (40 - 10) / 5, 6)
eq("12.1 profile", np.array([6, 0, -8]) / np.linalg.norm([6, 0, -8]), [0.6, 0, -0.8])
from itertools import combinations

Sq = {frozenset(e) for e in [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2)]}
eq("12.1 four people, 5 of 6 links", [len(Sq), math.comb(4, 2)], [5, 6])
E12 = lambda q, t: (np.maximum(0, np.array(q) - t) ** 2).sum()
eq("12.2 violation", [E12([1, 2], [3, 3]), E12([2, 4], [3, 3])], [0, 1])
# 13
eq("13.1 overlap", len({"a", "b"}) / len({"a", "b", "c", "d"}), 0.5)
A13 = np.zeros((6, 6))
for i, j in [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4), (3, 5), (4, 5)]:
    A13[i, j] = A13[j, i] = 1
k = A13.sum(1)
m2 = A13.sum()


def Q(c):
    return sum((A13[i, j] - k[i] * k[j] / m2) for i in range(6) for j in range(6) if c[i] == c[j]) / m2


eq("13.2 expected edges", [k[2] * k[3] / m2, k[0] * k[1] / m2], [0.64, 0.29])
eq("13.2 Q", [Q([0, 0, 0, 1, 1, 1]), Q([0] * 6), Q([0, 1, 0, 1, 0, 1])], [0.36, 0, -0.22], 6e-3)
eq("13.3 one community", 6 / 14 - (7 / 14) ** 2, 0.18)
eq("13.3 first move", Q([0, 0, 2, 3, 4, 5]) - Q(range(6)), 0.10)
eq("13.3 start", Q(range(6)), -0.17)
eq("13.3 weak move", Q([0, 1, 2, 2, 4, 5]) - Q(range(6)), 0.05)
eq("13.3 formula for one node into another", 2 / 14 - 2 * 2 * 2 / 14**2, 0.10)
eq("13.4 two chances", 1 - (1 - 0.3) * (1 - 0.4), 0.58)
Fu, Fv, Fw = [0, 1.2, 0, 0.2], [0.5, 0, 0, 0.8], [0, 1.8, 1, 0]
eq("13.4 dot products", [np.dot(Fu, Fv), np.dot(Fu, Fw), np.dot(Fv, Fw)], [0.16, 2.16, 0], 1e-9)
eq("13.4 chances", [1 - math.exp(-0.16), 1 - math.exp(-2.16), 0], [0.15, 0.88, 0])
# 14
B14 = lambda n, p, k: math.comb(n - 1, k) * p**k * (1 - p) ** (n - 1 - k)
eq("14.2 ten nodes, one in six", [B14(10, 1 / 6, k) for k in range(5)], [0.19, 0.35, 0.28, 0.13, 0.04])
eq("14.2 average", 9 / 6, 1.5)
eq("14.2 clustering of a chat-sized random graph", 14.4 / 180e6 * 1e8, 8.0, 0.05)
eq("14.2 path", math.log(180e6) / math.log(14.4), 7.1, 0.06)
deg = [3, 2, 2, 1]
eq("14.1 degree shares", [deg.count(1) / 4, deg.count(2) / 4, deg.count(3) / 4], [0.25, 0.5, 0.25])
eq("14.1 distance", np.mean([1, 1, 1, 1, 2, 2]), 1.33)
eq("14.1 clustering", [2 * 1 / (3 * 2), 1, 1], [0.33, 1, 1])
ring = lambda k: 3 * (k - 2) / (4 * (k - 1))
eq("14.3 ring clustering", ring(4), 0.5, 1e-9)
T = np.array([[0.5, 0.2], [0.1, 0.3]])
T2 = np.kron(T, T)
eq(
    "14.4 second power",
    T2,
    [[0.25, 0.1, 0.1, 0.04], [0.05, 0.15, 0.02, 0.06], [0.05, 0.02, 0.15, 0.06], [0.01, 0.03, 0.03, 0.09]],
    1e-9,
)
eq("14.4 share per quarter", T / T.sum(), [[0.45, 0.18], [0.09, 0.27]])
K = np.array([[1, 1, 0], [1, 1, 1], [0, 1, 1]])
eq("14.4 growth", [3**2, 3**4, np.kron(K, K).sum()], [9, 81, 49])
# 15
eq("15.1 chain rule", 0.9 * 0.5 * 0.8, 0.36)
eq("15.2 losses", [-math.log(0.9), -math.log(1 - 0.4), -math.log(0.6)], [0.11, 0.51, 0.51])
eq("15.2 five nodes", [sum(range(5)), math.factorial(5)], [10, 120])
# 16
ring = lambda n: np.array([[1 if (i - j) % n in (1, n - 1) else 0 for j in range(n)] for i in range(n)])
W = lambda n: [int(np.linalg.matrix_power(ring(n), k)[0, 0]) for k in range(4)]
eq("16.3 closed walks", [W(3), W(4)], [[1, 0, 2, 2], [1, 0, 2, 0]])
eq("16.3 ring of six", [int(np.linalg.matrix_power(ring(6), k)[0, 0]) for k in range(4)], [1, 0, 2, 0])


def dist(E, n, s):
    D = {x: 0 for x in s}
    q = list(s)
    while q:
        x = q.pop(0)
        for a, b in E:
            for u, v in ((a, b), (b, a)):
                if u == x and v not in D:
                    D[v] = D[x] + 1
                    q.append(v)
    return [D[i] for i in range(n)]


E16 = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 0)]  # ring A B C D E F
eq("16.2 one anchor F", dist(E16, 6, [5]), [1, 2, 3, 2, 1, 0])
eq("16.2 anchor A", dist(E16, 6, [0]), [0, 1, 2, 3, 2, 1])
eq("16.2 anchor set F and A", dist(E16, 6, [5, 0]), [0, 1, 2, 2, 1, 0])
eq("16.4 margin", [math.log(0.05) - math.log(0.9), math.log(0.8) - math.log(0.1)], [-2.89, 2.08])
# 17
eq("17.1 epochs and memory", [180e6 * 100 * 4 / 1e9], [72])
eq("17.2 tree sizes", [100**3, 10**3, 2 * 2], [1_000_000, 1000, 4])
eq("17.3 work", [1000 * 50**3, 1000 * 3 * 100], [125_000_000, 300_000])
eq("17.3 inside edges", [2 * 3 * 7], [42])
A17 = np.array([[1, 1, 0], [1, 1, 1], [0, 1, 1.0]])
A17 /= A17.sum(1, keepdims=True)
x = np.array([6.0, 0, 0])
eq("17.4 averaging", [A17 @ x, A17 @ A17 @ x], [[3, 2, 0], [2.5, 1.67, 1]])
# 19
eq("19.1 gains", [74.2 - 67.0, 72.2 - 68.9, 70.3 - 68.3], [7.2, 3.3, 2.0])
eq("19.2 tree level 10 and flat circle", [2**10, 2 * math.pi * 10], [1024, 62.83])
eq("19.2 disk distances", [math.log((1 + r) / (1 - r)) for r in (0, 0.5, 0.9, 0.99)], [0, 1.10, 2.94, 5.29])
tau = lambda a, b: (lambda c: c / 10)(
    sum((1 if (a[i] - a[j]) * (b[i] - b[j]) > 0 else -1) for i in range(5) for j in range(i))
)
eq("19.3 rank agreement", [tau([1, 2, 3, 4, 5], [1, 3, 2, 4, 5]), tau([1, 2, 3, 4, 5], [5, 1, 4, 3, 2])], [0.8, -0.4])
eq("19.3 runs", [315000 * 32], [10_080_000])
# numbers added with the fuller explanations
Zt = np.array([[0.9, 0.8, 0.6, 0.2, 0.1], [0.2, 0.1, 0.3, 0.8, 0.9], [0.7, 0.8, 0.6, -0.3, -0.4]])
eq("3.1 the lookup takes out Ben's column", Zt @ np.eye(5)[1], [0.8, 0.1, 0.8])
eq("3.1 size of the table", 1_000_000 * 100, 100_000_000)
bell = [1]
for n in range(7):
    bell.append(sum(math.comb(n, k) * bell[k] for k in range(n + 1)))
eq("3.3 anonymous walks with 3 and 7 stops", [bell[3], bell[7]], [5, 877])
lg = 877 * math.log(2)  # 2^877 - 2 is as good as 2^877
eq("3.3 parts of the walk formula", [lg, -math.log(0.01)], [607.9, 4.6], 0.05)
eq("3.3 how many walks", 2 / 0.1**2 * (lg - math.log(0.01)), 122_500, 5)
MT = np.array([[0, 0, 0], [0.5, 0, 0], [0.5, 1, 1]])
GT = 0.8 * MT + 0.2 / 3
eq("4.2 Google matrix with a trap", GT, [[0.067, 0.067, 0.067], [0.467, 0.067, 0.067], [0.467, 0.867, 0.867]], 1e-3)
eq("4.2 its columns add up to one", GT.sum(0), [1, 1, 1], 1e-9)
r = np.ones(3) / 3
for _ in range(100):
    r = GT @ r
eq("4.2 where it settles", r, [0.07, 0.09, 0.84])
eq("4.1 r is an eigenvector with eigenvalue one", np.array([[0, 0, 1], [0.5, 0, 0], [0.5, 1, 0]]) @ [0.4, 0.2, 0.4], [0.4, 0.2, 0.4], 1e-9)
# the DeepWalk matrix in entries: log(vol(G) mean_r (D^-1 A)^r D^-1) - log b is symmetric
A4 = adj("ABCD", "AB AC BC CD")
Di = np.diag(1 / A4.sum(1))
MW = A4.sum() * sum(np.linalg.matrix_power(Di @ A4, k) for k in (1, 2, 3)) / 3 @ Di
eq("4.4 the DeepWalk matrix is symmetric", MW - MW.T, np.zeros((4, 4)), 1e-9)
eq("5.2 weighted average", [(3 * 1 + 1 * 0) / 4, (1 + 0) / 2], [0.75, 0.5])
eq("6.2 squared error", (5 - 3) ** 2, 4)
eq("6.3 orders of ten nodes", math.factorial(10), 3_628_800)
Ag, Xg = A4.astype(float), np.array([[1, 2], [0, 1], [3, 1], [2, 2.0]])
Pm = np.eye(4)[[2, 0, 3, 1]]
layer = lambda A, X: np.maximum(0, np.diag(1 / A.sum(1)) @ A @ X @ [[1, -1], [0.5, 2]] + X @ [[0.3, 1], [1, -1]])
eq("6.3 equivariance of a layer", layer(Pm @ Ag @ Pm.T, Pm @ Xg), Pm @ layer(Ag, Xg), 1e-9)
eq("6.3 invariance of the sum", layer(Pm @ Ag @ Pm.T, Pm @ Xg).sum(0), layer(Ag, Xg).sum(0), 1e-9)
ms = np.array([[1, 3], [4, 0], [1, 3]])
eq("7.2 mean and max of three messages", [ms.mean(0), ms.max(0)], [[2, 2], [4, 3]])
yt, yh = np.array([1.4, 2.3, 1, 0.5, 0.6]), np.array([0.9, 2.8, 2, 0.3, 0.8])
eq("8.2 absolute errors", np.abs(yt - yh), [0.5, 0.5, 1, 0.2, 0.2])
eq("8.2 MAE and RMSE", [np.abs(yt - yh).mean(), math.sqrt(((yt - yh) ** 2).mean())], [0.48, 0.56])
eq("8.2 one point of the ROC curve", [8 / 10, 4 / 90, 0.044**0.0715], [0.8, 0.04, 0.8])
eq("9.2 sum, average and maximum", [len({(1, 1), (2, 2)}), len({(0.5, 0.5)}), len({(1, 1)})], [2, 1, 1])
eq("10.1 reciprocal rank", 1 / 2, 0.5)
eq("10.3 margin loss", [max(0, 1 + 0.5 - 2), max(0, 1 + 0.5 - 0.8)], [0, 0.7])
turn = lambda a: np.exp(1j * math.radians(a))
eq("10.3 RotatE: half a turn twice", [(turn(180) ** 2).real, (turn(180) ** 2).imag], [1, 0], 1e-9)
eq("10.3 RotatE: two turns are one", abs(turn(50) * turn(70) - turn(120)), 0, 1e-9)
G13 = adj("123456", "12 13 23 34 45 46 56")
k13, m13 = G13.sum(1), G13.sum() // 2
eq("13.2 expected edges, all pairs", sum(k13[i] * k13[j] for i in range(6) for j in range(6)) / (2 * m13) / 2, 7, 1e-9)


def modularity(g):
    return sum((G13[i, j] - k13[i] * k13[j] / 14) for i in range(6) for j in range(6) if g[i] == g[j]) / 14


eq("13.3 gain of node 1 joining 2, by the formula", 1 / 7 - 2 * 2 * 2 / 14**2, 0.10)
eq("13.3 the same gain, from Q itself", modularity([1, 1, 2, 3, 4, 5]) - modularity([0, 1, 2, 3, 4, 5]), 1 / 7 - 8 / 196, 1e-9)
eq("13.3 rounded steps", [1 / 7, 8 / 196], [0.14, 0.04])
eq("14.2 people after each step", [14**i for i in range(1, 8)], [14, 196, 2744, 38416, 537824, 7529536, 105413504])
eq("14.2 ten times bigger needs less than one step", [math.log(10) / math.log(14)], [0.87])
eq("14.2 clustering of the coin flip graph", 14 / 180e6 * 1e8, 7.8, 0.05)
print(ok, "checks passed")
