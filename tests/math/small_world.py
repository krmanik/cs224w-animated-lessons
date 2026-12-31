"""The small-world curve in lesson 14.3: 400 nodes, 10 neighbours each, average of 5 runs."""
import random, collections


def ws(n, k, p, seed):
    R = random.Random(seed)
    A = [set() for _ in range(n)]
    for i in range(n):
        for d in range(1, k // 2 + 1):
            A[i].add((i + d) % n)
            A[(i + d) % n].add(i)
    for d in range(1, k // 2 + 1):
        for i in range(n):
            j = (i + d) % n
            if R.random() < p and j in A[i]:
                c = [x for x in range(n) if x != i and x not in A[i]]
                w = R.choice(c)
                A[i].discard(j)
                A[j].discard(i)
                A[i].add(w)
                A[w].add(i)
    return A


def C(A):
    t = 0
    for v in A:
        v = list(v)
        k = len(v)
        if k > 1:
            t += sum(1 for i in range(k) for j in range(i) if v[j] in A[v[i]]) * 2 / (k * (k - 1))
    return t / len(A)


def L(A):
    s = c = 0
    for u in range(0, len(A), 4):
        D = {u: 0}
        q = collections.deque([u])
        while q:
            x = q.popleft()
            for y in A[x]:
                if y not in D:
                    D[y] = D[x] + 1
                    q.append(y)
        s += sum(D.values())
        c += len(D) - 1
    return s / c


if __name__ == "__main__":
    A = ws(400, 10, 0, 0)
    c0, l0 = C(A), L(A)
    print("C0", c0, "L0", l0)
    for p in [0.0003, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1]:
        r = [ws(400, 10, p, s) for s in range(5)]
        print(p, round(sum(map(C, r)) / 5 / c0, 2), round(sum(map(L, r)) / 5 / l0, 2))
