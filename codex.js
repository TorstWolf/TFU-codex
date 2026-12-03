/* Codex viewer — reads window.CODEX (from lore.js) and renders a drill-down encyclopedia.
   You shouldn't need to edit this file to add lore; edit lore.js instead. */
(() => {
  const C = window.CODEX;
  const $ = (sel) => document.querySelector(sel);

  // ---------- index the data ----------
  const byId = new Map();
  const kids = new Map();
  for (const e of C.entries) {
    if (byId.has(e.id)) console.warn(`[codex] duplicate id "${e.id}" — the later one wins`);
    byId.set(e.id, e);
  }
  for (const e of C.entries) {
    if (!e.parent) continue;
    if (!byId.has(e.parent)) { console.warn(`[codex] "${e.id}" has unknown parent "${e.parent}"`); continue; }
    if (!kids.has(e.parent)) kids.set(e.parent, []);
    kids.get(e.parent).push(e);
  }
  const root = C.entries.find((e) => !e.parent);
  const typeOrder = Object.keys(C.types);
  const typeLabel = (t, plural) => {
    const def = C.types[t];
    if (!def) return t ? t[0].toUpperCase() + t.slice(1) : "Entry";
    return plural ? def[1] : def[0];
  };
  const children = (id) => kids.get(id) || [];
  const countDescendants = (id) => children(id).reduce((n, k) => n + 1 + countDescendants(k.id), 0);

  // Entries that mention this one in their "related" list also show up here.
  const backlinks = new Map();
  for (const e of C.entries) for (const r of e.related || []) {
    if (!backlinks.has(r)) backlinks.set(r, []);
    backlinks.get(r).push(e.id);
  }

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const href = (id) => "#/" + encodeURIComponent(id);
  const initials = (name) => name.replace(/^The\s+/i, "").split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  // manga chapters: { title, pages: [...] } or { title, dir, count, ext } for files named 01.webp, 02.webp …
  const mangaPages = (ch) => ch.pages || Array.from({ length: ch.count }, (_, i) => ch.dir + String(i + 1).padStart(2, "0") + "." + (ch.ext || "webp"));
  const readHref = (id, ch, page) => `#/${encodeURIComponent(id)}/read/${ch}/${page}`;
  const readKey = (id, ch) => `codex-read:${id}:${ch}`;

  function path(e) {
    const out = [];
    for (let cur = e; cur; cur = cur.parent ? byId.get(cur.parent) : null) {
      out.unshift(cur);
      if (out.length > 50) break; // guards against parent loops
    }
    return out;
  }
  // nearest entry (itself first, then upwards) that has the given field
  const nearest = (e, field, skipSelf) => {
    const p = path(e).reverse();
    return p.slice(skipSelf ? 1 : 0).find((x) => x[field]) || null;
  };

  // ---------- faction themes ----------
  const themes = C.themes || {};
  const themeOf = (e) => themes[nearest(e, "theme")?.theme] || themes.default || {};
  const fontStack = (t) => (t.font ? `'${t.font}', var(--ui)` : "var(--ui)"); // single quotes: used inside style="…"
  const pageVars = (t) => ({
    "--accent": t.accent, "--accent-2": t.accent2 || t.accent,
    "--display": fontStack(t), "--display-tracking": t.tracking || "-.01em", "--display-case": t.caps ? "uppercase" : "none",
  });
  const cardStyle = (e) => {
    const t = themeOf(e);
    return `--a:${t.accent};--a2:${t.accent2 || t.accent};--cfont:${fontStack(t)};--ctrack:${t.tracking || "-.01em"};--ccase:${t.caps ? "uppercase" : "none"}`;
  };
  function applyTheme(e) {
    const vars = pageVars(themeOf(e));
    for (const [k, v] of Object.entries(vars)) if (v) document.documentElement.style.setProperty(k, v);
  }

  // ---------- text ----------
  // Paragraphs separated by blank lines; a block whose lines all start with "- " or "1. " becomes a list.
  function blocks(text) {
    const paras = (Array.isArray(text) ? text : String(text || "").split(/\n\s*\n/)).map((p) => p.trim()).filter(Boolean);
    return paras.map((p, i) => {
      const lines = p.split("\n").map((l) => l.trim());
      if (lines.every((l) => /^- /.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
      if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      return `<p${i === 0 ? ' class="lead"' : ""}>${inline(lines.join(" "))}</p>`;
    }).join("");
  }
  // Escapes text, then turns **bold**, [[id]] and [[id|label]] into markup.
  function inline(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, id, label) => {
      const t = byId.get(id.trim());
      return t
        ? `<a href="${href(t.id)}">${label || esc(t.name)}</a>`
        : `<span class="missing" title="No entry yet">${label || id}</span>`;
    });
  }

  // ---------- cards ----------
  function card(e) {
    const n = countDescendants(e.id);
    let thumb;
    if (e.image) thumb = `<img class="photo" src="${esc(e.image)}" alt="" loading="lazy">${e.emblem ? `<img class="badge" src="${esc(e.emblem)}" alt="">` : ""}${e.imageWip ? `<span class="wip" title="Placeholder artwork, not final">WIP art</span>` : ""}`;
    else if (e.emblem) thumb = `<img class="mark" src="${esc(e.emblem)}" alt="">`;
    else thumb = `<span class="initials">${esc(initials(e.name))}</span>`;
    return `<a class="card" href="${href(e.id)}" style="${cardStyle(e)}">
      <div class="thumb">${thumb}</div>
      <div class="meta">
        <span class="sub">${esc(typeLabel(e.type))}</span>
        <h3>${esc(e.name)}</h3>
        ${e.summary ? `<p>${esc(e.summary)}</p>` : ""}
        ${n ? `<span class="count">${n} ${n === 1 ? "entry" : "entries"} within →</span>` : ""}
      </div>
    </a>`;
  }

  // ---------- page ----------
  function render(id) {
    const e = byId.get(id) || (id ? null : root);
    const view = $("#view");
    if (!e) {
      view.innerHTML = `<p class="empty">No entry called “${esc(id)}” exists yet.</p><a href="#/">Back to ${esc(root.name)}</a>`;
      document.title = C.title;
      return;
    }
    applyTheme(e);

    const trail = path(e);
    const crumbs = trail.map((p, i) => i === trail.length - 1
      ? `<span aria-current="page">${esc(p.name)}</span>`
      : `<a href="${href(p.id)}">${esc(p.name)}</a><span class="sep">/</span>`).join("");

    const owner = nearest(e, "emblem", true); // faction this entry belongs to
    const partOf = owner ? `<a class="part-of" href="${href(owner.id)}"><img src="${esc(owner.emblem)}" alt="">${esc(owner.name)}</a>` : "";
    const watermarkSrc = e.emblem || owner?.emblem;

    const hero = `<header class="hero${e.image ? " has-image" : ""}">
        ${e.image && e.imageWip ? `<span class="wip hero-wip" title="This picture is a placeholder and may change">Work-in-progress artwork</span>` : ""}
        ${e.image ? `<img class="hero-img" src="${esc(e.image)}" alt="${esc(e.name)}" title="View full picture">`
                  : watermarkSrc && !e.emblem ? `<img class="watermark" src="${esc(watermarkSrc)}" alt="">` : ""}
        <div class="hero-body">
          ${e.emblem || e.logo ? `<img class="hero-mark" src="${esc(e.emblem || e.logo)}" alt="${esc(e.name)} emblem">` : ""}
          <div>
            <div class="kind">${esc(typeLabel(e.type))}${partOf}${e.status ? `<span class="status" title="Not final canon yet">${esc(e.status)}</span>` : ""}</div>
            <h1>${esc(e.name)}</h1>
            ${e.tagline ? `<p class="tagline">${esc(e.tagline)}</p>` : ""}
          </div>
        </div>
      </header>`;

    const facts = e.facts && Object.keys(e.facts).length
      ? `<aside class="facts"><h2>At a glance</h2><dl>${Object.entries(e.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join("")}</dl></aside>`
      : "";
    const bodyHtml = blocks(e.body);
    const body = `<div class="body">${bodyHtml || (e.summary ? `<p class="lead">${esc(e.summary)}</p>` : `<p class="empty">This entry hasn't been written yet.</p>`)}</div>`;

    // children grouped by type, in the order the types are listed in lore.js
    const groups = new Map();
    for (const k of children(e.id)) {
      if (!groups.has(k.type)) groups.set(k.type, []);
      groups.get(k.type).push(k);
    }
    const ordered = [...groups.keys()].sort((a, b) => {
      const ia = typeOrder.indexOf(a), ib = typeOrder.indexOf(b);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
    const childHtml = ordered.map((t) => {
      const list = groups.get(t);
      return `<section class="group"><h2>${esc(typeLabel(t, true))} <small>${list.length}</small></h2>
        <div class="cards">${list.map(card).join("")}</div></section>`;
    }).join("");

    const rel = [...new Set([...(e.related || []), ...(backlinks.get(e.id) || [])])]
      .map((r) => byId.get(r)).filter(Boolean).filter((r) => r.id !== e.id);
    const relHtml = rel.length
      ? `<section class="group"><h2>Related</h2><div class="chips">${rel.map((r) => `<a class="chip" style="--a:${themeOf(r).accent}" href="${href(r.id)}">${esc(r.name)}<small>${esc(typeLabel(r.type))}</small></a>`).join("")}</div></section>`
      : "";

    const parent = e.parent && byId.get(e.parent);

    // gallery: [{ src, thumb?, caption }] — opens full size in the lightbox
    const gallery = e.gallery && e.gallery.length
      ? `<section class="group"><h2>${esc(e.galleryTitle || "Gallery")} <small>${e.gallery.length}</small></h2>
          ${e.galleryNote ? `<p class="gallery-note">${inline(e.galleryNote)}</p>` : ""}
          <div class="gallery">${e.gallery.map((g) => `<figure><button type="button" data-full="${esc(g.src)}" aria-label="View ${esc(g.caption || "picture")} full size"><img src="${esc(g.thumb || g.src)}" alt="${esc(g.caption || "")}" loading="lazy"></button>${g.caption ? `<figcaption>${inline(g.caption)}</figcaption>` : ""}</figure>`).join("")}</div>
        </section>`
      : "";

    // manga: chapters that open in the built-in reader
    const manga = e.manga && e.manga.length
      ? `<section class="group manga"><h2>${esc(e.mangaTitle || "Read the manga")} <small>${e.manga.length} ${e.manga.length === 1 ? "chapter" : "chapters"}</small></h2>
          <div class="manga-list">${e.manga.map((ch, i) => mangaCard(e, ch, i + 1)).join("")}</div>
        </section>`
      : "";

    view.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
      ${hero}
      <div class="content${facts ? "" : " solo"}">${body}${facts}</div>
      ${manga}
      ${gallery}
      ${childHtml}
      ${relHtml}
      ${parent ? `<a class="up" href="${href(parent.id)}">↑ Back to ${esc(parent.name)}</a>` : ""}
    `;
    view.querySelector(".hero-img")?.addEventListener("click", () => openLightbox(e.image));
    view.querySelectorAll(".gallery button").forEach((b) => b.addEventListener("click", () => openLightbox(b.dataset.full)));
    document.title = `${e.name} · ${C.title}`;
    renderTree(e);
  }

  function mangaCard(e, ch, n) {
    const pages = mangaPages(ch);
    const saved = Math.min(+(store.get(readKey(e.id, n)) || 0), pages.length);
    const resume = saved > 1 && saved < pages.length;
    return `<a class="manga-card" data-ch="${n}" href="${readHref(e.id, n, resume ? saved : 1)}">
        <img src="${esc(ch.thumb || pages[0])}" alt="" loading="lazy">
        <span class="meta">
          <span class="sub">Chapter ${n}</span>
          <strong>${esc(ch.title)}</strong>
          <span class="muted">${esc(ch.note || `${pages.length} pages`)}</span>
          <span class="go">${resume ? `Continue at page ${saved} →` : "Read →"}</span>
        </span>
      </a>`;
  }

  // ---------- manga reader ----------
  // Lives at #/<entry>/read/<chapter>/<page>. Turning pages replaces that address instead of adding to the
  // history, so the browser's Back button closes the reader in one step.
  const R = { el: null, entry: null, ch: 0, pages: [], i: 0, mode: "page", fromPage: false, lastFocus: null, io: null };
  const readerOpen = () => R.el && !R.el.hidden;

  function buildReader() {
    const el = document.createElement("div");
    el.className = "reader";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Manga reader");
    el.innerHTML = `
      <div class="reader-bar reader-top">
        <div class="reader-title"><strong></strong><span></span></div>
        <div class="reader-tools">
          <button type="button" class="reader-mode" title="Switch between single pages and one long scroll"></button>
          <button type="button" class="reader-close" aria-label="Close the reader" title="Close (Esc)">✕</button>
        </div>
      </div>
      <div class="reader-stage">
        <img class="reader-page" alt="" draggable="false">
        <button type="button" class="reader-zone prev" aria-label="Previous page" tabindex="-1"></button>
        <button type="button" class="reader-zone next" aria-label="Next page" tabindex="-1"></button>
      </div>
      <div class="reader-scroll" hidden></div>
      <div class="reader-bar reader-bottom">
        <button type="button" class="reader-btn prev" aria-label="Previous page">‹</button>
        <input type="range" class="reader-slider" min="1" value="1" aria-label="Page">
        <span class="reader-count" aria-live="polite"></span>
        <button type="button" class="reader-btn next" aria-label="Next page">›</button>
      </div>`;
    document.body.appendChild(el);
    R.el = el;

    el.querySelector(".reader-close").addEventListener("click", requestClose);
    el.querySelector(".reader-mode").addEventListener("click", () => setMode(R.mode === "page" ? "scroll" : "page", true));
    el.querySelectorAll(".prev").forEach((b) => b.addEventListener("click", () => go(R.i - 1)));
    el.querySelectorAll(".next").forEach((b) => b.addEventListener("click", () => go(R.i + 1)));
    el.querySelector(".reader-slider").addEventListener("input", (ev) => go(+ev.target.value - 1));

    // swipe left and right in page mode (one finger only, so pinch-zoom still works)
    const stage = el.querySelector(".reader-stage");
    let tx = null, ty = 0;
    stage.addEventListener("touchstart", (ev) => { tx = ev.touches.length === 1 ? ev.touches[0].clientX : null; ty = ev.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", (ev) => {
      if (tx === null || (window.visualViewport && visualViewport.scale > 1.05)) return;
      const dx = ev.changedTouches[0].clientX - tx, dy = ev.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(R.i + (dx < 0 ? 1 : -1));
    });

    document.addEventListener("keydown", (ev) => {
      if (!readerOpen()) return;
      if (ev.key === "Escape") { ev.preventDefault(); requestClose(); return; }
      if (R.mode !== "page" || ev.target.classList?.contains("reader-slider")) return;
      const k = ev.key;
      if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "d" || k === "D") { ev.preventDefault(); go(R.i + 1); }
      else if (k === "ArrowLeft" || k === "PageUp" || k === "a" || k === "A") { ev.preventDefault(); go(R.i - 1); }
      else if (k === "Home") { ev.preventDefault(); go(0); }
      else if (k === "End") { ev.preventDefault(); go(R.pages.length - 1); }
    });
  }

  function openReader(e, chNum, page, fromPage) {
    if (!R.el) buildReader();
    const ch = e.manga[chNum - 1];
    const sameChapter = readerOpen() && R.entry === e && R.ch === chNum;
    R.entry = e; R.ch = chNum; R.pages = mangaPages(ch);
    R.i = Math.max(0, Math.min(R.pages.length - 1, (page || 1) - 1));
    if (!sameChapter) {
      R.fromPage = fromPage;
      R.lastFocus = document.activeElement;
      R.el.querySelector(".reader-title strong").textContent = e.name;
      R.el.querySelector(".reader-title span").textContent = `Chapter ${chNum}: ${ch.title}`;
      const slider = R.el.querySelector(".reader-slider");
      slider.max = R.pages.length;
      const list = R.el.querySelector(".reader-scroll");
      list.innerHTML = R.pages.map((src, i) => `<img src="${esc(src)}" alt="${esc(`${ch.title}, page ${i + 1} of ${R.pages.length}`)}" data-i="${i}" loading="lazy" decoding="async" width="1086" height="1448">`).join("");
      R.el.hidden = false;
      document.documentElement.classList.add("reader-open");
      const saved = store.get("codex-reader-mode");
      setMode(saved === "page" || saved === "scroll" ? saved : innerWidth < 700 ? "scroll" : "page", false);
      R.el.querySelector(".reader-close").focus({ preventScroll: true });
    }
    show();
  }

  function setMode(mode, remember) {
    R.mode = mode;
    if (remember) store.set("codex-reader-mode", mode);
    R.el.classList.toggle("mode-scroll", mode === "scroll");
    R.el.querySelector(".reader-scroll").hidden = mode !== "scroll";
    const btn = R.el.querySelector(".reader-mode");
    btn.textContent = mode === "scroll" ? "Pages" : "Scroll";
    btn.setAttribute("aria-label", mode === "scroll" ? "Show one page at a time" : "Show all pages in one long scroll");
    if (R.io) { R.io.disconnect(); R.io = null; }
    if (mode === "scroll") {
      const list = R.el.querySelector(".reader-scroll");
      // the page that crosses the middle of the screen is the current one
      R.io = new IntersectionObserver((entries) => {
        for (const en of entries) if (en.isIntersecting) { R.i = +en.target.dataset.i; show(); }
      }, { root: list, rootMargin: "-45% 0px -45% 0px" });
      list.querySelectorAll("img").forEach((img) => R.io.observe(img));
      requestAnimationFrame(() => list.querySelector(`img[data-i="${R.i}"]`)?.scrollIntoView({ block: "start" }));
    }
    show();
  }

  function go(i) {
    if (i < 0 || i >= R.pages.length) return;
    R.i = i;
    if (R.mode === "scroll") R.el.querySelector(`.reader-scroll img[data-i="${i}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" });
    show();
  }

  function show() {
    const n = R.pages.length, i = R.i;
    if (R.mode === "page") {
      const img = R.el.querySelector(".reader-page");
      img.src = R.pages[i];
      img.alt = `${R.entry.manga[R.ch - 1].title}, page ${i + 1} of ${n}`;
      for (const j of [i + 1, i + 2, i - 1]) if (j >= 0 && j < n) new Image().src = R.pages[j]; // preload neighbours
    }
    R.el.querySelector(".reader-count").textContent = `${i + 1} / ${n}`;
    R.el.querySelector(".reader-slider").value = i + 1;
    R.el.querySelectorAll(".prev").forEach((b) => (b.disabled = i === 0));
    R.el.querySelectorAll(".next").forEach((b) => (b.disabled = i === n - 1));
    store.set(readKey(R.entry.id, R.ch), String(i + 1));
    const target = readHref(R.entry.id, R.ch, i + 1);
    if (location.hash !== target) history.replaceState(null, "", target);
  }

  function closeReader() {
    if (!readerOpen()) return;
    R.el.hidden = true;
    document.documentElement.classList.remove("reader-open");
    if (R.io) { R.io.disconnect(); R.io = null; }
    R.el.querySelector(".reader-scroll").innerHTML = "";
    // the chapter card now offers to continue where the reader stopped
    const card = document.querySelector(`.manga-card[data-ch="${R.ch}"]`);
    if (card && R.entry) {
      card.outerHTML = mangaCard(R.entry, R.entry.manga[R.ch - 1], R.ch);
      document.querySelector(`.manga-card[data-ch="${R.ch}"]`)?.focus({ preventScroll: true });
    } else R.lastFocus?.focus?.({ preventScroll: true });
  }

  // opened from the entry page: step back in the history; opened from a link: just show the entry page
  function requestClose() {
    if (R.fromPage) history.back();
    else { history.replaceState(null, "", href(R.entry.id)); closeReader(); }
  }

  // ---------- lightbox ----------
  const lb = $("#lightbox");
  function openLightbox(src) { lb.querySelector("img").src = src; lb.hidden = false; }
  lb.addEventListener("click", () => { lb.hidden = true; });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") lb.hidden = true; });

  // ---------- side index ----------
  const open = new Set();
  const chevron = `<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function renderTree(current) {
    for (const p of path(current)) open.add(p.id);
    const node = (e) => {
      const ks = children(e.id);
      const isOpen = open.has(e.id);
      return `<li><div class="row">
          ${ks.length ? `<button class="tog" data-id="${esc(e.id)}" aria-expanded="${isOpen}" aria-label="Toggle ${esc(e.name)}">${chevron}</button>` : `<span class="spacer"></span>`}
          <a href="${href(e.id)}"${e.id === current.id ? ' class="current" aria-current="page"' : ""}>${e.emblem ? `<img src="${esc(e.emblem)}" alt="">` : ""}<span>${esc(e.name)}</span></a>
        </div>${ks.length && isOpen ? `<ul>${ks.map(node).join("")}</ul>` : ""}</li>`;
    };
    $("#tree").innerHTML = `<ul>${node(root)}</ul>`;
    $("#tree").querySelector(".current")?.scrollIntoView({ block: "nearest" });
  }
  $("#tree").addEventListener("click", (ev) => {
    const btn = ev.target.closest(".tog");
    if (btn) {
      const id = btn.dataset.id;
      open.has(id) ? open.delete(id) : open.add(id);
      renderTree(byId.get(currentId()) || root);
    } else if (ev.target.closest("a")) setDrawer(false);
  });

  // ---------- search ----------
  const q = $("#q"), results = $("#results");
  let hits = [], sel = 0;
  function search() {
    const term = q.value.trim().toLowerCase();
    if (!term) { results.hidden = true; return; }
    const score = (e) => {
      const n = e.name.toLowerCase();
      if (n === term) return 0;
      if (n.startsWith(term)) return 1;
      if (n.includes(term)) return 2;
      if ([e.tagline, e.summary, ...Object.values(e.facts || {})].join(" ").toLowerCase().includes(term)) return 3;
      return -1;
    };
    hits = C.entries.map((e) => [score(e), e]).filter(([s]) => s >= 0).sort((a, b) => a[0] - b[0]).slice(0, 10).map(([, e]) => e);
    sel = 0;
    results.innerHTML = hits.length
      ? hits.map((e, i) => `<li><a href="${href(e.id)}"${i === 0 ? ' class="active"' : ""}><span class="dot" style="--a:${themeOf(e).accent}"></span><span>${esc(e.name)}<small>${esc(typeLabel(e.type))} · ${path(e).slice(0, -1).map((p) => esc(p.name)).join(" / ") || "—"}</small></span></a></li>`).join("")
      : `<li class="none">Nothing found</li>`;
    results.hidden = false;
  }
  q.addEventListener("input", search);
  q.addEventListener("keydown", (ev) => {
    const links = results.querySelectorAll("a");
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if (!links.length) return;
      links[sel]?.classList.remove("active");
      sel = (sel + (ev.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links[sel].classList.add("active");
    } else if (ev.key === "Enter" && hits[sel]) {
      location.hash = href(hits[sel].id);
      closeSearch();
    } else if (ev.key === "Escape") closeSearch();
  });
  results.addEventListener("click", (ev) => { if (ev.target.closest("a")) closeSearch(); });
  document.addEventListener("click", (ev) => { if (!ev.target.closest(".search")) results.hidden = true; });
  function closeSearch() { q.value = ""; results.hidden = true; q.blur(); }
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "/" && document.activeElement !== q) { ev.preventDefault(); q.focus(); }
  });

  // ---------- light / dark ----------
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const saved = store.get("codex-theme");
  if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
  $("#themeBtn").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    store.set("codex-theme", next);
  });

  // ---------- mobile drawer ----------
  function setDrawer(on) {
    document.body.classList.toggle("tree-open", on);
    $("#treeBtn").setAttribute("aria-expanded", on);
    $("#scrim").hidden = !on;
  }
  $("#treeBtn").addEventListener("click", () => setDrawer(!document.body.classList.contains("tree-open")));
  $("#scrim").addEventListener("click", () => setDrawer(false));

  // ---------- routing ----------
  const currentId = () => decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  let shownId = null; // the entry currently drawn in the page
  function route() {
    const raw = currentId();
    const m = raw.match(/^(.+)\/read\/(\d+)(?:\/(\d+))?$/);
    const id = m ? m[1] : raw;
    const e = byId.get(id);
    if (m && e && e.manga && e.manga[+m[2] - 1]) {
      const fromPage = shownId === id;
      if (!fromPage) { render(id); shownId = id; window.scrollTo(0, 0); }
      openReader(e, +m[2], +(m[3] || 1), fromPage);
      return;
    }
    if (readerOpen()) {
      closeReader();
      if (id === shownId) return; // Back from the reader: keep the page where it was
    }
    render(id);
    shownId = id;
    window.scrollTo(0, 0);
  }

  $("#brand").textContent = C.title;
  if (C.backLink?.href) {
    const b = $("#back");
    b.href = C.backLink.href;
    b.textContent = C.backLink.label;
    b.hidden = false;
  }
  window.addEventListener("hashchange", route);
  route();
})();
