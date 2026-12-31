// Draws a lesson at any moment t. Everything depends only on t, so pausing, seeking and speed always show the right picture.
(function (root) {
  const W = 1600,
    H = 900,
    PI = Math.PI;
  const P = {
    paper: "#FFF4DD",
    grid: "#F7E6C3",
    ink: "#2A2140",
    soft: "#6A5F80",
    white: "#FFFFFF",
    orange: "#FF6B35",
    yellow: "#FFC933",
    blue: "#3F6BFF",
    sky: "#A5DAFF",
    pink: "#FF8FB3",
    lilac: "#B69CFF",
    tan: "#EACB95",
    cream: "#FFFAEF",
    blush: "#FF9D7A",
    mk: "#2A2140",
    mo: "#E0480E",
    mb: "#2456F5",
    mp: "#D42A68",
    ml: "#7A45E6",
    my: "#AD6500",
    mg: "#857C99",
  };
  const F = { h: "FR,Fredoka,system-ui,sans-serif", n: "NU,Nunito,system-ui,sans-serif" };
  const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
    lerp = (a, b, p) => a + (b - a) * p;
  const io = (p) => {
      p = cl(p);
      return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    },
    out = (p) => 1 - Math.pow(1 - cl(p), 3),
    back = (p) => {
      p = cl(p);
      if (p <= 0) return 0;
      const c = 1.7;
      return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
    };
  const soft = (p) => {
    p = cl(p);
    return p * p * (3 - 2 * p);
  };
  const nz = (i, s = 0) => {
    const x = Math.sin(i * 127.1 + s * 311.7 + 13.7) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
    mix = (a, b, p) => {
      p = cl(p);
      const A = rgb(a),
        B = rgb(b);
      return (
        "#" +
        A.map((v, i) =>
          Math.round(v + (B[i] - v) * p)
            .toString(16)
            .padStart(2, "0"),
        ).join("")
      );
    };
  const P2 = new Map(),
    path = (d) => {
      let p = P2.get(d);
      if (!p) {
        p = new Path2D(d);
        P2.set(d, p);
      }
      return p;
    };
  const mk = (w, h) => {
    if (root.STUDIO_CANVAS) return root.STUDIO_CANVAS(w, h);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  function api(L) {
    const S = { W, H, P, F, PI, cl, lerp, io, out, back, nz, mix, t: 0, s: 0 };
    let c;
    // ---- time
    S.time = (q) => {
      if (Array.isArray(q)) return S.time(q[0]) + q[1];
      if (q === 1) return S.sc.v0;
      if (typeof q === "number") return S.T[S.sc.g0 + Math.floor(q) - 1] + (q % 1) * S.len(Math.floor(q));
      const v = S.cues[q];
      if (v === undefined) throw Error("no cue " + q);
      return v;
    };
    S.len = (k) => {
      const g = S.sc.g0 + k - 1;
      return (g + 1 < S.T.length ? S.T[g + 1] : S.D) - S.T[g];
    };
    S.e = (q, d = 0) => S.t - S.time(q) - d;
    S.on = (q, d = 0) => S.t >= S.time(q) + d;
    S.q = (q, dur = 0.6, d = 0, f = io) => f(S.e(q, d) / dur);
    // in at a, out at b, always eased
    S.soft = soft;
    S.win = (a, b, fi = 0.5, fo = 0.45) =>
      soft(S.e(a) / fi) * (b !== undefined && b !== null ? 1 - soft(S.e(b) / fo) : 1);
    // a value that changes at cues and always glides from where it was: [[cue,value],...]. Numbers, colours, lists and objects all blend.
    const bl = (a, b, p) =>
      a === b || p <= 0
        ? a
        : p >= 1
          ? b
          : typeof a === "number"
            ? lerp(a, b, p)
            : typeof a === "string"
              ? a[0] === "#"
                ? mix(a, b, p)
                : p < 0.5
                  ? a
                  : b
              : Array.isArray(a)
                ? a.map((v, i) => bl(v, b[i], p))
                : Object.fromEntries(Object.keys(b).map((k) => [k, bl(a[k] ?? 0, b[k], p)]));
    S.key = (l, d = 0.5) => {
      const at = (t, n) => {
        let i = n;
        while (i > 0 && S.time(l[i][0]) > t) i--;
        if (i === 0) return l[0][1];
        const t0 = S.time(l[i][0]);
        if (t - t0 >= d) return l[i][1];
        return bl(at(t0, i - 1), l[i][1], io((t - t0) / d));
      };
      return at(S.t, l.length - 1);
    };
    // a word or number that changes: the old one fades as the new one arrives. [[cue,text],...]
    S.flip = (l, fn, d = 0.4) => {
      let i = 0;
      while (i + 1 < l.length && S.on(l[i + 1][0])) i++;
      const p = i ? soft(S.e(l[i][0]) / d) : 1;
      if (p < 1) S.fade(1 - p, () => fn(l[i - 1][1]));
      S.fade(p, () => fn(l[i][1]));
    };
    S.val = (v, d) => (Array.isArray(v) && Array.isArray(v[0]) ? S.key(v, d) : v);
    // the part of the lesson that is speaking now
    S.talk = () => {
      const g = S.T.findLastIndex((x) => x <= S.t);
      return { who: S.who[Math.max(0, g)], a: io((S.t - S.T[g]) / 0.2) * (1 - io((S.t - S.E[g] + 0.15) / 0.2)) };
    };
    S.ctx = (x) => {
      c = x;
      S.c = x;
    };
    S.at = (x, y, fn, { k = 1, ky, rot = 0, a = 1 } = {}) => {
      if (a <= 0 || k === 0) return;
      c.save();
      c.translate(x, y);
      if (rot) c.rotate(rot);
      if (k !== 1 || ky) c.scale(k, ky ?? k);
      c.globalAlpha *= a;
      fn();
      c.restore();
    };
    S.fade = (a, fn) => {
      if (a <= 0.003) return;
      c.save();
      c.globalAlpha *= a;
      fn();
      c.restore();
    };
    // fades a whole group as one picture, so nothing shows through
    const pools = new Map();
    let depth = 0;
    S.layer = (a, fn) => {
      if (a <= 0.003) return;
      if (S.rec) {
        c.save();
        c.globalAlpha *= a;
        fn();
        c.restore();
        return;
      }
      if (a >= 0.997) return fn();
      const o = c,
        cv = o.canvas;
      let pool = pools.get(cv.width);
      if (!pool) {
        if (pools.size > 2) pools.clear();
        pools.set(cv.width, (pool = []));
      }
      let l = pool[depth];
      if (!l || l.width !== cv.width || l.height !== cv.height) l = pool[depth] = mk(cv.width, cv.height);
      const x = l.getContext("2d");
      depth++;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.clearRect(0, 0, l.width, l.height);
      x.setTransform(o.getTransform());
      S.ctx(x);
      x.save();
      try {
        fn();
      } finally {
        x.restore();
        S.ctx(o);
        depth--;
      }
      o.save();
      o.setTransform(1, 0, 0, 1, 0, 0);
      o.globalAlpha *= a;
      o.drawImage(l, 0, 0);
      o.restore();
    };
    S.show = (a, b, fn, fi, fo) => S.layer(S.win(a, b, fi, fo), fn);
    // something that lives on in the next scene: it glides there instead of vanishing
    S.shared = (id, x, y, k, fn, pose) => {
      const g = S.glide;
      if (g && g.got) {
        g.got[id] = { x, y, k, fn, pose };
        if (!g.both || g.both.has(id)) return;
      }
      S.shId = id;
      S.at(x, y, () => fn(pose), { k });
      S.shId = null;
    };
    S.bl = bl;
    // shapes that lines may end on. Debug mode writes them down so a check can compare.
    const reg = (o) => {
      if (S.dbg) {
        const m = c.getTransform();
        S.dbg.shapes.push({ ...o, m: [m.a, m.d, m.e, m.f], al: c.globalAlpha });
      }
    };
    S.reg = reg;
    S.sPage = (x, y, w) => ({ x, y, w: w + 6, h: w * 0.86 + 6, rad: 22 });
    S.sBox = (x, y, w, h, lw = 5) => ({ x, y, w: w + lw, h: h + lw, rad: 14 });
    S.sC = (x, y, r, lw = 5) => ({ x, y, r: r + lw / 2 });
    S.sFace = (x, y, r) => ({ x, y, r: r + Math.max(4, r * 0.075) / 2 });
    const inside = (o, x, y) => {
      if (o.r !== undefined) return Math.hypot(x - o.x, y - o.y) < o.r;
      const dx = Math.abs(x - o.x) - o.w / 2,
        dy = Math.abs(y - o.y) - o.h / 2,
        k = o.rad || 0;
      if (dx >= 0 || dy >= 0) return false;
      return !(dx > -k && dy > -k) || Math.hypot(dx + k, dy + k) < k;
    };
    // a line from the real edge of one shape to the real edge of another. Gives back its points, so things can travel along it.
    S.link = (a, b, { q = 1, col = P.ink, w = 6, arrow, bend = 0, dash, alpha = 1, rough } = {}) => {
      const A = [a.x, a.y],
        B = [b.x, b.y],
        m = [(A[0] + B[0]) / 2 - (B[1] - A[1]) * bend, (A[1] + B[1]) / 2 + (B[0] - A[0]) * bend],
        f = (p) => [
          (1 - p) ** 2 * A[0] + 2 * p * (1 - p) * m[0] + p * p * B[0],
          (1 - p) ** 2 * A[1] + 2 * p * (1 - p) * m[1] + p * p * B[1],
        ];
      const cross = (o, from, to) => {
        let u = from,
          v = null;
        for (let i = 1; i <= 60; i++) {
          const p = lerp(from, to, i / 60);
          if (!inside(o, ...f(p))) {
            v = p;
            break;
          }
          u = p;
        }
        if (v === null) return to;
        for (let i = 0; i < 14; i++) {
          const h = (u + v) / 2;
          inside(o, ...f(h)) ? (u = h) : (v = h);
        }
        return (u + v) / 2;
      };
      const p0 = cross(a, 0, 1),
        p1 = cross(b, 1, 0),
        pts = [];
      if (p1 <= p0) return [A, B];
      for (let i = 0; i <= 30; i++) pts.push(f(lerp(p0, p1, i / 30)));
      if (q > 0 && alpha > 0.003)
        S.fade(alpha, () => {
          const D = Math.hypot(pts[30][0] - pts[0][0], pts[30][1] - pts[0][1]),
            hd = 9 + w * 2.1,
            body = arrow ? Math.max(0.05, 1 - (hd * 0.75) / D) : 1;
          const line = body >= 1 ? pts : Array.from({ length: 31 }, (_, i) => f(lerp(p0, lerp(p0, p1, body), i / 30)));
          if (rough)
            S.rough(
              line.filter((_, i) => i % 5 === 0),
              { q, col, w, dash },
            );
          else S.poly(line, { q, col, w, dash });
          if (arrow) S.head(pts, q, col, w);
          if (S.dbg && q >= 0.999)
            S.dbg.links.push({
              p: [pts[0], pts[30]],
              m: ((m) => [m.a, m.d, m.e, m.f])(c.getTransform()),
              al: c.globalAlpha,
              w,
              to: [a, b],
            });
        });
      return pts;
    };
    // ---- shapes
    S.rr = (x, y, w, h, r) => {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
    };
    S.fill = (f, s, lw = 5) => {
      if (f) {
        c.fillStyle = f;
        c.fill();
      }
      if (s) {
        c.strokeStyle = s;
        c.lineWidth = lw;
        c.lineJoin = c.lineCap = "round";
        c.stroke();
      }
    };
    S.circ = (x, y, r, f, s, lw) => {
      if (S.tb && r >= 30 && r < 160) S.note1(x - r * 0.85, y - r * 0.85, x + r * 0.85, y + r * 0.85, "", { soft: 1 });
      if (S.dbg) reg({ x, y, r: Math.max(0, r) + (s ? (lw ?? 5) / 2 : 0) });
      c.beginPath();
      c.arc(x, y, Math.max(0, r), 0, PI * 2);
      S.fill(f, s, lw);
    };
    // a pill that stays inside the card, however long its words are
    S.pin = (s, x, y, o = {}, a = 125, b = 1475) => {
      const w = S.mw(s, o.size || 32, F.h) / 2 + (o.size || 32) * 0.75;
      return S.pill(s, Math.max(a + w, Math.min(b - w, x)), y, o);
    };
    S.card = (x, y, w, h, { fill = P.white, r = 30, sh = P.tan, dy = 10, line, rot = 0, q = 1, lw = 5 } = {}) => {
      if (S.cards && !rot && q > 0.5 && w > 300) {
        const m = c.getTransform();
        S.cards.push([m.a * x + m.e, m.d * y + m.f, m.a * (x + w) + m.e, m.d * (y + h) + m.f]);
      }
      const k = lerp(0.8, 1, back(q));
      S.at(
        x + w / 2,
        y + h / 2,
        () => {
          if (sh) {
            S.rr(-w / 2, -h / 2 + dy, w, h, r);
            S.fill(sh);
          }
          S.rr(-w / 2, -h / 2, w, h, r);
          S.fill(fill, line, lw);
        },
        { k, rot, a: cl(q * 2.5) },
      );
    };
    S.slot = (x, y, w, h, { q = 1, col = P.ink, r = 30, a = 0.28 } = {}) =>
      S.fade(q * a, () => {
        c.setLineDash([16, 16]);
        S.rr(x, y, w, h, r);
        S.fill(null, col, 4);
        c.setLineDash([]);
      });
    S.poly = (pts, { q = 1, col = P.ink, w = 6, dash, alpha = 1 } = {}) => {
      if (q <= 0) return pts[0];
      const L = [0];
      for (let i = 1; i < pts.length; i++)
        L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const D = L[L.length - 1] * cl(q);
      c.save();
      c.globalAlpha *= alpha;
      c.strokeStyle = col;
      c.lineWidth = w;
      c.lineCap = c.lineJoin = "round";
      if (dash) c.setLineDash(dash);
      c.beginPath();
      c.moveTo(...pts[0]);
      let e = pts[0];
      for (let i = 1; i < pts.length; i++) {
        if (L[i] <= D) {
          c.lineTo(...pts[i]);
          e = pts[i];
        } else {
          const k = (D - L[i - 1]) / (L[i] - L[i - 1] || 1);
          e = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
          c.lineTo(...e);
          break;
        }
      }
      c.stroke();
      c.restore();
      return e;
    };
    S.curve = (a, b, bend = 0, n = 24) => {
      const m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend],
        r = [];
      for (let i = 0; i <= n; i++) {
        const p = i / n;
        r.push([
          (1 - p) ** 2 * a[0] + 2 * p * (1 - p) * m[0] + p * p * b[0],
          (1 - p) ** 2 * a[1] + 2 * p * (1 - p) * m[1] + p * p * b[1],
        ]);
      }
      return r;
    };
    S.along = (pts, p) => {
      const i = Math.min(pts.length - 2, Math.floor(cl(p) * (pts.length - 1))),
        k = cl(p) * (pts.length - 1) - i;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    };
    S.head = (pts, q, col, w, z = 1) => {
      if (q <= 0.02) return;
      const e = S.along(pts, q),
        b = S.along(pts, q - 0.08),
        a = Math.atan2(e[1] - b[1], e[0] - b[0]),
        r = (9 + w * 2.1) * z,
        k = cl((q - 0.02) / 0.12);
      c.save();
      c.globalAlpha *= k;
      c.strokeStyle = c.fillStyle = col;
      c.lineWidth = w * 0.7;
      c.lineJoin = "round";
      c.beginPath();
      e[0] -= Math.cos(a) * w * 0.35;
      e[1] -= Math.sin(a) * w * 0.35;
      c.moveTo(e[0], e[1]);
      c.lineTo(e[0] - Math.cos(a - 0.48) * r, e[1] - Math.sin(a - 0.48) * r);
      c.lineTo(e[0] - Math.cos(a + 0.48) * r, e[1] - Math.sin(a + 0.48) * r);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    };
    S.packet = (pts, p, { label, fill = P.yellow, r = 24, size = 28, ink = P.ink, line = P.ink } = {}) => {
      if (p <= 0 || p >= 1) return;
      let w = r * 1.1,
        h = r * 1.1;
      if (label) {
        S.font(size, F.h);
        w = c.measureText(label).width + 26;
        h = size * 1.44;
      }
      let D = 0;
      for (let i = 1; i < pts.length; i++) D += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      const n = pts.length - 1,
        room = (a, b) => {
          const x = Math.abs(b[0] - a[0]),
            y = Math.abs(b[1] - a[1]),
            l = Math.hypot(x, y) || 1;
          return Math.min(0.42, (Math.min(w / 2 / (x / l + 1e-6), h / 2 / (y / l + 1e-6)) + 5) / D);
        };
      const [x, y] = S.along(
          pts,
          lerp(room(pts[0], pts[3] || pts[1]), 1 - room(pts[Math.max(0, n - 3)], pts[n]), io(p)),
        ),
        k = Math.min(1, p * 7, (1 - p) * 7);
      S.at(
        x,
        y,
        () => {
          if (label) {
            S.rr(-w / 2, -h / 2, w, h, size * 0.7);
            S.fill(fill, line, 4);
            S.txt(label, 0, 0, { size, f: F.h, col: ink });
          } else S.circ(0, 0, r * 0.55, fill, line, 4);
        },
        { k },
      );
    };
    // ---- words
    S.font = (z, f = F.n, w) => {
      c.font = `${w || (f === F.h ? 600 : 800)} ${z}px ${f}`;
    };
    S.mw = (s, z, f, w) => {
      S.font(z, f, w);
      return c.measureText(s).width;
    };
    // S.tb collects boxes round every word (in screen units) while the planner or a check is looking
    S.note1 = (x0, y0, x1, y1, s, o = {}) => {
      const m = c.getTransform(),
        P4 = [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]),
        u = S.unit || 1,
        xs = P4.map((p) => p[0] / u),
        ys = P4.map((p) => p[1] / u);
      S.tb.push({
        sh: S.shId,
        o: c.log ? c.log.push(null) : 0,
        x0: Math.min(...xs),
        y0: Math.min(...ys),
        x1: Math.max(...xs),
        y1: Math.max(...ys),
        a: c.globalAlpha * (o.a ?? 1),
        s,
        ...o,
      });
    };
    S.txt = (s, x, y, { size = 34, f = F.n, w, col = P.ink, al = "c", a = 1 } = {}) => {
      if (a <= 0) return;
      S.font(size, f, w);
      if (S.tb && String(s).trim()) {
        const W2 = c.measureText(s).width,
          X0 = al === "c" ? x - W2 / 2 : al === "r" ? x - W2 : x;
        S.note1(X0, y - size * 0.44, X0 + W2, y + size * 0.5, String(s), { a });
      }
      c.fillStyle = col;
      c.textAlign = al === "c" ? "center" : al === "r" ? "right" : "left";
      c.textBaseline = "alphabetic";
      const g = c.globalAlpha;
      c.globalAlpha = g * a;
      c.fillText(s, x, y + size * 0.35);
      c.globalAlpha = g;
    };
    S.wrap = (s, z, max, f, w) => {
      S.font(z, f, w);
      const r = [];
      for (const q of s.split("|")) {
        let l = "";
        for (const k of q.split(" ")) {
          const n = l ? l + " " + k : k;
          if (l && c.measureText(n).width > max) {
            r.push(l);
            l = k;
          } else l = n;
        }
        r.push(l);
      }
      return r;
    };
    // same number of lines, but of even length, so no word is left alone
    S.even = (s, z, max, f, w) => {
      const n = S.wrap(s, z, max, f, w).length;
      let m = max;
      while (n > 1 && m > 80 && S.wrap(s, z, m - 8, f, w).length === n) m -= 8;
      return S.wrap(s, z, m, f, w);
    };
    S.para = (s, x, y, { size = 34, max = 600, lh = 1.28, ...o } = {}) => {
      const l = S.even(s, size, max, o.f, o.w);
      l.forEach((q, i) => S.txt(q, x, y + (i - (l.length - 1) / 2) * size * lh, { size, ...o }));
      return l.length;
    };
    // big friendly headline. *word* gets a mark: pill, circle or under
    S.title = (
      s,
      {
        x = W / 2,
        y = 112,
        size = 78,
        col = P.ink,
        mark = "pill",
        mcol = P.yellow,
        mtext,
        e = S.s - 0.05,
        al = "c",
        f = F.h,
        a = 1,
      } = {},
    ) => {
      s = s.replace(/\*([^*]+)\*/g, (m) => m.replace(/ /g, "_"));
      S.font(size, f);
      const sp = c.measureText(" ").width,
        ws = s.split(" ").map((q) => {
          const m = /^\*(.+?)\*(\W*)$/.exec(q);
          return { t: (m ? m[1] : q).replace(/_/g, " "), m: !!m, tail: m ? m[2] : "" };
        });
      const pad = mark === "pill" ? size * 0.24 : 0;
      for (const q of ws) {
        q.w = c.measureText(q.t).width;
        q.tw = q.tail ? c.measureText(q.tail).width : 0;
        q.full = q.w + (q.m ? pad * 2 : 0) + q.tw;
      }
      let X = al === "c" ? x - (ws.reduce((n, q) => n + q.full, 0) + sp * (ws.length - 1)) / 2 : x;
      ws.forEach((q, i) => {
        const p = back((e - i * 0.09) / 0.5),
          al1 = cl((e - i * 0.09) / 0.2) * a;
        if (al1 > 0)
          S.at(
            X + q.full / 2,
            y + (1 - p) * 40,
            () => {
              const l = -q.full / 2 + (q.m ? pad : 0);
              if (q.m && mark === "pill")
                S.at(
                  l + q.w / 2,
                  0,
                  () => {
                    S.rr(-q.w / 2 - pad, -size * 0.6, q.w + pad * 2, size * 1.2, size * 0.34);
                    S.fill(mcol);
                  },
                  { rot: -0.025 },
                );
              if (q.m && mark === "circle")
                S.scribble(l + q.w / 2, size * 0.02, q.w / 2 + size * 0.32, size * 0.66, {
                  q: cl((e - 0.6) / 0.8),
                  col: mcol,
                  w: size * 0.085,
                });
              if (q.m && mark === "under")
                S.poly(S.wave(l, size * 0.56, q.w, size * 0.07, 3.2), {
                  q: cl((e - 0.6) / 0.6),
                  col: mcol,
                  w: size * 0.11,
                });
              S.txt(q.t, l, 0, { size, f, al: "l", col: q.m && mtext ? mtext : col });
              if (q.tail) S.txt(q.tail, l + q.w + (q.m ? pad : 0), 0, { size, f, al: "l", col });
            },
            { a: al1, rot: (1 - p) * -0.05 },
          );
        X += q.full + sp;
      });
    };
    // headline that changes: the old one leaves softly while the new one arrives
    S.titles = (l, o = {}) =>
      l.forEach(([q, s, p], i) => {
        const n = l[i + 1];
        if (n && S.e(n[0]) > 0.45) return;
        if (!S.on(q) && i) return;
        const g = n ? S.soft(S.e(n[0]) / 0.45) : 0;
        const f = () => S.at(0, -30 * g, () => S.title(s, { ...o, ...p, e: S.e(q) - (i ? 0.3 : 0) }));
        g > 0 ? S.layer(1 - g, f) : f();
      });
    S.pill = (
      s,
      x,
      y,
      { size = 32, fill = P.orange, col = S.onCol(fill), q = 1, rot = 0, f = F.h, padx = 0.75, line, al = "c" } = {},
    ) => {
      if (q <= 0) return;
      const w = S.mw(s, size, f) + size * padx * 2,
        h = size * 1.75;
      S.at(
        al === "l" ? x + w / 2 : x,
        y,
        () => {
          S.rr(-w / 2, -h / 2, w, h, h / 2);
          S.fill(fill, line, 4);
          if (S.tb) S.note1(-w / 2, -h / 2, w / 2, h / 2, "label " + s, { box: 1 });
          S.txt(s, 0, 0, { size, f, col });
        },
        { k: back(q), rot },
      );
      return w;
    };
    S.wave = (x, y, w, amp, n, k = 40) =>
      Array.from({ length: k + 1 }, (_, i) => [x + (w * i) / k, y + Math.sin((i / k) * n * PI * 2) * amp]);
    S.scribble = (x, y, rx, ry, { q = 1, col = P.orange, w = 7 } = {}) => {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const a = -2.3 + (i / 60) * PI * 2.28,
          k = 1 + 0.045 * Math.sin(i * 0.21 + 1) + (i / 60) * 0.05;
        pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
      }
      S.poly(pts, { q: io(q), col, w });
    };
    // ---- doodles
    const DO = {
      spark: (r, col) => {
        c.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = (i * PI) / 2;
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          c.quadraticCurveTo(0, 0, Math.cos(a + PI / 2) * r, Math.sin(a + PI / 2) * r);
        }
        S.fill(col);
      },
      burst: (r, col) => {
        c.beginPath();
        for (let i = 0; i < 24; i++) {
          const a = (i * PI) / 12,
            k = i % 2 ? 0.74 : 1;
          c.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k);
        }
        c.closePath();
        S.fill(col);
      },
      squig: (r, col) => S.poly(S.wave(-r, 0, r * 2, r * 0.25, 3), { col, w: r * 0.16 }),
      ring: (r, col) => S.circ(0, 0, r, null, col, r * 0.28),
      dots: (r, col) => {
        for (let i = 0; i < 9; i++) S.circ(((i % 3) - 1) * r * 0.7, (((i / 3) | 0) - 1) * r * 0.7, r * 0.13, col);
      },
      loop: (r, col) => {
        const p = [];
        for (let i = 0; i <= 70; i++) {
          const k = (i / 70) * PI * 5;
          p.push([-r + (i / 70) * r * 2 + Math.cos(k) * r * 0.24, Math.sin(k) * r * 0.3]);
        }
        S.poly(p, { col, w: r * 0.1 });
      },
      rays: (r, col) => {
        for (let i = -1; i <= 1; i++)
          S.poly(
            [
              [Math.sin(i * 0.55) * r * 0.5, -Math.cos(i * 0.55) * r * 0.5],
              [Math.sin(i * 0.55) * r, -Math.cos(i * 0.55) * r],
            ],
            { col, w: r * 0.16 },
          );
      },
      heart: (r, col) => {
        c.beginPath();
        c.moveTo(0, r * 0.8);
        c.bezierCurveTo(-r * 1.5, -r * 0.2, -r * 0.7, -r * 1.1, 0, -r * 0.4);
        c.bezierCurveTo(r * 0.7, -r * 1.1, r * 1.5, -r * 0.2, 0, r * 0.8);
        S.fill(col);
      },
    };
    S.doodle = (k, x, y, r, col, { q = 1, rot = 0, sway = 1 } = {}) =>
      S.at(x, y + Math.sin(S.t * 1.3 + x) * 5 * sway, () => DO[k](r, col), {
        k: back(q),
        rot: rot + Math.sin(S.t * 0.8 + y) * 0.09 * sway,
      });
    S.blob = (x, y, r, col, seed = 1, n = 9, k = 0.13) => {
      const p = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * PI * 2,
          q = r * (1 + nz(i, seed) * k + Math.sin(S.t * 0.5 + i) * 0.012);
        p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
      }
      c.beginPath();
      for (let i = 0; i < n; i++) {
        const a = p[i],
          b = p[(i + 1) % n];
        const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        i ? c.quadraticCurveTo(a[0], a[1], ...m) : c.moveTo(...m);
        if (!i) p.push(0);
      }
      const a = p[0],
        b = p[1];
      c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      S.fill(col);
    };
    // ---- backgrounds
    S.bg = (k, seed) => {
      const col = {
        paper: P.paper,
        orange: P.orange,
        yellow: P.yellow,
        blue: P.blue,
        pink: P.pink,
        lilac: P.lilac,
        _: 0,
      }[k];
      c.fillStyle = col;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = k === "paper" ? P.grid : "#FFFFFF";
      c.globalAlpha = k === "paper" ? 1 : 0.13;
      c.lineWidth = 2;
      c.beginPath();
      for (let x = 25; x < W; x += 50) {
        c.moveTo(x, 0);
        c.lineTo(x, H);
      }
      for (let y = 25; y < H; y += 50) {
        c.moveTo(0, y);
        c.lineTo(W, y);
      }
      c.stroke();
      c.globalAlpha = 1;
      const cs =
        k === "paper"
          ? [
              [P.orange, P.yellow, P.blue],
              [P.blue, P.pink, P.yellow],
              [P.yellow, P.lilac, P.orange],
              [P.pink, P.blue, P.orange],
            ][seed % 4]
          : k === "yellow"
            ? ["#FFB300", P.orange, P.blue]
            : k === "blue"
              ? ["#5B82FF", P.yellow, P.pink]
              : k === "orange"
                ? ["#FF8252", P.yellow, P.cream]
                : [P.white, P.yellow, P.blue];
      const f = seed % 2;
      S.blob(f ? W + 10 : -10, -20, 190, cs[0], seed + 1);
      S.blob(f ? -30 : W + 30, H + 30, 170, cs[1], seed + 2);
      S.at(f ? 100 : W - 105, 92, () => DO[seed % 3 ? "loop" : "squig"](64, cs[2]), { rot: f ? 0.5 : -0.5 });
      // the row of concept chips starts in the left corner, so the dots leave it free
      if (f || !S.sc?.chips) S.at(f ? W - 70 : 70, H - 80, () => DO.dots(38, cs[2]), {});
    };
    // ---- maths in the look of the other slides
    // words or numbers that rise softly into place
    S.lab = (t, x, y, { size = 44, col = P.ink, al = "c", q = 1, f = F.h } = {}) => {
      if (q <= 0) return;
      S.fade(soft(q * 1.4), () => S.txt(t, x, y + (1 - out(q)) * 22, { size, f, col, al }));
    };
    S.rule = (x0, y0, x1, y1, { q = 1, col = P.ink, w = 5 } = {}) =>
      S.poly(
        [
          [x0, y0],
          [x1, y1],
        ],
        { q, col, w },
      );
    // a box with a number in it, drawn like the page boxes. hot fills it with colour
    S.cell = (t, x, y, w, h, { q = 1, hot = 0, hcol = P.yellow, size, col = P.ink, r = 20, lw = 6 } = {}) => {
      if (q <= 0) return;
      S.at(
        x,
        y,
        () => {
          S.rr(-w / 2, -h / 2, w, h, r);
          S.fill(mix("#FFFFFF", hcol, hot), P.ink, lw);
          if (t !== "") S.txt(t, 0, 0, { size: size || h * 0.5, f: F.h, col });
        },
        { k: back(q) * (1 + 0.05 * hot), a: cl(q * 3) },
      );
    };
    // a number or label that travels from one place to another
    S.fly = (t, a, b, e, { size = 40, fill = P.orange, col = P.white, up = 70 } = {}) => {
      if (e <= 0 || e >= 1) return;
      const q = io(e);
      S.pill(t, lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(q * PI) * up, {
        size,
        fill,
        col,
        q: Math.min(1, e * 6, (1 - e) * 6),
      });
    };
    // ---- formulas. term numbers come from \t1{...} in the source
    S.texw = (id, size) => L.math[id].w * size;
    S.box = (id, x, y, size, term, al = "c") => {
      const M = L.math[id],
        X = al === "c" ? x - (M.w * size) / 2 : x,
        Y = y + (((M.b.all[1] + M.b.all[3]) / 2) * size) / 1000,
        b = M.b[term];
      if (!b) throw Error("no term " + term + " in " + id);
      const k = size / 1000;
      return {
        x: X + b[0] * k,
        y: Y - b[3] * k,
        w: (b[2] - b[0]) * k,
        h: (b[3] - b[1]) * k,
        cx: X + ((b[0] + b[2]) / 2) * k,
        cy: Y - ((b[1] + b[3]) / 2) * k,
      };
    };
    S.tex = (id, x, y, size, { al = "c", col = P.ink, cols = {}, only, part, q = 1, bold = 26 } = {}) => {
      const M = L.math[id];
      if (!M) throw Error("no tex " + id);
      const X = al === "c" ? x - (M.w * size) / 2 : x,
        Y = y + (((M.b.all[1] + M.b.all[3]) / 2) * size) / 1000;
      if (S.tb) S.note1(X, Y - M.h * size, X + M.w * size, Y + M.d * size, "formula " + id);
      c.save();
      c.translate(X, Y);
      c.scale(size / 1000, size / 1000);
      c.lineJoin = "round";
      for (let i = 0; i < M.p.length; i++) {
        const [g, a, d, e, f, t, rw, rh] = M.p[i];
        if ((only !== undefined && t !== only) || (part && (i < part[0] || i > part[1]))) continue;
        c.fillStyle = c.strokeStyle = cols[t] || col;
        c.save();
        c.translate(e, -f);
        c.scale(a, -d);
        if (rw) c.fillRect(-10 / a, -rh * 0.35, rw + 20 / a, rh * 1.7);
        else {
          const p = path(L.glyphs[g]);
          c.fill(p);
          c.lineWidth = bold / a;
          c.stroke(p);
        }
        c.restore();
      }
      c.restore();
    };
    // S.eq: a formula whose parts arrive one by one. q(k) says how far part k has arrived.
    // focus names the part being talked about: it grows a little while the others step back
    // a part that stands in two places (like Θ ← Θ) is split into runs, so each one grows where it stands
    const runs = (M, k) => {
      M.r ??= {};
      if (M.r[k]) return M.r[k];
      const R = [];
      M.p.forEach(([, , , e, , t], i) => {
        if (t !== +k) return;
        const l = R[R.length - 1];
        if (l && (l[1] === i - 1 || e - l[3] < 900)) {
          l[1] = i;
          l[2] = Math.min(l[2], e);
          l[3] = Math.max(l[3], e + 450);
        } else R.push([i, i, e, e + 450]);
      });
      return (M.r[k] = R);
    };
    S.eq = (id, x, y, size, { cols = {}, q = () => 1, focus, quiet = 0.26 } = {}) => {
      const M = L.math[id],
        T = Object.keys(M.b).filter((k) => k !== "all"),
        X = x - (M.w * size) / 2,
        Y = y + (((M.b.all[1] + M.b.all[3]) / 2) * size) / 1000,
        fw = focus
          ? S.key(
              focus.map(([a, ts]) => [
                a,
                Object.fromEntries(T.map((k) => ["t" + k, !ts ? 0 : ts.includes(+k) ? 1 : -1])),
              ]),
              0.4,
            )
          : {};
      for (const k of T) {
        const p = typeof q === "function" ? q(+k) : q,
          b = S.box(id, x, y, size, k);
        if (p <= 0) continue;
        const w = fw["t" + k] || 0,
          R = runs(M, k);
        for (const r of R) {
          if (R.length > 1) {
            b.x = X + (r[2] * size) / 1000;
            b.w = ((r[3] - r[2]) * size) / 1000;
            b.cx = b.x + b.w / 2;
          }
          S.at(
            b.cx,
            b.cy + (1 - out(p)) * 46,
            () => {
              c.translate(X - b.cx, Y - b.cy);
              const o = S.tb;
              S.tb = null;
              S.tex(id, (M.w * size) / 2, ((-(M.b.all[1] + M.b.all[3]) / 2) * size) / 1000, size, {
                only: +k,
                part: R.length > 1 ? r : 0,
                col: cols[k] || P.ink,
              });
              S.tb = o;
              if (o)
                S.note1(b.cx - X - b.w / 2, b.cy - Y - b.h / 2, b.cx - X + b.w / 2, b.cy - Y + b.h / 2, "symbol " + k);
            },
            { k: back(p) * (1 + 0.1 * Math.max(0, w)), a: cl(p * 3) * (w < 0 ? 1 + w * (1 - quiet) : 1) },
          );
        }
      }
    };
    // ---- people and things
    const MO = {
      happy: { j: 0, b: 0, s: 1, o: 0, w: 1 },
      joy: { j: 1, b: 0, s: 1, o: 0.85, w: 1 },
      think: { j: 0, b: 1, s: 0.12, o: 0, w: 0.72 },
      ask: { j: 0, b: 1, s: 0.2, o: 0.28, w: 0.7 },
      wow: { j: 0, b: 0, s: 0, o: 0.75, w: 0.5 },
      sad: { j: 0, b: 0.4, s: -0.8, o: 0, w: 0.8 },
    };
    S.mood = (m) =>
      typeof m === "string"
        ? MO[m]
        : Array.isArray(m)
          ? S.key(
              m.map(([q, v]) => [q, typeof v === "string" ? MO[v] : v]),
              0.35,
            )
          : m;
    S.eyes = (x, y, g, r, { look = [0, 0], mood = "happy", col = P.ink } = {}) => {
      const M = S.mood(mood),
        bt = ((S.t * 0.21 + x * 0.013) % 1) / 0.21,
        sh = (1 - 0.92 * Math.max(0, 1 - Math.abs(bt - 0.11) / 0.11)) * (1 - M.j);
      for (const s of [-1, 1]) {
        const X = x + s * g,
          px = X + look[0] * r * 0.5,
          py = y + look[1] * r * 0.5;
        if (sh > 0.02) {
          S.fade(cl(1 - M.j * 1.2), () => {
            c.beginPath();
            c.ellipse(px, py, r, Math.max(r * 0.14, r * sh), 0, 0, PI * 2);
            S.fill(col);
            if (sh > 0.5) {
              c.beginPath();
              c.ellipse(px + r * 0.3, py - r * 0.35 * sh, r * 0.32, r * 0.32 * sh, 0, 0, PI * 2);
              S.fill(P.white);
            }
          });
        }
        if (M.j > 0.02)
          S.fade(cl(M.j * 1.3), () => {
            c.beginPath();
            c.arc(X, y + r * 0.5, r * 0.9, PI * 1.1, PI * 1.9);
            S.fill(null, col, r * 0.42);
          });
      }
    };
    S.mouth = (x, y, w, { mood = "happy", talk = 0 } = {}) => {
      const M = S.mood(mood),
        o = lerp(M.o, 0.18 + 0.62 * talk.v || 0, talk.a || 0),
        W2 = w * 0.48 * M.w * lerp(1, 0.86, talk.a || 0),
        s = M.s * w * 0.34,
        y0 = y - M.s * w * 0.06;
      c.beginPath();
      c.moveTo(x - W2, y0);
      c.quadraticCurveTo(x, y0 + s * 2 * (1 - o * 0.85) - o * (1 - Math.abs(M.s)) * w * 0.35, x + W2, y0);
      const dp = Math.max(0, s) * 0.9 + o * w * 0.82;
      if (o > 0.02) {
        c.bezierCurveTo(x + W2 * 0.96, y0 + dp, x - W2 * 0.96, y0 + dp, x - W2, y0);
        c.closePath();
        S.fill(mix(P.ink, "#8A2540", cl(o * 4)));
      }
      S.fill(null, P.ink, w * 0.13);
    };
    const FACES = {
      ana: { skin: "#F6BE95", hair: "#4A2B2B", st: "bob", shirt: P.orange, bg: "#FFE0A3" },
      ben: { skin: "#8D5A3B", hair: "#241A22", st: "curly", shirt: P.yellow, bg: "#A5DAFF" },
      cal: { skin: "#FFD7B8", hair: "#F08A24", st: "short", shirt: P.blue, bg: "#FFC3D6" },
      dia: { skin: "#C98A5E", hair: "#2A2140", st: "bun", shirt: P.pink, bg: "#D9CCFF" },
      eli: { skin: "#F1C7A3", hair: "#7A4A2A", st: "cap", shirt: P.lilac, bg: "#FFD66B" },
      zoe: { skin: "#6E4630", hair: "#17131F", st: "puffs", shirt: P.sky, bg: "#FFB79B" },
    };
    S.face = (k, x, y, r, { q = 1, mood = "happy", ring = P.ink, look = [0, 0], bg, a = 1, lw } = {}) => {
      const f = FACES[k];
      if (S.dbg) S.at(x, y, () => reg({ x: 0, y: 0, r: r + Math.max(4, r * 0.075) / 2 }), { k: back(q) });
      S.at(
        x,
        y,
        () => {
          c.save();
          c.beginPath();
          c.arc(0, 0, r, 0, PI * 2);
          c.fillStyle = bg || f.bg;
          c.fill();
          c.clip();
          const u = (r / 100) * 1.2;
          c.translate(0, r * 0.05);
          c.scale(u, u);
          const h = f.hair;
          if (f.st === "bob") {
            S.rr(-62, -66, 124, 122, 52);
            S.fill(h);
          }
          if (f.st === "puffs") {
            S.circ(-54, -42, 31, h);
            S.circ(54, -42, 31, h);
          }
          if (f.st === "bun") S.circ(0, -62, 24, h);
          if (f.st === "curly")
            for (let i = 0; i < 9; i++) {
              const a = PI * (0.93 + i * 0.142);
              S.circ(Math.cos(a) * 50, Math.sin(a) * 50 - 8, 24, h);
            }
          c.beginPath();
          c.ellipse(0, 112, 78, 58, 0, 0, PI * 2);
          S.fill(f.shirt, P.ink, 6);
          S.rr(-15, 30, 30, 34, 10);
          S.fill(f.skin);
          S.circ(0, 0, 47, f.skin, P.ink, 5);
          c.save();
          c.beginPath();
          c.arc(0, 0, 44.5, 0, PI * 2);
          c.clip();
          c.beginPath();
          if (f.st === "bob" || f.st === "bun") {
            c.ellipse(-22, -46, 52, 28, -0.35, 0, PI * 2);
            S.fill(h);
            c.beginPath();
            c.ellipse(34, -44, 34, 22, 0.5, 0, PI * 2);
            S.fill(h);
          } else if (f.st === "short") {
            c.moveTo(-60, -14);
            c.quadraticCurveTo(-20, -12, -6, -28);
            c.quadraticCurveTo(20, -14, 60, -18);
            c.lineTo(60, -80);
            c.lineTo(-60, -80);
            S.fill(h);
          } else if (f.st === "curly" || f.st === "puffs") {
            c.ellipse(0, -50, 56, 24, 0, 0, PI * 2);
            S.fill(h);
          }
          c.restore();
          if (f.st === "cap") {
            c.beginPath();
            c.arc(0, -8, 50, PI * 1.04, PI * 1.96);
            c.closePath();
            S.fill(P.orange, P.ink, 5);
            S.rr(2, -24, 68, 14, 7);
            S.fill(P.orange, P.ink, 5);
          }
          S.circ(-28, 14, 9, "#FF8A7A88");
          S.circ(28, 14, 9, "#FF8A7A88");
          S.eyes(0, 2, 18, 6, { look, mood });
          S.mouth(0, 18, 22, { mood });
          c.restore();
          S.circ(0, 0, r, null, ring, lw || Math.max(4, r * 0.075));
        },
        { k: back(q), a },
      );
    };
    // Dot: a little node that wants to know things. Its two feelers are edges that end in nodes.
    S.dot = (
      x,
      y,
      k = 1,
      {
        mood = "happy",
        look = [0, 0],
        L: hl0 = [-1.45, 0.55],
        R: hr0 = [1.45, 0.55],
        q = 1,
        sq = 0,
        lean = 0,
        solo,
        stay,
      } = {},
    ) => {
      if (q <= 0) return;
      const M = S.mood(mood),
        lk = S.val(look),
        hl = S.val(hl0),
        hr = S.val(hr0),
        tk = S.talk(),
        talk = { a: tk.who === 1 ? tk.a : 0, v: 0.5 + 0.5 * Math.sin(S.t * 13) * Math.cos(S.t * 4.7 + 1) },
        t = S.t,
        lm = P.ink;
      const pose = { M, lk, hl, hr, talk, sq, lean, a: cl(q * 3) };
      const body = ({ M, lk, hl, hr, talk, sq, lean }) => {
        const b = Math.sin(t * 2.4) * 3 * (1 - Math.abs(sq));
        S.fade(0.14, () => {
          c.beginPath();
          c.ellipse(0, 112, 74, 12, 0, 0, PI * 2);
          S.fill(P.ink);
        });
        for (const s of [-1, 1]) {
          S.poly(
            [
              [s * 26, 56 + sq * 26],
              [s * 28, 98],
            ],
            { w: 9, col: lm },
          );
          S.rr(s * 28 - 22 + (s > 0 ? 4 : -4), 92, 44, 22, 11);
          S.fill(P.orange, P.ink, 5);
        }
        c.translate(0, b + sq * 30);
        c.rotate(lean);
        c.scale(1 + sq * 0.16, 1 - sq * 0.2);
        const arm = (s, h, front) => {
          if (h[1] < 0 !== front && s < 0) return;
          const A = [s * 61, 13],
            B = [h[0] * 72, h[1] * 72 + Math.sin(t * 2.2 + s) * 3];
          S.poly(S.curve(A, B, s * lerp(0.2, -0.2, cl(h[1] * 2 + 0.5))), { w: 9, col: lm });
          S.circ(...B, 12, P.white, P.ink, 5);
        };
        const an = Math.sin(t * 2.1) * 3.5;
        for (const [s, co] of [
          [-1, P.cream],
          [1, P.pink],
        ]) {
          const e = [s * 42 + an - lean * 90, -124 + Math.cos(t * 2.6 + s) * 4 + sq * 14];
          S.poly(S.curve([s * 20, -62], e, s * -0.16), { w: 7, col: lm });
          S.circ(...e, 14, co, P.ink, 5);
        }
        S.circ(0, 0, 72, P.yellow, P.ink, 6);
        c.save();
        c.beginPath();
        c.arc(0, 0, 69, 0, PI * 2);
        c.clip();
        S.fade(0.35, () => {
          c.beginPath();
          c.arc(-14, -14, 82, 0, PI * 2);
          c.rect(110, -110, -220, 220);
          c.fillStyle = "#F5A300";
          c.fill("evenodd");
        });
        S.fade(0.6, () => {
          c.beginPath();
          c.ellipse(-34, -40, 15, 9, -0.7, 0, PI * 2);
          S.fill(P.white);
        });
        c.restore();
        S.circ(-43, 18, 11, P.blush);
        S.circ(43, 18, 11, P.blush);
        S.eyes(0, -6, 25, 10, { look: lk, mood: M });
        if (M.b > 0.02)
          S.fade(cl(M.b), () => {
            for (const s of [-1, 1])
              S.poly(
                [
                  [s * 36, -30 - (s > 0 ? 9 : 0)],
                  [s * 16, -32 - (s > 0 ? 5 : -3)],
                ],
                { w: 5 },
              );
          });
        S.mouth(0, 24, 34, { mood: M, talk });
        for (const [s, h] of [
          [-1, hl],
          [1, hr],
        ]) {
          const A = [s * 61, 13],
            B = [h[0] * 72, h[1] * 72 + Math.sin(t * 2.2 + s) * 3];
          S.poly(S.curve(A, B, s * lerp(0.2, -0.2, cl(h[1] * 2 + 0.5))), { w: 9, col: lm });
          S.circ(...B, 12, P.white, P.ink, 5);
        }
      };
      const of = S.sc.plan && !stay ? S.sc.plan(S.t) : null;
      if (S.rec && q > 0.02 && true) {
        const m = c.getTransform(),
          u = S.unit || 1;
        S.recDot = { stay, x: (m.a * x + m.e) / u, y: (m.d * y + m.f) / u, k: (k * m.a) / u, L: hl, R: hr, sq };
      }
      if (S.rec) return;
      if (of) {
        x += of.x;
        y += of.y;
        k *= of.k;
      }
      const Y = y + (1 - out(q)) * 130,
        go = (o) => S.fade(o.a, () => body(o));
      if (S.dbg) S.dbg.dot = { x, y: Y, k };
      solo ? S.at(x, Y, () => go(pose), { k }) : S.shared("dot", x, Y, k, go, pose);
    };
    // speech bubble; its tail points at (tx,ty)
    S.bubble = (
      s,
      x,
      y,
      { w = 460, size = 36, fill = P.white, col = P.ink, tail = [-1, 1], q = 1, rot = 0, f = F.n, line = P.ink } = {},
    ) => {
      if (q <= 0) return;
      const l = S.even(s, size, w - 60, f),
        h = l.length * size * 1.26 + 48;
      S.at(
        x + tail[0] * w * 0.3,
        y + (tail[1] * h) / 2,
        () => {
          c.translate(-tail[0] * w * 0.3, (-tail[1] * h) / 2);
          const tx = tail[0] * w * 0.3,
            ty = (tail[1] * h) / 2;
          c.beginPath();
          c.moveTo(tx - 24, ty - tail[1] * 8);
          c.quadraticCurveTo(tx, ty + tail[1] * 20, tx + tail[0] * 42, ty + tail[1] * 46);
          c.quadraticCurveTo(tx + tail[0] * 30, ty + tail[1] * 10, tx + 26, ty - tail[1] * 8);
          S.fill(fill, line, 6);
          S.rr(-w / 2, -h / 2, w, h, 34);
          S.fill(fill, line, 6);
          if (S.tb) S.note1(-w / 2, -h / 2, w / 2, h / 2, "bubble", { box: 1, bub: 1 });
          c.beginPath();
          c.moveTo(tx - 21, ty - tail[1] * 8);
          c.quadraticCurveTo(tx, ty + tail[1] * 16, tx + tail[0] * 34, ty + tail[1] * 36);
          c.quadraticCurveTo(tx + tail[0] * 26, ty + tail[1] * 8, tx + 23, ty - tail[1] * 8);
          S.fill(fill);
          l.forEach((r, i) => S.txt(r, 0, (i - (l.length - 1) / 2) * size * 1.26, { size, f, col }));
        },
        { k: back(q), rot, a: cl(q * 3) },
      );
    };
    S.page = (
      x,
      y,
      w,
      { label, fill = P.white, bar = P.blue, q = 1, size, ring, rq = 1, score, scol = P.orange, sa = 1 } = {},
    ) => {
      const h = w * 0.86;
      S.at(
        x,
        y,
        () => {
          if (ring && rq > 0) {
            const g = 3 + 9 * rq;
            S.rr(-w / 2 - g, -h / 2 - g, w + 2 * g, h + 2 * g, 20 + g);
            S.fill(ring);
          }
          reg({ x: 0, y: 0, w: w + 6, h: h + 6, rad: 22 });
          S.rr(-w / 2, -h / 2, w, h, 20);
          S.fill(fill, P.ink, 6);
          c.save();
          S.rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 17);
          c.clip();
          c.fillStyle = bar;
          c.fillRect(-w / 2, -h / 2, w, w * 0.19);
          c.restore();
          c.beginPath();
          c.moveTo(-w / 2 + 3, -h / 2 + w * 0.19);
          c.lineTo(w / 2 - 3, -h / 2 + w * 0.19);
          S.fill(null, P.ink, 5);
          for (let i = 0; i < 3; i++) S.circ(-w / 2 + w * 0.12 + i * w * 0.1, -h / 2 + w * 0.1, w * 0.027, P.white);
          const has = score !== undefined ? sa : 0;
          S.txt(label, 0, lerp(w * 0.09, -w * 0.065, has), {
            size: size || w * (String(label).length > 1 ? 0.25 : lerp(0.4, 0.3, has)),
            f: F.h,
          });
          if (has > 0) {
            c.globalAlpha *= has;
            const pl = (v) =>
              S.pill(v, 0, w * 0.235, { size: w * 0.19, fill: scol, padx: String(v).length < 2 ? 0.62 : 0.42 });
            Array.isArray(score) ? S.flip(score, pl) : pl(score);
          }
        },
        { k: back(q) },
      );
    };
    S.bar = (x, y, w, h, v, { fill = P.orange, label, val, line = P.ink } = {}) => {
      const k = Math.max(6, h * v);
      S.rr(x - w / 2, y - k, w, k, [14, 14, 4, 4]);
      S.fill(fill, line, 5);
      if (val) {
        const vt = (v) => S.txt(v, x, y - k - 30, { size: 36, f: F.h });
        Array.isArray(val) ? S.flip(val, vt) : vt(val);
      }
      if (label) S.txt(label, x, y + 34, { size: 34, f: F.h });
    };
    S.texM = (id) => {
      const M = L.math[id];
      if (!M) throw Error("no tex " + id);
      return M;
    };
    root.KIT(S, () => c);
    return S;
  }
  const LEAD = 0.55;
  function compile(L, T, D, E, lazy) {
    const S = api(L);
    S.T = T;
    S.D = D;
    S.who = L.who;
    S.E = E || T.map((t, i) => (i + 1 < T.length ? T[i + 1] : D) - 0.3);
    const sc = L.scenes.map((s, i) => {
      const o = { ...s, i, t0: T[s.g0], t1: s.g1 + 1 < T.length ? T[s.g1 + 1] : D, cu: {} };
      for (const [n, g, f] of s.cues) o.cu[n] = T[g] + f * Math.max(0.3, S.E[g] - T[g]);
      return o;
    });
    // the change to the next scene starts a moment after the last word and ends as the next words begin
    sc.forEach((s, i) => {
      if (!i) {
        s.v0 = s.t0;
        s.in0 = s.in1 = -1;
        return;
      }
      const quiet = s.t0 - S.E[s.g0 - 1],
        d = cl(quiet - 0.45, 0.8, 1.35);
      s.in1 = s.t0 + 0.05;
      s.in0 = s.in1 - d;
      s.v0 = s.t0 - Math.min(LEAD, d * 0.5);
    });
    const K = { L, S, sc, T, D };
    S.SC = sc;
    const rec = recorder(mk(8, 8).getContext("2d"));
    // work out Dot's places scene by scene. ready(i) finishes what scene i needs now; work(ms) does a little of the rest
    for (const s of sc) {
      s.plan = null;
      s.arc = [0, 0, 0];
    }
    const jobs = sc.map((s, i) =>
      (function* () {
        s.plan = yield* plan(K, s, rec);
        if (i) s.arc = yield* arcs(K, sc[i - 1], s, rec);
      })(),
    );
    let done = 0;
    const step = () => {
      if (jobs[done].next().done) done++;
    };
    K.ready = (i) => {
      while (done <= i && done < jobs.length) step();
    };
    K.work = (ms) => {
      const t = performance.now();
      while (done < jobs.length && performance.now() - t < ms) step();
      return done >= jobs.length;
    };
    if (!lazy) K.ready(sc.length);
    return K;
  }
  // Dot's outline as boxes, for a given place, size and pose (feelers, body, arms, feet), with room for its bounce
  function outline(d) {
    const k = d.k,
      h = [d.L, d.R].map((v) => [v[0] * 72, v[1] * 72]),
      x0 = Math.min(-78, h[0][0] - 18),
      x1 = Math.max(78, h[1][0] + 18),
      y0 = Math.min(-6, h[0][1] - 20, h[1][1] - 20),
      y1 = Math.max(30, h[0][1] + 20, h[1][1] + 20);
    return [
      [-66, -148, 66, -60],
      [-80, -82, 80, 84],
      [x0, y0, x1, y1],
      [-58, 60, 58, 122],
    ].map((b) => [d.x + b[0] * k, d.y + b[1] * k, d.x + b[2] * k, d.y + b[3] * k]);
  }
  const hits = (D, o, m) => D.some((b) => b[0] < o.x1 + m && b[2] > o.x0 - m && b[1] < o.y1 + m && b[3] > o.y0 - m);
  // a stand-in canvas that draws nothing but keeps track of where things would go
  function recorder(real, log) {
    let m = [1, 0, 0, 1, 0, 0],
      st = [];
    const o = {
      globalAlpha: 1,
      font: "",
      measureText: (s) => {
        real.font = o.font;
        const k = o.font + s;
        let v = MT.get(k);
        if (!v) {
          v = { width: real.measureText(s).width };
          MT.set(k, v);
        }
        return v;
      },
      save() {
        st.push([m.slice(), o.globalAlpha, o.font]);
      },
      restore() {
        [m, o.globalAlpha, o.font] = st.pop();
      },
      mul(a, b, c2, d, e, f) {
        m = [
          m[0] * a + m[2] * b,
          m[1] * a + m[3] * b,
          m[0] * c2 + m[2] * d,
          m[1] * c2 + m[3] * d,
          m[0] * e + m[2] * f + m[4],
          m[1] * e + m[3] * f + m[5],
        ];
      },
      translate(x, y) {
        o.mul(1, 0, 0, 1, x, y);
      },
      scale(x, y) {
        o.mul(x, 0, 0, y, 0, 0);
      },
      rotate(a) {
        o.mul(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0);
      },
      getTransform: () => ({ a: m[0], b: m[1], c: m[2], d: m[3], e: m[4], f: m[5] }),
      setTransform() {},
    };
    let pt = [],
      box = null;
    const T = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]],
      B = (x, y, w, h) => {
        const q = [T(x, y), T(x + w, y + h)];
        box = [
          Math.min(q[0][0], q[1][0]),
          Math.min(q[0][1], q[1][1]),
          Math.max(q[0][0], q[1][0]),
          Math.max(q[0][1], q[1][1]),
        ];
      };
    for (const k of "beginPath closePath moveTo lineTo arc rect ellipse roundRect quadraticCurveTo bezierCurveTo fill stroke fillRect strokeRect clearRect clip fillText strokeText setLineDash drawImage".split(
      " ",
    ))
      o[k] = () => {};
    if (!log) return o;
    o.log = [];
    o.beginPath = () => {
      pt = [];
      box = null;
    };
    o.roundRect = o.rect = B;
    o.arc = (x, y, r) => B(x - r, y - r, 2 * r, 2 * r);
    o.ellipse = (x, y, a, b) => B(x - a, y - b, 2 * a, 2 * b);
    o.moveTo = (x, y) => pt.push([T(x, y), 1]);
    o.lineTo = (x, y) => pt.push([T(x, y), 0]);
    o.quadraticCurveTo = (a, b, x, y) => pt.push([T(x, y), 0]);
    o.fill = (a) => {
      if (box && !(a instanceof Path2D) && o.globalAlpha > 0.5) o.log.push({ box });
    };
    o.stroke = () => {
      if (pt.length && o.globalAlpha > 0.3) o.log.push({ line: pt });
    };
    return o;
  }
  const MT = new Map();
  function look(K, s, t, rec) {
    const S = K.S;
    if (rec.log) rec.log.length = 0;
    S.ctx(rec);
    S.rec = 1;
    S.unit = 1;
    S.tb = [];
    S.cards = [];
    S.recDot = null;
    const g = S.glide,
      pl = s.plan;
    S.glide = null;
    s.plan = null;
    enter(S, s, t);
    rec.save();
    try {
      body(S, s);
    } finally {
      rec.restore();
      s.plan = pl;
      S.rec = 0;
      S.glide = g;
    }
    const r = {
      t,
      o: S.tb.filter((b) => b.a > 0.04 && !b.soft),
      f: S.tb.filter((b) => b.a > 0.04 && b.soft),
      d: S.recDot,
      c: S.cards,
    };
    S.tb = S.cards = null;
    return r;
  }
  const STEP = 0.2,
    AHEAD = 6,
    ROOM = 12;
  // Walk through a scene, see where the words are, and choose where Dot stands: its own place if that is free, else the nearest free one
  const edge = (d, o, q) => {
    const k = d.k * o.k,
      x = d.x + o.x,
      y = d.y + o.y,
      b = [x - 100 * k, y - 140 * k, x + 100 * k, y + 116 * k];
    if (b[2] < q[0] || b[0] > q[2] || b[3] < q[1] || b[1] > q[3]) return false;
    return b[0] < q[0] || b[2] > q[2] || b[1] < q[1] || b[3] > q[3];
  };
  function* plan(K, s, rec) {
    const R = [],
      end = s.t1 + 0.05;
    for (let t = Math.max(0, s.in0); t <= end; t += STEP) {
      R.push(look(K, s, t, rec));
      yield;
    }
    const n = R.length;
    const free = (d, o, O) => {
      const D = outline({ ...d, x: d.x + o.x, y: d.y + o.y, k: d.k * o.k });
      return !O.some((b) => hits(D, b, ROOM));
    };
    const Z = { x: 0, y: 0, k: 1 };
    if (R.every((r) => !r.d || r.d.stay) || R.every((r) => !r.d || free(r.d, Z, r.o))) return null;
    const C = [Z];
    for (const k of [1, 0.8, 0.62])
      for (let x = -1260; x <= 1260; x += 70)
        for (let y = -560; y <= 560; y += 70) if (x || y || k < 1) C.push({ x, y, k });
    const base = C.map((o) => Math.hypot(o.x, o.y) * 0.02 + (1 - o.k) * 30);
    const FR = R.map(() => new Int8Array(C.length)),
      ok = (j, c) => FR[j][c] || (FR[j][c] = !R[j].d || free(R[j].d, C[c], R[j].o) ? 1 : 2),
      clear = (i, c) => {
        for (let j = Math.max(0, i - 1); j <= Math.min(n - 1, i + AHEAD); j++) if (ok(j, c) === 2) return false;
        return true;
      };
    let cost = C.map((o, i) => (i ? 1e6 : 0));
    const from = [];
    for (let i = 0; i < n; i++) {
      const d = R[i].d;
      let bi = 0;
      for (let j = 1; j < C.length; j++) if (cost[j] < cost[bi]) bi = j;
      const sw = cost[bi] + 60,
        nx = new Float64Array(C.length),
        fr = new Int32Array(C.length);
      for (let j = 0; j < C.length; j++) {
        let v = cost[j],
          f = j;
        if (i === 0) {
          v = 0;
        } else if (sw < v) {
          v = sw;
          f = bi;
        }
        if (d && v < 1e8) {
          const o = C[j],
            X = d.x + o.x,
            Y = d.y + o.y,
            k = d.k * o.k;
          if (j && (X - 118 * k < 30 || X + 118 * k > 1570 || Y - 150 * k < 24 || Y + 120 * k > 880)) v += 1e5;
          else if (!clear(i, j)) v += 1e4;
          else if (j && R[i].f.length && !free(d, o, R[i].f)) v += 45;
          if (j && d && v < 1e8 && R[i].c.some((q) => edge(d, C[j], q))) v += 200;
          v += base[j];
        }
        nx[j] = v;
        fr[j] = f;
      }
      cost = Array.from(nx);
      from.push(fr);
    }
    let j = 0;
    for (let q = 1; q < C.length; q++) if (cost[q] < cost[j]) j = q;
    const seq = [];
    for (let i = n - 1; i >= 0; i--) {
      seq[i] = j;
      j = from[i][j];
    }
    const mv = [[-1e9, C[seq[0]], C[seq[0]], 0]];
    for (let i = 1; i < n; i++)
      if (seq[i] !== seq[i - 1]) {
        const a = C[seq[i - 1]],
          b = C[seq[i]],
          d = R[i].d;
        let best = 0,
          bs = 1e9;
        if (d)
          for (const bend of [0, 0.25, -0.25, 0.5, -0.5, 0.8, -0.8]) {
            let h = 0;
            for (let q = 1; q < 10; q++) {
              const j = Math.min(n - 1, i + Math.round(q * 0.475)),
                r = R[j];
              if (r.d && !free(r.d, way(a, b, io(q / 10), bend), [...R[Math.max(0, j - 1)].o, ...r.o])) h++;
            }
            if (h * 10 + Math.abs(bend) < bs) {
              bs = h * 10 + Math.abs(bend);
              best = bend;
            }
          }
        mv.push([R[i].t, a, b, best, bs >= 40]);
      }
    s.moves = mv.length - 1;
    const at = (t, i) => {
      const [t0, a, b, bend, hide] = mv[i],
        p = io((t - t0) / 0.95),
        o = way(i ? at(t0, i - 1) : a, b, p, bend);
      if (hide) o.k *= 1 - Math.sin(Math.PI * p) * 0.96;
      return o;
    };
    return (t) => {
      let i = 0;
      while (i + 1 < mv.length && mv[i + 1][0] <= t) i++;
      return at(t, i);
    };
  }
  const place = (s, l) => {
    const d = l.d;
    if (!d) return null;
    const o = s.plan && !d.stay ? s.plan(l.t) : { x: 0, y: 0, k: 1 };
    return { ...d, x: d.x + o.x, y: d.y + o.y, k: d.k * o.k };
  };
  const sheet = (e) => {
    const X = W * (1 - e) * 1.04;
    return [X, -Math.min(W * 0.28 * e, Math.max(0, W - X - 60))];
  };
  // words on both sheets at moment e of a change, in screen places
  const onSheets = (a, b, e) => {
    const [X, off] = sheet(e),
      sa = a.o.filter((o) => o.sh),
      sb = b.o.filter((o) => o.sh),
      both = sa.length && sb.length,
      G = both
        ? sb.map((o, i) => {
            const p = sa.find((q) => q.s === o.s) || o;
            return {
              ...o,
              x0: lerp(p.x0, o.x0, e),
              x1: lerp(p.x1, o.x1, e),
              y0: lerp(p.y0, o.y0, e),
              y1: lerp(p.y1, o.y1, e),
            };
          })
        : [];
    if (both) {
      a = { o: a.o.filter((o) => !o.sh) };
      b = { o: b.o.filter((o) => !o.sh) };
    }
    return [
      ...G,
      ...a.o.map((o) => ({ ...o, x0: o.x0 + off, x1: Math.min(o.x1 + off, X) })).filter((o) => o.x1 > o.x0 + 4),
      ...b.o.map((o) => ({ ...o, x0: o.x0 + X, x1: o.x1 + X })).filter((o) => o.x0 < W),
    ];
  };
  const bow = (e, g) => {
    const w = Math.sin(e * PI);
    return { x: g[0] * w, y: g[1] * w, k: 1 - g[2] * w };
  };
  function* arcs(K, a, b, rec) {
    const F2 = [];
    for (let q = 1; q < 10; q++) {
      yield;
      const e = io(q / 10),
        t = lerp(b.in0, b.in1, q / 10),
        A = look(K, a, t, rec),
        B2 = look(K, b, t, rec),
        u = place(a, A),
        v = place(b, B2);
      if (!u || !v) return [0, 0, 0];
      F2.push([
        e,
        onSheets(A, B2, e).filter((o) => o.a > 0.15),
        { ...v, x: lerp(u.x, v.x, e), y: lerp(u.y, v.y, e), k: lerp(u.k, v.k, e) },
      ]);
    }
    let best = [0, 0, 0],
      bs = 1e9;
    for (const z of [0, 0.3, 0.5])
      for (let y = -360; y <= 360; y += 60)
        for (const x of [0, -200, 200]) {
          let h = 0;
          for (const [e, O, d] of F2) {
            const g = bow(e, [x, y, z]),
              D = { ...d, x: d.x + g.x, y: d.y + g.y, k: d.k * g.k };
            if (D.y + 122 * D.k > 890 || D.y - 148 * D.k < 10) h += 3;
            if (O.some((o) => outline(D).some((q) => q[0] < o.x1 && q[2] > o.x0 && q[1] < o.y1 && q[3] > o.y0))) h += 1;
          }
          const v = h * 10 + Math.abs(y) * 0.02 + Math.abs(x) * 0.02 + z * 12;
          if (v < bs) {
            bs = v;
            best = [x, y, z];
          }
        }
    return best;
  }
  const way = (a, b, p, bend) => {
    const w = Math.sin(p * PI) * bend,
      dx = b.x - a.x,
      dy = b.y - a.y;
    return { x: lerp(a.x, b.x, p) - dy * w, y: lerp(a.y, b.y, p) + dx * w, k: lerp(a.k, b.k, p) };
  };
  function enter(S, s, t) {
    S.sc = s;
    S.t = t;
    S.s = t - s.v0;
    S.cues = s.cu;
  }
  function body(S, s) {
    if (s.t || s.card) S.stage(s);
    if (s.open) S.open(s.open);
    if (s.recap) S.recap(s.recap);
    if (s.draw) s.draw(S);
    if (s.chips) S.chips(s.chips);
    if (s.dot !== undefined || s.t || s.open || s.recap) S.guide(s);
    if (s.over) s.over(S);
  }
  function draw(c, w, h, K, t) {
    const { S, sc } = K;
    let i = 0;
    while (i + 1 < sc.length && sc[i + 1].in0 <= t) i++;
    K.ready(i);
    S.ctx(c);
    const s = sc[i];
    S.shId = null;
    c.save();
    c.setLineDash([]);
    c.lineCap = c.lineJoin = "round";
    c.setTransform(w / W, 0, 0, h / H, 0, 0);
    c.globalAlpha = 1;
    S.glide = null;
    if (i && t < s.in1) {
      const a = sc[i - 1],
        e = io((t - s.in0) / (s.in1 - s.in0)),
        A = {},
        B = {},
        dbg = S.dbg;
      S.dbg = null;
      // first look: what is on both sheets? Those things glide across; everything else stays on its sheet
      const look = (q, G) => {
        S.glide = { got: G };
        enter(S, q, t);
        c.save();
        c.beginPath();
        c.rect(0, 0, 0, 0);
        c.clip();
        c.globalAlpha = 1;
        body(S, q);
        c.restore();
      };
      look(a, A);
      look(s, B);
      const both = new Set(Object.keys(A).filter((k) => B[k]));
      S.glide = { got: {}, both };
      const [X, off] = sheet(e);
      enter(S, a, t);
      S.bg(a.bg, a.i);
      S.at(off, 0, () => {
        S.bg(a.bg, a.i);
        body(S, a);
      });
      S.fade(0.22 * e, () => {
        c.fillStyle = P.ink;
        c.fillRect(0, 0, W, H);
      });
      enter(S, s, t);
      c.save();
      for (let j = 0; j < 5; j++)
        S.fade(0.05, () => {
          S.rr(X - 12 - j * 12, -40, 300, H + 80, 60);
          S.fill(P.ink);
        });
      S.rr(X, -60 * e, W + 80, H + 120 * e, Math.max(0, 60 * Math.min(1, (1 - e) * 5)));
      c.clip();
      S.at(X, 0, () => {
        S.bg(s.bg, s.i);
        body(S, s);
      });
      c.restore();
      S.glide = null;
      for (const k of both) {
        const u = A[k],
          v = B[k],
          g = k === "dot" ? bow(e, s.arc) : { x: 0, y: 0, k: 1 },
          x = lerp(u.x, v.x, e) + g.x,
          y = lerp(u.y, v.y, e) + g.y,
          z = lerp(u.k, v.k, e) * g.k;
        if (v.pose) {
          enter(S, s, t);
          S.at(x, y, () => v.fn(S.bl(u.pose, v.pose, e)), { k: z });
        } else {
          const f = soft((e - 0.2) / 0.4);
          enter(S, a, t);
          S.layer(1 - soft((e - 0.6) / 0.35), () => S.at(x, y, u.fn, { k: z }));
          enter(S, s, t);
          S.layer(f, () => S.at(x, y, v.fn, { k: z }));
        }
      }
      S.dbg = dbg;
    } else {
      enter(S, s, t);
      c.save();
      S.bg(s.bg, s.i);
      body(S, s);
      c.restore();
    }
    c.restore();
  }
  root.Studio = { compile, draw, look, recorder, outline, hits, place, onSheets, bow, io, mk, W, H, P };
})(typeof window !== "undefined" ? window : globalThis);
