{
  const $ = (i) => document.getElementById(i),
    B = document.body,
    au = $("au"),
    C = window.COURSE,
    L = C.lessons,
    V = {},
    cache = {},
    cv = $("cv"),
    cx = cv.getContext("2d"),
    tc = $("tipc").getContext("2d"),
    player = $("player");
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem("cs224w." + k);
        return v === null ? d : JSON.parse(v);
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("cs224w." + k, JSON.stringify(v));
      } catch {}
    },
  };
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"),
    fmt = (s) => {
      s = Math.max(0, Math.floor(s + 0.01));
      return ((s / 60) | 0) + ":" + String(s % 60).padStart(2, "0");
    },
    mq = (q) => window.matchMedia?.(q) || { matches: false, addEventListener() {} };
  // ---- one set of icons
  const ln = 'fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"',
    ten =
      '<text x="12.2" y="16.4" text-anchor="middle" font-family="FR,sans-serif" font-weight="600" font-size="8.6" fill="currentColor">10</text>';
  const IC = {
    play: '<path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z" fill="currentColor"/>',
    pause:
      '<rect x="6" y="4.5" width="4.4" height="15" rx="1.6" fill="currentColor"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.6" fill="currentColor"/>',
    back: `<path d="M7.2 5.6A8.7 8.7 0 1 1 3.4 12" ${ln}/><path d="M8.4 2.2 6.6 6l3.8 1.7" ${ln}/>${ten}`,
    fwd: `<path d="M16.8 5.6A8.7 8.7 0 1 0 20.6 12" ${ln}/><path d="M15.6 2.2 17.4 6l-3.8 1.7" ${ln}/>${ten}`,
    prev: `<path d="M18.5 6v12L9 12z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.5 5.5v13" ${ln}/>`,
    next: `<path d="M5.5 6v12l9.5-6z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18.5 5.500v13" ${ln}/>`,
    vol: `<path d="M4 9.500v5h3.500l4.5 4v-13l-4.5 4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9.200a4 4 0 0 1 0 5.600M18 6.600a7.7 7.7 0 0 1 0 10.8" ${ln}/>`,
    mute: `<path d="M4 9.500v5h3.500l4.5 4v-13l-4.5 4z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m16 9.5 5 5m0-5-5 5" ${ln}/>`,
    cc: `<rect x="2.8" y="5" width="18.4" height="14" rx="3.5" ${ln}/><path d="M10.4 10.400a2.1 2.1 0 1 0 0 3.200M17.2 10.400a2.1 2.1 0 1 0 0 3.2" ${ln}/>`,
    sym: `<path d="M17.5 7.500V4.800h-11l6.3 7.2-6.3 7.200h11v-2.7" ${ln}/>`,
    set: `<path d="M4 7.500h8.500M17.5 7.500H20M4 16.500h2.500M11.5 16.500H20" ${ln}/><circle cx="15" cy="7.5" r="2.5" ${ln}/><circle cx="9" cy="16.5" r="2.5" ${ln}/>`,
    wide: `<path d="M9 5H5.500A2.5 2.5 0 0 0 3 7.500v9A2.5 2.5 0 0 0 5.5 19H9M15 5h3.500A2.5 2.5 0 0 1 21 7.500v9a2.5 2.5 0 0 1-2.5 2.500H15M7 12h10M9.5 9.5 7 12l2.5 2.500M14.5 9.5 17 12l-2.5 2.5" ${ln}/>`,
    narrow: `<path d="M9 5H5.500A2.5 2.5 0 0 0 3 7.500v9A2.5 2.5 0 0 0 5.5 19H9M15 5h3.500A2.5 2.5 0 0 1 21 7.500v9a2.5 2.5 0 0 1-2.5 2.500H15M6.5 12H10M14 12h3.500M8 9.500l2.5 2.500L8 14.500M16 9.5 13.5 12l2.5 2.5" ${ln}/>`,
    full: `<path d="M4 9V4.500h4.500M15.5 4.500H20V9M20 15v4.500h-4.500M8.5 19.500H4V15" ${ln}/>`,
    unfull: `<path d="M9 4v5H4M15 4v5h5M20 15h-5v5M4 15h5v5" ${ln}/>`,
    side: `<rect x="3" y="4.5" width="18" height="15" rx="3.5" ${ln}/><path d="M9.5 4.500v15M5.8 8.500h.900M5.8 12h.900" ${ln}/>`,
    x: `<path d="m6 6 12 12M18 6 6 18" ${ln}/>`,
    replay: `<path d="M7 5.700A8.7 8.7 0 1 1 3.4 12" ${ln}/><path d="M8.4 2.2 6.6 6l3.8 1.7" ${ln}/>`,
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`,
    icon = (e, k) => {
      if (e.dataset.k !== k) {
        e.dataset.k = k;
        e.innerHTML = svg(k);
      }
    };
  document.querySelectorAll("[data-i]").forEach((e) => icon(e, e.dataset.i));
  const label = (e, l, key) => {
    e.setAttribute("aria-label", l);
    if (e.dataset.tip !== undefined) e.dataset.tip = l + (key ? ` (${key})` : "");
  };
  const add = (src) =>
    new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      s.onerror = no;
      document.head.append(s);
    });
  window.LESSON = (d) => {
    const b = window.BUILD[d.id];
    cache[d.id] = { ...d, ...b, scenes: d.scenes.map((s, i) => ({ ...s, ...b.scenes[i] })) };
  };
  window.VOICE = (k, v) => {
    V[k] = v;
  };
  let cur = null,
    T = null,
    K = null,
    say = [],
    step = -1,
    scene = -1,
    done = new Set(store.get("done", [])),
    blobUrl = null,
    want = false,
    loading = 0,
    last = -1,
    dirty = true,
    ct = 0,
    cw = 0,
    saved = 0;
  const voice = () => $("voice").value;
  // the chosen voice, or any voice that has this lesson
  const pick = (id) => {
    const o = [voice(), ...Object.keys(V)].find((v) => V[v]?.lessons[id]);
    return o ? { v: o, ...V[o].lessons[id] } : null;
  };
  const near = (id, d) => {
    let i = L.findIndex((l) => l.id === id) + d;
    while (L[i] && !L[i].ready) i += d;
    return L[i];
  };
  function list() {
    let h = "",
      lec = null;
    for (const l of L) {
      const n = +l.id.split(".")[0];
      if (n !== lec) {
        lec = n;
        h += `<h3>${n}. ${C.lectures[n - 1]}</h3>`;
      }
      const d = pick(l.id)?.d;
      h += `<a href="#l${l.id.replace(".", "-")}" data-id="${l.id}" class="${done.has(l.id) ? "done " : ""}${l.ready ? "" : "no"}"${l.id === cur ? ' aria-current="true"' : ""}><span>${l.id}</span>${l.title}<span>${l.ready ? (d ? fmt(d) : "") : "soon"}</span></a>`;
    }
    $("items").innerHTML = h;
    const r = L.filter((l) => l.ready).length,
      k = L.filter((l) => l.ready && done.has(l.id)).length;
    $("prog").textContent = `${k} of ${r} lessons done`;
    $("done").firstChild.style.width = (k / r) * 100 + "%";
  }
  function size() {
    const r = cv.getBoundingClientRect(),
      d = Math.min(2, devicePixelRatio || 1),
      w = Math.round(r.width * d);
    if (w && w !== cv.width) {
      cv.width = w;
      cv.height = Math.round((w * 9) / 16);
      if (K && last >= 0) Studio.draw(cx, cv.width, cv.height, K, last);
    }
    dirty = true;
  }
  // smooth clock: browsers report the audio position in steps. Run on our own clock and lean gently towards the audio, never backwards.
  function now() {
    const a = au.currentTime,
      p = performance.now(),
      dt = Math.min(0.1, (p - cw) / 1000);
    cw = p;
    if (au.paused || au.seeking || Math.abs(a - ct) > 0.6) {
      ct = a;
      return a;
    }
    const r = au.playbackRate;
    ct += dt * r * Math.max(0.8, Math.min(1.2, 1 + (a - ct) * 1.5));
    return ct;
  }
  const at = (t) => {
      let i = 0;
      while (i + 1 < T.t.length && T.t[i + 1] <= t + 0.02) i++;
      return i;
    },
    sceneAt = (t) => {
      const i = at(t);
      return cache[cur].scenes.findIndex((s) => i <= s.g1);
    };
  function tick() {
    requestAnimationFrame(tick);
    if (K) {
      const t = Math.min(scrub ?? now(), T.d - 0.02);
      if (t !== last || dirty) {
        last = t;
        dirty = false;
        Studio.draw(cx, cv.width, cv.height, K, t);
        const i = at(t);
        if (i !== step) {
          step = i;
          $("cap").innerHTML =
            (cache[cur].who[i] ? "<b>Dot:</b> " : "") + esc(say[i] || "").replace(/\*(.+?)\*/g, "<i>$1</i>");
        }
        const n = sceneAt(t);
        if (n !== scene) {
          scene = n;
          $("stage").style.backgroundColor = Studio.P[cache[cur].scenes[n].bg] || "";
        }
        bar(t);
        if (Math.abs(t - saved) > 3 && scrub === null) {
          saved = t;
          keep();
        }
      }
      K.work(scrub === null && !au.paused ? 4 : 9);
    }
    if (peek) {
      const p = peek;
      peek = null;
      if (K) {
        Studio.draw(tc, 352, 198, K, Math.min(p, T.d - 0.02));
        dirty = true;
      }
    }
  }
  let segs = [],
    peek = null,
    scrub = null;
  function bar(t) {
    for (const [a, b, e] of segs)
      e.style.transform = `scaleX(${Math.max(0, Math.min(1, (t - a) / (b - a))).toFixed(4)})`;
    const p = Math.min(1, t / T.d);
    $("knob").style.left = p * 100 + "%";
    $("track").setAttribute("aria-valuenow", Math.round(p * 100));
    $("track").setAttribute("aria-valuetext", fmt(t) + " of " + fmt(T.d));
    $("now").textContent = fmt(t);
    $("tot").textContent = fmt(T.d);
  }
  const keep = () => {
    if (!cur || !T) return;
    const m = store.get("pos", {}),
      t = au.currentTime;
    if (t > 5 && t < T.d - 8) m[cur] = Math.floor(t);
    else delete m[cur];
    store.set("pos", m);
  };
  function ui() {
    const p = !au.paused;
    icon($("play"), p ? "pause" : "play");
    label($("play"), p ? "Pause" : "Play", "space");
    $("big").hidden = p || au.currentTime > 0.1 || !$("end").hidden;
    wake();
  }
  async function setAudio(t0 = 0) {
    const my = ++loading;
    au.pause();
    T = pick(cur);
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      blobUrl = null;
    }
    if (!T || T.t.length !== say.length) {
      K = null;
      $("cap").textContent =
        "There is no matching audio for this lesson. Run make_voice.py for it, or pick another voice.";
      return;
    }
    K = Studio.compile(cache[cur], T.t, T.d, T.e, true);
    step = scene = -1;
    dirty = true;
    const S = cache[cur].scenes,
      st = S.map((s, i) => (i ? T.t[s.g0] : 0));
    $("segs").innerHTML = st
      .map((a, i) => `<span style="flex:${(((st[i + 1] ?? T.d) - a) / T.d).toFixed(4)} 1 0"><i></i></span>`)
      .join("");
    segs = [...$("segs").children].map((e, i) => [st[i], st[i + 1] ?? T.d, e.firstChild]);
    const src = "audio/" + T.v + "/" + T.f;
    let u = src;
    if (location.protocol !== "file:") {
      try {
        const r = await fetch(src);
        if (!r.ok) throw 0;
        u = URL.createObjectURL(await r.blob());
        if (my !== loading) {
          URL.revokeObjectURL(u);
          return;
        }
        blobUrl = u;
      } catch {
        u = src;
      }
    }
    if (my !== loading) return;
    au.src = u;
    au.playbackRate = au.defaultPlaybackRate = speed;
    if (t0)
      au.addEventListener(
        "loadedmetadata",
        () => {
          au.currentTime = t0;
          ct = t0;
          dirty = true;
          ui();
        },
        { once: true },
      );
    if (want) play();
    ui();
  }
  function play() {
    want = true;
    endOff();
    $("toast").hidden = true;
    au.playbackRate = speed;
    au.play()
      .then(ui)
      .catch(() => {
        want = false;
        ui();
      });
  }
  const pause = () => {
      want = false;
      au.pause();
    },
    toggle = () => {
      if (!$("end").hidden) return replay();
      if (au.paused) play();
      else pause();
    };
  const go = (t) => {
      if (!T) return;
      endOff();
      au.currentTime = Math.max(0, Math.min(T.d - 0.05, t));
      dirty = true;
      ui();
    },
    skip = (d) => {
      go(au.currentTime + d);
      flash(d < 0 ? "− 10" : "+ 10");
    },
    replay = () => {
      go(0);
      play();
    };
  async function open(id, auto, fresh) {
    const l = L.find((x) => x.id === id && x.ready) || L.find((x) => x.ready);
    if (!l) return;
    keep();
    cur = l.id;
    want = !!auto;
    au.pause();
    endOff();
    $("toast").hidden = true;
    $("ttl").textContent = $("ttl2").textContent = l.id + "  " + l.title;
    $("orig").href = "https://www.youtube.com/watch?v=" + l.yt;
    $("orig").textContent = "Original video, " + l.orig;
    $("orig").title = "Based on: " + l.src;
    if (!cache[l.id]) {
      try {
        await add("lessons/" + l.id + ".js");
      } catch {
        $("cap").textContent = "This lesson could not be loaded. Check your connection and try again.";
        return;
      }
    }
    if (cur !== l.id) return;
    say = cache[l.id].say;
    symbols();
    au.currentTime = 0;
    ct = saved = 0;
    store.set("last", l.id);
    const h = "#l" + l.id.replace(".", "-");
    try {
      if (location.hash !== h) history.replaceState(null, "", h);
    } catch {}
    for (const [a, d] of [
      ["prevl", -1],
      ["prevm", -1],
      ["nextl", 1],
      ["nextm", 1],
    ]) {
      const n = near(l.id, d);
      $(a).disabled = !n;
      $(a).onclick = () => n && open(n.id, true);
    }
    list();
    $("items").querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
    drawer(false);
    const p = fresh ? 0 : store.get("pos", {})[l.id] || 0;
    await setAudio(p);
    if (p && cur === l.id) {
      $("toast").firstElementChild.textContent = "Continuing from " + fmt(p);
      $("toast").hidden = false;
      setTimeout(() => {
        $("toast").hidden = true;
      }, 7000);
    }
  }
  // one sentence back or on
  function jump(d) {
    if (!T) return;
    const t = au.currentTime;
    let i = at(t);
    if (d < 0 && t - T.t[i] < 1.5) i--;
    if (d > 0) i++;
    go(i < 0 ? 0 : i >= T.t.length ? T.d - 0.05 : T.t[i] + 0.01);
  }
  // ---- the words and symbols of this lesson
  let resume = false;
  function symbols() {
    const S = cache[cur];
    const pic = (m, col) => {
      const M = S.math[m],
        h = M.h + M.d;
      return `<svg viewBox="0 ${-M.h * 1000} ${M.w * 1000} ${h * 1000}" style="width:${M.w * 1.7}em;height:${h * 1.7}em;fill:${col}" aria-hidden="true">${M.p.map(([g, a, d, e, f, t, w, hh]) => `<g transform="translate(${e} ${-f}) scale(${a} ${-d})">${w ? `<rect width="${w}" height="${hh}"/>` : `<path d="${S.glyphs[g]}"/>`}</g>`).join("")}</svg>`;
    };
    $("symlist").innerHTML = S.symbols
      .map(
        (s) =>
          `<li><span class="sy">${pic(s.m, s.col)}</span><span><b>say “${esc(s.say)}”</b>${esc(s.mean)}</span></li>`,
      )
      .join("");
    $("wordlist").innerHTML = S.words.map((w) => `<li><b>${esc(w.word)}</b>${esc(w.mean)}</li>`).join("");
    $("symh").hidden = !S.symbols.length;
    $("wordh").hidden = !S.words.length;
    $("sym").hidden = !S.symbols.length && !S.words.length;
    syms(false);
  }
  const tall = mq("(max-width:900px) and (orientation:portrait)");
  function syms(v) {
    if (v && tall.matches && !over()) {
      $("symbox").scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    $("symbox").hidden = !v;
    $("sym").setAttribute("aria-expanded", v);
    if (v) {
      pop(false);
      resume = !au.paused;
      if (resume) pause();
    } else if (resume) {
      resume = false;
      play();
    }
    wake();
  }
  $("sym").onclick = () => syms($("symbox").hidden);
  $("symx").onclick = () => {
    syms(false);
    $("sym").focus();
  };
  // ---- three sizes: normal, filling the page, full screen. Phones held sideways always fill the page.
  let wide = false;
  const flat = mq("(max-height:500px) and (orientation:landscape)"),
    fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null,
    over = () => !!fsEl() || wide || flat.matches;
  function mode() {
    const f = !!fsEl(),
      o = over();
    player.classList.toggle("over", o);
    player.classList.toggle("fs", f);
    icon($("full"), f ? "unfull" : "full");
    $("full").setAttribute("aria-pressed", f);
    label($("full"), f ? "Leave full screen" : "Full screen", "F");
    icon($("wide"), wide ? "narrow" : "wide");
    $("wide").setAttribute("aria-pressed", wide);
    label($("wide"), wide ? "Normal size" : "Fill the page", "E");
    $("widem").textContent = wide ? "Close" : "Open";
    $("wide").disabled = f;
    caps();
    wake();
    size();
  }
  const setWide = (v) => {
    wide = v;
    if (v) drawer(false);
    mode();
  };
  async function full() {
    if (fsEl()) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      return;
    }
    if (wide && !canFull) {
      setWide(false);
      return;
    }
    const f = player.requestFullscreen || player.webkitRequestFullscreen;
    try {
      if (!f || !canFull) throw 0;
      await f.call(player);
      if (player.requestFullscreen && !fsEl()) throw 0;
      try {
        await screen.orientation?.lock?.("landscape");
      } catch {}
    } catch {
      canFull = false;
      setWide(true);
    }
  }
  let canFull = !!(player.requestFullscreen || player.webkitRequestFullscreen);
  $("full").onclick = full;
  $("wide").onclick = () => setWide(!wide);
  $("widem").onclick = () => {
    pop(false);
    setWide(!wide);
  };
  document.addEventListener("fullscreenchange", mode);
  document.addEventListener("webkitfullscreenchange", mode);
  flat.addEventListener("change", mode);
  tall.addEventListener("change", mode);
  // ---- controls that step aside. They stay while paused, while something is open, under the pointer, while dragging or used by keyboard.
  let idle = 0,
    onBar = false,
    byKey = false;
  const HIDE = 2600,
    busy = () =>
      au.paused ||
      !$("pop").hidden ||
      !$("symbox").hidden ||
      !$("end").hidden ||
      scrub !== null ||
      onBar ||
      (byKey && $("bar").contains(document.activeElement));
  function wake() {
    player.classList.remove("idle");
    clearTimeout(idle);
    idle = setTimeout(function f() {
      if (!over()) return;
      if (busy()) {
        idle = setTimeout(f, 500);
        return;
      }
      player.classList.add("idle");
    }, HIDE);
  }
  player.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") wake();
  });
  player.addEventListener("focusin", wake);
  player.addEventListener("pointerleave", () => {
    onBar = false;
  });
  $("bar").addEventListener("pointerenter", (e) => {
    onBar = e.pointerType !== "touch";
    wake();
  });
  $("bar").addEventListener("pointerleave", () => {
    onBar = false;
    wake();
  });
  addEventListener(
    "pointerdown",
    () => {
      byKey = false;
    },
    true,
  );
  // ---- the picture: click or tap plays, a double click fills the screen, a double tap at a side skips
  let tap = 0,
    tapX = 0,
    ate = false;
  const flash = (h) => {
    const f = $("flash");
    f.innerHTML = h;
    f.classList.remove("go1");
    void f.offsetWidth;
    f.classList.add("go1");
  };
  cv.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") {
      ate = false;
      return;
    }
    const n = performance.now(),
      r = cv.getBoundingClientRect(),
      x = (e.clientX - r.left) / (r.width || 1),
      was = player.classList.contains("idle");
    ate = was;
    if (n - tap < 320 && Math.abs(x - tapX) < 0.25 && (x < 0.35 || x > 0.65)) {
      ate = true;
      tap = 0;
      skip(x < 0.5 ? -10 : 10);
      if (undo) {
        undo = false;
        au.paused ? play() : pause();
      }
    } else {
      tap = n;
      tapX = x;
    }
    wake();
  });
  let undo = false;
  cv.onclick = (e) => {
    if (!$("pop").hidden) {
      pop(false);
      return;
    }
    if (ate) {
      ate = false;
      undo = false;
      return;
    }
    undo = e.pointerType === "touch";
    const p = au.paused;
    toggle();
    flash(svg(p ? "play" : "pause"));
  };
  cv.ondblclick = (e) => {
    if (e.pointerType !== "touch" && !tapTouch) full();
  };
  let tapTouch = false;
  addEventListener(
    "pointerdown",
    (e) => {
      tapTouch = e.pointerType === "touch";
    },
    true,
  );
  $("big").onclick = $("play").onclick = toggle;
  $("b10").onclick = () => skip(-10);
  $("f10").onclick = () => skip(10);
  $("over0").onclick = () => {
    $("toast").hidden = true;
    go(0);
  };
  // ---- the progress bar: hover shows a small preview, dragging moves the picture along
  const track = $("track"),
    where = (e) => {
      const r = track.getBoundingClientRect();
      return Math.max(0, Math.min(0.9995, (e.clientX - r.left) / (r.width || 1)));
    };
  function tip(e) {
    if (!T) return;
    const p = where(e),
      t = p * T.d,
      b = $("bar").getBoundingClientRect(),
      r = track.getBoundingClientRect(),
      w = $("tip").offsetWidth || 188,
      x = r.left - b.left + p * r.width;
    $("tip").hidden = false;
    $("tip").style.left = Math.max(w / 2 + 6, Math.min(b.width - w / 2 - 6, x)) + "px";
    const s = $("tip").querySelector("b");
    s.textContent = cache[cur].scenes[sceneAt(t)].name || "";
    $("tip").querySelector("span").textContent = fmt(t);
    peek = t;
    return t;
  }
  const untip = () => {
    if (scrub === null) {
      $("tip").hidden = true;
      track.classList.remove("on");
    }
  };
  let was = false;
  track.addEventListener("pointerdown", (e) => {
    if (!T || e.button > 0) return;
    e.preventDefault();
    track.focus({ preventScroll: true });
    track.setPointerCapture?.(e.pointerId);
    was = !au.paused;
    au.pause();
    endOff();
    track.classList.add("on");
    scrub = tip(e);
    dirty = true;
    wake();
  });
  track.addEventListener("pointermove", (e) => {
    if (scrub !== null) {
      scrub = tip(e);
      dirty = true;
    } else if (e.pointerType !== "touch") tip(e);
  });
  const drop = () => {
    if (scrub === null) return;
    const t = scrub;
    go(t);
    ct = au.currentTime;
    scrub = null;
    untip();
    if (was) play();
    wake();
  };
  track.addEventListener("pointerup", drop);
  track.addEventListener("pointercancel", drop);
  track.addEventListener("pointerleave", untip);
  // ---- end of the lesson: what comes next, with a countdown that can be stopped
  let cd = 0;
  const endOff = () => {
    clearInterval(cd);
    cd = 0;
    $("end").hidden = true;
  };
  function finish() {
    done.add(cur);
    store.set("done", [...done]);
    const m = store.get("pos", {});
    delete m[cur];
    store.set("pos", m);
    list();
    want = false;
    const n = near(cur, 1);
    $("endt").textContent = n ? "Lesson done. Next:" : "Lesson done";
    $("endn").textContent = n ? n.id + "  " + n.title : "That was the last lesson so far";
    $("endgo").hidden = !n;
    $("endgo").onclick = () => open(n.id, true, true);
    $("end").hidden = false;
    $("big").hidden = true;
    const auto = n && $("auto").checked;
    $("endno").hidden = !auto;
    $("ring").style.display = auto ? "" : "none";
    let s = 8;
    const show = () => {
      $("endgo").lastElementChild.textContent = cd || (auto && s === 8) ? `Play next in ${s}` : "Play next";
      $("ringv").style.strokeDashoffset = 100 - (s / 8) * 100;
    };
    if (auto) {
      cd = setInterval(() => {
        s--;
        if (s <= 0) {
          endOff();
          open(n.id, true, true);
        } else show();
      }, 1000);
    }
    show();
    $("endno").onclick = () => {
      clearInterval(cd);
      cd = 0;
      s = 0;
      $("endno").hidden = true;
      $("ring").style.display = "none";
      show();
    };
    wake();
  }
  $("endre").onclick = replay;
  au.onplay = au.onpause = () => {
    if (au.paused) keep();
    ui();
  };
  au.onseeked = () => {
    ct = au.currentTime;
    dirty = true;
  };
  au.onended = finish;
  addEventListener("pagehide", keep);
  // ---- settings: speed, voice, volume, captions
  let speed = store.get("speed", 1);
  const SP = [0.75, 1, 1.25, 1.5, 1.75, 2];
  $("speeds").innerHTML = SP.map((v) => `<button data-v="${v}">${v}×</button>`).join("");
  const setSpeed = (v) => {
    speed = v;
    au.playbackRate = au.defaultPlaybackRate = v;
    store.set("speed", v);
    for (const b of $("speeds").children) b.setAttribute("aria-pressed", +b.dataset.v === v);
  };
  $("speeds").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) setSpeed(+b.dataset.v);
  };
  setSpeed(SP.includes(speed) ? speed : 1);
  function pop(v) {
    $("pop").hidden = !v;
    $("set").setAttribute("aria-expanded", v);
    if (v && !$("symbox").hidden) syms(false);
    wake();
  }
  $("set").onclick = () => pop($("pop").hidden);
  addEventListener("pointerdown", (e) => {
    if (!$("pop").hidden && !e.target.closest("#pop,#set,#cv")) pop(false);
  });
  const vol = (v, m) => {
    au.volume = v;
    au.muted = m;
    $("volr").value = m ? 0 : v;
    icon($("mute"), m || !v ? "mute" : "vol");
    label($("mute"), m || !v ? "Sound on" : "Mute", "M");
    store.set("vol", v);
    store.set("muted", m);
  };
  $("volr").oninput = (e) => {
    const v = +e.target.value;
    vol(v || au.volume, !v);
  };
  $("mute").onclick = () => vol(au.volume || 1, !au.muted);
  au.volume = 0.5;
  if (au.volume !== 0.5) $("volr").hidden = true;
  vol(store.get("vol", 1), store.get("muted", false));
  // captions sit under the picture. When the picture fills the screen they start off, so nothing covers it; each place remembers its own choice.
  const capKey = () => (over() ? "capsBig" : "caps"),
    caps = () => {
      const v = store.get(capKey(), capMem[capKey()]);
      player.classList.toggle("nocap", !v);
      $("caps").setAttribute("aria-pressed", v);
      label($("caps"), v ? "Hide captions" : "Show captions", "C");
    },
    capMem = { caps: true, capsBig: false };
  $("caps").onclick = () => {
    const k = capKey(),
      v = !store.get(k, capMem[k]);
    capMem[k] = v;
    store.set(k, v);
    caps();
    size();
  };
  $("auto").checked = store.get("auto", true);
  $("auto").onchange = () => store.set("auto", $("auto").checked);
  $("voice").onchange = () => {
    store.set("voice", voice());
    const p = T ? au.currentTime / T.d : 0;
    want = !au.paused;
    list();
    const n = pick(cur);
    setAudio(n ? p * n.d : 0);
  };
  $("turn").hidden = store.get("noturn", false);
  $("turnx").onclick = () => {
    $("turn").hidden = true;
    store.set("noturn", true);
  };
  // ---- the lesson list: a side bar on a computer, a drawer on a phone or tablet
  const small = mq("(max-width:900px)");
  let side = store.get("side", true),
    dr = false;
  function lists() {
    const on = small.matches ? dr : side && !wide;
    B.classList.toggle("drawer", small.matches && dr);
    B.classList.toggle("noside", !small.matches && !side);
    $("scrim").hidden = !(small.matches && dr);
    $("list").inert = !on;
    for (const b of [$("menu"), $("menu2")]) {
      b.setAttribute("aria-expanded", on);
      b.setAttribute("aria-label", on ? "Hide the lesson list" : "Show the lesson list");
      b.title = on ? "Hide the lesson list (B)" : "Show the lesson list (B)";
    }
  }
  function drawer(v) {
    dr = v;
    lists();
  }
  const sideBar = () => {
    if (small.matches) {
      drawer(!dr);
      if (dr) $("listx").focus();
    } else if (wide) {
      side = true;
      setWide(false);
      lists();
    } else {
      side = !side;
      store.set("side", side);
      lists();
    }
  };
  $("menu").onclick = $("menu2").onclick = sideBar;
  $("scrim").onclick = () => drawer(false);
  $("listx").onclick = () => {
    drawer(false);
    $("menu").focus();
  };
  small.addEventListener("change", () => {
    dr = false;
    lists();
  });
  $("items").onclick = (e) => {
    const a = e.target.closest("a");
    if (a) {
      e.preventDefault();
      open(a.dataset.id, true);
    }
  };
  addEventListener("keydown", (e) => {
    byKey = true;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === "Escape") {
      if (!$("pop").hidden) {
        pop(false);
        $("set").focus();
      } else if (!$("symbox").hidden && !tall.matches) syms(false);
      else if (dr) drawer(false);
      else if (wide && !fsEl()) setWide(false);
      return;
    }
    if (e.target.matches?.("select,input[type=range]")) return;
    const F = {
      ArrowRight: () => (e.shiftKey ? jump(1) : skip(10)),
      ArrowLeft: () => (e.shiftKey ? jump(-1) : skip(-10)),
      n: () => $("nextl").click(),
      p: () => $("prevl").click(),
      f: full,
      e: () => $("wide").click(),
      b: () => {
        if (!fsEl()) sideBar();
      },
      c: () => $("caps").click(),
      s: () => {
        if (!$("sym").hidden) $("sym").click();
      },
      m: () => $("mute").click(),
      k: toggle,
    };
    if (k === " ") {
      if (!e.target.matches?.("button,a,input")) {
        e.preventDefault();
        toggle();
      }
    } else if (F[k]) {
      e.preventDefault();
      F[k]();
    }
    wake();
  });
  addEventListener("hashchange", () => {
    const id = location.hash.slice(2).replace("-", ".");
    if (id && id !== cur) open(id);
  });
  new ResizeObserver(size).observe(cv);
  (async () => {
    const names = window.VOICES || [];
    await Promise.all(names.map((n) => add("audio/" + n + "/timings.js").catch(() => {})));
    const have = names.filter((n) => V[n]);
    for (const n of have) {
      const o = document.createElement("option");
      o.value = n;
      o.textContent = V[n].name;
      $("voice").append(o);
    }
    const sv = store.get("voice", have[0]);
    $("voice").value = have.includes(sv) ? sv : have[0] || "";
    $("vw").hidden = have.length < 2;
    lists();
    mode();
    await Promise.race([
      Promise.all(
        ["600 20px FR", "500 20px FR", "600 20px NU", "800 20px NU"].map((f) => document.fonts?.load(f)),
      ).catch(() => {}),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
    document.fonts?.ready.then(() => {
      dirty = true;
    });
    size();
    requestAnimationFrame(tick);
    open(location.hash.slice(2).replace("-", ".") || store.get("last", "1.1"));
  })();
}
