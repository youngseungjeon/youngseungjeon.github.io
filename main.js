/* ==========================================================================
   Renders news, publications, and service from data.js, highlights the
   current menu item, and runs the paper filters.
   You should not need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  // data.js declares these with const, so read them by name.
  const news = typeof NEWS !== "undefined" ? NEWS : [];
  const newsTypes = typeof NEWS_TYPES !== "undefined" ? NEWS_TYPES : {};
  const topics = typeof TOPICS !== "undefined" ? TOPICS : {};
  const pubs = typeof PUBLICATIONS !== "undefined" ? PUBLICATIONS : [];
  const service = typeof SERVICE !== "undefined" ? SERVICE : [];
  const me = typeof ME !== "undefined" ? ME : "";

  const NEWS_VISIBLE = 5;
  const GRAY = "#7b8394";
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July",
                       "August", "September", "October", "November", "December"];
  const LINK_LABELS = {
    paper: "paper", arxiv: "arXiv", pdf: "pdf", code: "code", dataset: "dataset", data: "data",
    video: "video", slides: "slides", talk: "talk", project: "project page", demo: "demo", poster: "poster",
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = (id) => document.getElementById(id);

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function formatMonth(value) {
    const [year, month] = String(value).split("-");
    return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
  }

  // Blend a 6-digit hex color with white. amount is the share of white (0–1).
  function tint(hex, amount) {
    const n = parseInt(String(hex).replace("#", ""), 16);
    if (Number.isNaN(n)) return "#f5f6f8";
    const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (255 - c) * amount));
    return `rgb(${rgb.join(",")})`;
  }

  const topicColor = (topic) => topics[topic] || GRAY;

  /* ---------- email (assembled here to keep it away from simple scrapers) ---------- */

  document.querySelectorAll("a[data-user][data-domain]").forEach((a) => {
    a.href = `mailto:${a.dataset.user}@${a.dataset.domain}`;
  });

  /* ---------- news ---------- */

  function renderNews() {
    const list = byId("news-list");
    const button = byId("news-more");
    if (!list) return;

    const items = news.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    list.innerHTML = items.map((item, i) => {
      const color = newsTypes[item.type] || GRAY;
      const badge = item.type
        ? `<span class="badge" style="--badge-ink:${color};--badge-bg:${tint(color, 0.9)}">${esc(item.type)}</span>`
        : "";
      return `<li class="news-item"${i >= NEWS_VISIBLE ? " hidden" : ""}>` +
        `<time class="news-date" datetime="${esc(item.date)}">${esc(formatMonth(item.date))}</time>` +
        `<p class="news-text">${badge}${item.text}</p></li>`;
    }).join("");

    if (!button || items.length <= NEWS_VISIBLE) return;
    let open = false;
    const sync = () => {
      list.querySelectorAll(".news-item").forEach((li, i) => { li.hidden = !open && i >= NEWS_VISIBLE; });
      button.textContent = open ? "Show less" : `Show all ${items.length}`;
      button.setAttribute("aria-expanded", String(open));
    };
    button.hidden = false;
    button.addEventListener("click", () => { open = !open; sync(); });
    sync();
  }

  /* ---------- generated thumbnails: a small molecule-like graph per paper ---------- */

  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let tileCount = 0;

  function tileSVG(pub) {
    const W = 320;
    const H = 180;
    const color = topicColor((pub.topics || [])[0]);
    const label = pub.short || String(pub.title || "").split(":")[0];
    const size = Math.max(16, Math.min(30, Math.floor(200 / (Math.max(label.length, 1) * 0.6))));
    const labelWidth = label.length * size * 0.6;
    const rand = seededRandom(hashString(String(pub.id || pub.title || label)));

    // atoms, kept clear of the label in the lower left
    const atoms = [];
    const target = 8 + Math.floor(rand() * 4);
    for (let tries = 0; atoms.length < target && tries < 800; tries++) {
      const x = 26 + rand() * (W - 52);
      const y = 22 + rand() * (H - 44);
      if (x < labelWidth + 46 && y > H - size - 46) continue;
      if (atoms.every((q) => Math.hypot(q.x - x, q.y - y) > 36)) atoms.push({ x, y });
    }

    // bonds: a minimum spanning tree, plus one or two short extra bonds that close rings
    const dist = (i, j) => Math.hypot(atoms[i].x - atoms[j].x, atoms[i].y - atoms[j].y);
    const bonds = [];
    const joined = [0];
    const waiting = atoms.map((_, i) => i).slice(1);
    while (waiting.length) {
      let best = null;
      for (const i of joined) {
        for (const j of waiting) {
          const d = dist(i, j);
          if (!best || d < best.d) best = { i, j, d };
        }
      }
      bonds.push([best.i, best.j]);
      joined.push(best.j);
      waiting.splice(waiting.indexOf(best.j), 1);
    }
    const bonded = (i, j) => bonds.some(([a, b]) => (a === i && b === j) || (a === j && b === i));
    const spare = [];
    for (let i = 0; i < atoms.length; i++) {
      for (let j = i + 1; j < atoms.length; j++) if (!bonded(i, j)) spare.push([i, j, dist(i, j)]);
    }
    spare.sort((a, b) => a[2] - b[2]);
    spare.slice(0, 1 + Math.floor(rand() * 2)).forEach(([i, j, d]) => { if (d < 90) bonds.push([i, j]); });

    const segment = (a, b, offset) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const ox = (-dy / len) * offset;
      const oy = (dx / len) * offset;
      const s = offset ? 0.2 : 0;
      const e = offset ? 0.8 : 1;
      return `<line x1="${(a.x + dx * s + ox).toFixed(1)}" y1="${(a.y + dy * s + oy).toFixed(1)}" ` +
             `x2="${(a.x + dx * e + ox).toFixed(1)}" y2="${(a.y + dy * e + oy).toFixed(1)}"/>`;
    };

    let bondMarkup = "";
    bonds.forEach(([i, j]) => {
      bondMarkup += segment(atoms[i], atoms[j], 0);
      if (rand() < 0.3) bondMarkup += segment(atoms[i], atoms[j], 5); // double bond
    });
    const atomMarkup = atoms.map((a) => {
      const filled = rand() < 0.3;
      return `<circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="${filled ? 5.5 : 4}" ` +
             `fill="${filled ? color : "#fff"}" stroke="${color}" stroke-width="1.8"/>`;
    }).join("");

    const gradientId = `tile-grad-${++tileCount}`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
      `<defs><linearGradient id="${gradientId}" x1="0" y1="1" x2="1" y2="0">` +
      `<stop offset="0" stop-color="${tint(color, 0.9)}"/><stop offset="1" stop-color="${tint(color, 0.78)}"/>` +
      `</linearGradient></defs>` +
      `<rect width="${W}" height="${H}" fill="url(#${gradientId})"/>` +
      `<g stroke="${color}" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round">${bondMarkup}</g>` +
      `<g>${atomMarkup}</g>` +
      `<text x="20" y="${H - 22}" fill="${color}" font-family="'IBM Plex Mono', ui-monospace, monospace" ` +
      `font-size="${size}" font-weight="600">${esc(label)}</text>` +
      `</svg>`;
  }

  /* ---------- publications ---------- */

  const state = { topic: null, year: null };
  const ordered = pubs
    .map((p, i) => Object.assign({ _order: i }, p))
    .sort((a, b) => (b.year || 0) - (a.year || 0) || a._order - b._order);

  function authorsHTML(list) {
    return (list || []).map((raw) => {
      const name = String(raw).replace(/[*†‡]+$/, "");
      const mark = String(raw).slice(name.length);
      const html = name.trim() === me ? `<span class="me grad-text">${esc(name)}</span>` : esc(name);
      return html + (mark ? `<sup>${esc(mark)}</sup>` : "");
    }).join(", ");
  }

  function mainLink(links) {
    if (!links) return "";
    return links.paper || links.arxiv || links.pdf || Object.values(links).find(Boolean) || "";
  }

  function cardHTML(pub) {
    const ext = 'target="_blank" rel="noopener"';
    const href = mainLink(pub.links);
    const art = pub.image
      ? `<img src="${esc(pub.image)}" alt="" loading="lazy" data-pub="${esc(pub.id || pub._order)}">`
      : tileSVG(pub);
    const thumb = href
      ? `<a class="pub-thumb" href="${esc(href)}" ${ext} tabindex="-1" aria-hidden="true">${art}</a>`
      : `<div class="pub-thumb" aria-hidden="true">${art}</div>`;
    const award = pub.award ? `<br><span class="pub-award">${esc(pub.award)}</span>` : "";
    const tags = (pub.topics || []).map((t) =>
      `<li><button type="button" class="tag-btn" data-topic="${esc(t)}" style="--c:${topicColor(t)}" ` +
      `aria-label="Filter by ${esc(t)}"><span class="dot"></span>${esc(t)}</button></li>`).join("");
    const title = href ? `<a href="${esc(href)}" ${ext}>${esc(pub.title)}</a>` : esc(pub.title);
    const links = Object.entries(pub.links || {})
      .filter(([, url]) => url)
      .map(([key, url]) => `<li><a href="${esc(url)}" ${ext}>${esc(LINK_LABELS[key] || key)}</a></li>`)
      .join("");

    return `<article class="pub" id="pub-${esc(pub.id || pub._order)}">` +
      thumb +
      `<p class="pub-venue">${esc(pub.venue || pub.year || "")}${award}</p>` +
      (tags ? `<ul class="pub-tags" aria-label="Topics">${tags}</ul>` : "") +
      `<h3 class="pub-title">${title}</h3>` +
      `<p class="pub-authors">${authorsHTML(pub.authors)}</p>` +
      (pub.summary ? `<p class="pub-summary">${pub.summary}</p>` : "") +
      (links ? `<ul class="pub-links" aria-label="Links">${links}</ul>` : "") +
      `</article>`;
  }

  function usedTopics() {
    const used = new Set(pubs.flatMap((p) => p.topics || []));
    const list = Object.keys(topics).filter((t) => used.has(t));
    used.forEach((t) => { if (!list.includes(t)) list.push(t); });
    return list;
  }

  function chip(kind, value, label, color) {
    return `<button type="button" class="chip" data-kind="${kind}" data-value="${value == null ? "" : esc(value)}"` +
      (color ? ` style="--c:${color}"` : "") + ">" +
      (color ? '<span class="dot"></span>' : "") + `${esc(label)}</button>`;
  }

  function renderFilters() {
    const box = byId("pub-filters");
    if (!box) return;
    const years = [...new Set(pubs.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
    box.innerHTML =
      '<div class="filter-row"><span class="filter-label" id="filter-topic">topic</span>' +
      `<div class="chips" role="group" aria-labelledby="filter-topic">${chip("topic", null, "all")}` +
      `${usedTopics().map((t) => chip("topic", t, t, topicColor(t))).join("")}</div></div>` +
      '<div class="filter-row"><span class="filter-label" id="filter-year">year</span>' +
      `<div class="chips" role="group" aria-labelledby="filter-year">${chip("year", null, "all")}` +
      `${years.map((y) => chip("year", y, y)).join("")}</div>` +
      '<span class="filter-count" id="pub-count" aria-live="polite"></span></div>';
  }

  function renderPubs() {
    const grid = byId("pub-grid");
    if (!grid) return;

    const shown = ordered.filter((p) =>
      (!state.topic || (p.topics || []).includes(state.topic)) && (!state.year || p.year === state.year));
    grid.innerHTML = shown.map(cardHTML).join("");

    const empty = byId("pub-empty");
    if (empty) empty.hidden = shown.length > 0;

    const count = byId("pub-count");
    if (count) {
      const total = ordered.length;
      const noun = total === 1 ? "paper" : "papers";
      count.textContent = shown.length === total ? `${total} ${noun}` : `${shown.length} of ${total} ${noun}`;
    }

    document.querySelectorAll("#pub-filters .chip").forEach((c) => {
      const current = state[c.dataset.kind];
      c.setAttribute("aria-pressed", String((current == null ? "" : String(current)) === c.dataset.value));
    });
    document.querySelectorAll(".topic-link").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.topic === state.topic));
    });

    // a figure path that does not load falls back to the generated thumbnail
    grid.querySelectorAll("img[data-pub]").forEach((img) => {
      const swap = () => {
        const pub = ordered.find((p) => String(p.id || p._order) === img.dataset.pub);
        if (pub) img.outerHTML = tileSVG(pub);
      };
      if (img.complete && img.naturalWidth === 0) swap();
      else img.addEventListener("error", swap, { once: true });
    });
  }

  function revealFilters(fromCard) {
    const box = byId("pub-filters");
    if (!box) return;
    const top = box.getBoundingClientRect().top;
    if (top < 56 || top > window.innerHeight - 80) {
      box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    if (fromCard) {
      const chips = [...box.querySelectorAll('.chip[data-kind="topic"]')];
      const match = chips.find((c) => c.dataset.value === (state.topic || ""));
      if (match) match.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (event) => {
    const chipEl = event.target.closest("#pub-filters .chip");
    if (chipEl) {
      const { kind, value } = chipEl.dataset;
      state[kind] = value === "" ? null : kind === "year" ? Number(value) : value;
      renderPubs();
      return;
    }
    const topicEl = event.target.closest("[data-topic]");
    if (topicEl) {
      const topic = topicEl.dataset.topic;
      state.topic = state.topic === topic ? null : topic;
      renderPubs();
      revealFilters(topicEl.classList.contains("tag-btn"));
      return;
    }
    if (event.target.closest("[data-reset]")) {
      state.topic = null;
      state.year = null;
      renderPubs();
    }
  });

  /* ---------- service ---------- */

  function renderService() {
    const section = byId("service");
    const list = byId("service-list");
    if (!section || !list || !service.length) return;
    list.innerHTML = service.map((s) =>
      `<li>${s.text || ""}${s.years ? `<span class="service-years">${esc(s.years)}</span>` : ""}` +
      (s.details && s.details.length ? `<ul>${s.details.map((d) => `<li>${d}</li>`).join("")}</ul>` : "") +
      "</li>").join("");
    section.hidden = false;
    document.querySelectorAll('[data-needs="service"]').forEach((el) => { el.hidden = false; });
  }

  /* ---------- menu highlight ---------- */

  function initScrollSpy() {
    const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
    const targets = links.map((a) => byId(a.getAttribute("href").slice(1)));
    let queued = false;

    const update = () => {
      queued = false;
      // a section counts as current once its top passes a line just under the menu
      const line = Math.min(window.innerHeight * 0.35, 180);
      let active = 0;
      targets.forEach((t, i) => {
        if (t && !t.hidden && t.getBoundingClientRect().top <= line) active = i;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        for (let i = targets.length - 1; i >= 0; i--) {
          if (targets[i] && !targets[i].hidden) { active = i; break; }
        }
      }
      links.forEach((a, i) => {
        if (i === active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const queue = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
  }

  /* ---------- footer date ---------- */

  function renderUpdated() {
    const el = byId("updated");
    if (!el) return;
    const d = new Date(document.lastModified);
    if (!Number.isNaN(d.getTime())) el.textContent = `${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
  }

  /* ---------- start ---------- */

  document.querySelectorAll(".topic-link").forEach((b) => b.style.setProperty("--c", topicColor(b.dataset.topic)));
  renderNews();
  renderFilters();
  renderPubs();
  renderService();
  renderUpdated();
  initScrollSpy();
})();
