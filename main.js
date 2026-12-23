/* ==========================================================================
   Renders news, selected papers, the research page, and service from data.js,
   and highlights the current menu item. You should not need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  // data.js declares these with const, so read them by name.
  const news = typeof NEWS !== "undefined" ? NEWS : [];
  const newsTypes = typeof NEWS_TYPES !== "undefined" ? NEWS_TYPES : {};
  const fields = typeof FIELDS !== "undefined" ? FIELDS : (typeof THEMES !== "undefined" ? THEMES : []);
  const domains = typeof DOMAINS !== "undefined" && Array.isArray(DOMAINS) ? DOMAINS : [];
  const pubs = typeof PUBLICATIONS !== "undefined" ? PUBLICATIONS : [];
  const service = typeof SERVICE !== "undefined" ? SERVICE : [];
  // ME may be one name or a list of the spellings used in author lists
  const me = typeof ME !== "undefined" ? [].concat(ME).map((n) => String(n).trim()).filter(Boolean) : [];

  const NEWS_VISIBLE = 5;
  const GRAY = "#7b8394";
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July",
                       "August", "September", "October", "November", "December"];
  const LINK_LABELS = {
    paper: "paper", arxiv: "arXiv", pdf: "pdf", code: "code", dataset: "dataset", data: "data",
    video: "video", slides: "slides", talk: "talk", project: "project page", demo: "demo",
    poster: "poster", press: "press",
  };

  const icon = (paths) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
    `stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const DOC_ICON = icon('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>');
  const DATA_ICON = icon('<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>');
  const VIDEO_ICON = icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>');
  const LINK_ICONS = {
    paper: DOC_ICON, arxiv: DOC_ICON, pdf: DOC_ICON,
    code: icon('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>'),
    dataset: DATA_ICON, data: DATA_ICON,
    video: VIDEO_ICON, talk: VIDEO_ICON,
    slides: icon('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>'),
    poster: icon('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m4 16 5-5 4 4 2-2 4 4"/>'),
    project: icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    demo: icon('<path d="M7 4.5 19 12 7 19.5z"/>'),
    press: icon('<rect x="3" y="4" width="15" height="16" rx="2"/><path d="M18 8h3v10a2 2 0 0 1-2 2h-1M7 8h7M7 12h7M7 16h4"/>'),
    link: icon('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  };
  const CHEV_LEFT = icon('<path d="m15 6-6 6 6 6"/>');
  const CHEV_RIGHT = icon('<path d="m9 6 6 6-6 6"/>');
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

  const fieldOf = (p) => p.field || p.theme || "";
  const fieldInfo = (id) => fields.find((f) => f.id === id);
  const domainInfo = (id) => domains.find((d) => d.id === id);
  const fieldColor = (id) => (fieldInfo(id) || {}).color || GRAY;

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
    const color = fieldColor(fieldOf(pub));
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

  /* ---------- paper cards ---------- */

  // every paper not marked hidden; the homepage shows the ones marked selected
  const allPubs = pubs
    .map((p, i) => Object.assign({ _order: i }, p))
    .filter((p) => !p.hidden);
  const homePubs = allPubs.some((p) => p.selected) ? allPubs.filter((p) => p.selected) : allPubs;

  // cards keep the order in which they appear in data.js
  const inOrder = (list) => list.slice().sort((a, b) => a._order - b._order);

  function authorsHTML(list) {
    return (list || []).map((raw, i) => {
      const text = String(raw);
      if (/^et al\.?$/i.test(text.trim())) return (i ? " " : "") + "et al.";
      const name = text.replace(/[*†‡]+$/, "");
      const mark = text.slice(name.length);
      const html = me.includes(name.trim()) ? `<span class="me">${esc(name)}</span>` : esc(name);
      return (i ? ", " : "") + html + (mark ? `<sup>${esc(mark)}</sup>` : "");
    }).join("");
  }

  function mainLink(links) {
    if (!links) return "";
    return links.paper || links.arxiv || links.pdf || Object.values(links).find(Boolean) || "";
  }

  // browse = true draws the research page version: the year is always shown,
  // and the field and domain labels are buttons that filter the list
  function cardHTML(pub, browse) {
    const ext = 'target="_blank" rel="noopener"';
    const href = mainLink(pub.links);
    const art = pub.image
      ? `<img src="${esc(pub.image)}" alt="" loading="lazy" data-pub="${esc(pub.id || pub._order)}">`
      : tileSVG(pub);
    const thumb = href
      ? `<a class="pub-thumb" href="${esc(href)}" ${ext} tabindex="-1" aria-hidden="true">${art}</a>`
      : `<div class="pub-thumb" aria-hidden="true">${art}</div>`;
    const award = pub.award ? `<br><span class="pub-award">${esc(pub.award)}</span>` : "";

    let venue = String(pub.venue || pub.year || "");
    if (browse && pub.year && !venue.includes(String(pub.year))) venue = venue ? `${venue}, ${pub.year}` : String(pub.year);

    const domain = domainInfo(pub.domain);
    let tags = "";
    if (browse) {
      const field = fieldInfo(fieldOf(pub));
      const label = (facet, value, name, lead) =>
        `<button type="button" class="pub-label" data-facet="${facet}" data-value="${esc(value)}" ` +
        `aria-label="Show ${esc(name)} papers" title="Show ${esc(name)} papers">${lead}${esc(name)}</button>`;
      tags = (field ? label("field", field.id, field.name, `<span class="dot" style="--c:${field.color || GRAY}"></span>`) : "") +
        (domain ? label("domain", domain.id, domain.name,
          domain.icon ? `<i class="fa-solid ${esc(domain.icon)}" aria-hidden="true"></i>` : "") : "");
      tags = tags ? `<span class="pub-labels">${tags}</span>` : "";
    } else {
      const topic = pub.topic || (domain ? domain.name : "");
      tags = topic
        ? `<span class="pub-tag" style="--c:${(domain && domain.color) || GRAY}"><span class="dot"></span>${esc(topic)}</span>`
        : "";
    }

    const title = href ? `<a href="${esc(href)}" ${ext}>${esc(pub.title)}</a>` : esc(pub.title);
    const links = Object.entries(pub.links || {})
      .filter(([, url]) => url)
      .map(([key, url]) =>
        `<li><a href="${esc(url)}" ${ext}>${LINK_ICONS[key] || LINK_ICONS.link}${esc(LINK_LABELS[key] || key)}</a></li>`)
      .join("");

    return `<article class="pub" id="pub-${esc(pub.id || pub._order)}">` +
      thumb +
      `<div class="pub-meta"><p class="pub-venue">${esc(venue)}${award}</p>${tags}</div>` +
      `<h4 class="pub-title">${title}</h4>` +
      `<p class="pub-authors">${authorsHTML(pub.authors)}</p>` +
      (pub.summary ? `<p class="pub-summary">${pub.summary}</p>` : "") +
      (links ? `<ul class="pub-links" aria-label="Links">${links}</ul>` : "") +
      `</article>`;
  }

  // a figure path that does not load falls back to the generated thumbnail
  function wireImages(root) {
    root.querySelectorAll("img[data-pub]").forEach((img) => {
      const swap = () => {
        const pub = allPubs.find((p) => String(p.id || p._order) === img.dataset.pub);
        if (pub) img.outerHTML = tileSVG(pub);
      };
      if (img.complete && img.naturalWidth === 0) swap();
      else img.addEventListener("error", swap, { once: true });
    });
  }

  /* ---------- homepage: selected papers, grouped by field ---------- */

  function renderResearch() {
    const box = byId("research-groups");
    if (!box) return;

    const groups = fields.map((field) => ({
      field,
      items: inOrder(homePubs.filter((p) => fieldOf(p) === field.id)),
    }));
    const known = new Set(fields.map((f) => f.id));
    const rest = inOrder(homePubs.filter((p) => !known.has(fieldOf(p))));
    if (rest.length) groups.push({ field: { id: "other", name: "Other work", color: GRAY, blurb: "" }, items: rest });

    // one horizontal row of cards; past three cards the row scrolls sideways
    const rowHTML = (list, headHTML, label, blurb, extraClass) =>
      `<div class="row-wrap${extraClass || ""}">` +
      `<div class="row-head">${headHTML}` +
      `<div class="row-nav" hidden>` +
      `<button type="button" class="row-btn" data-dir="-1" aria-label="Previous ${esc(label)} papers">${CHEV_LEFT}</button>` +
      `<button type="button" class="row-btn" data-dir="1" aria-label="Next ${esc(label)} papers">${CHEV_RIGHT}</button>` +
      `</div></div>` +
      (blurb ? `<p class="theme-blurb">${blurb}</p>` : "") +
      `<div class="pub-row" tabindex="0" role="region" aria-label="${esc(label)} papers">${list.map((p) => cardHTML(p)).join("")}</div>` +
      `<div class="row-bar" aria-hidden="true" hidden><span class="row-thumb"></span></div>` +
      `</div>`;

    box.innerHTML = groups.filter((g) => g.items.length).map(({ field, items }) => {
      const id = esc(field.id);
      const current = items.filter((p) => !p.earlier);
      const earlier = items.filter((p) => p.earlier);
      const title = `<h3 class="theme-title" id="theme-${id}-title" style="--c:${field.color || GRAY}">` +
        `<span class="dot"></span>${esc(field.name)}</h3>`;
      return `<section class="theme" id="theme-${id}" aria-labelledby="theme-${id}-title">` +
        (current.length
          ? rowHTML(current, title, field.name, field.blurb)
          : `<div class="row-head">${title}</div>`) +
        (earlier.length
          ? rowHTML(earlier, '<p class="earlier-label">Earlier work</p>', `${field.name} earlier`, "", " is-earlier")
          : "") +
        `</section>`;
    }).join("");

    wireImages(box);
    initRows(box);
  }

  // previous/next buttons appear only when a row has more cards than fit
  function initRows(root) {
    const rows = [...root.querySelectorAll(".row-wrap")].map((wrap) => {
      const row = wrap.querySelector(".pub-row");
      const nav = wrap.querySelector(".row-nav");
      const prev = nav.querySelector('[data-dir="-1"]');
      const next = nav.querySelector('[data-dir="1"]');
      const bar = wrap.querySelector(".row-bar");
      const thumb = bar.querySelector(".row-thumb");
      const sync = () => {
        const max = row.scrollWidth - row.clientWidth;
        const overflowing = max > 2;
        nav.hidden = !overflowing;
        bar.hidden = !overflowing;
        prev.disabled = row.scrollLeft <= 2;
        next.disabled = row.scrollLeft >= max - 2;
        if (overflowing) {
          thumb.style.width = `${(row.clientWidth / row.scrollWidth) * 100}%`;
          thumb.style.left = `${(row.scrollLeft / row.scrollWidth) * 100}%`;
        }
      };

      // the bar under the row can be dragged or clicked to scroll
      let dragging = false;
      let grab = 0;
      const scrollToPointer = (clientX) => {
        const track = bar.getBoundingClientRect();
        const thumbWidth = thumb.getBoundingClientRect().width;
        const x = Math.min(Math.max(clientX - track.left - grab, 0), track.width - thumbWidth);
        row.scrollLeft = (x / track.width) * row.scrollWidth;
      };
      bar.addEventListener("pointerdown", (event) => {
        const t = thumb.getBoundingClientRect();
        grab = event.clientX >= t.left && event.clientX <= t.right ? event.clientX - t.left : t.width / 2;
        dragging = true;
        bar.classList.add("is-dragging");
        bar.setPointerCapture(event.pointerId);
        row.style.scrollSnapType = "none";
        scrollToPointer(event.clientX);
      });
      bar.addEventListener("pointermove", (event) => { if (dragging) scrollToPointer(event.clientX); });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        bar.classList.remove("is-dragging");
        row.style.scrollSnapType = "";
      };
      bar.addEventListener("pointerup", endDrag);
      bar.addEventListener("pointercancel", endDrag);
      nav.addEventListener("click", (event) => {
        const button = event.target.closest("[data-dir]");
        if (!button) return;
        const card = row.querySelector(".pub");
        const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
        const step = card ? card.getBoundingClientRect().width + gap : row.clientWidth;
        row.scrollBy({ left: Number(button.dataset.dir) * step, behavior: reduceMotion ? "auto" : "smooth" });
      });
      row.addEventListener("scroll", sync, { passive: true });
      sync();
      return sync;
    });
    const syncAll = () => rows.forEach((sync) => sync());
    window.addEventListener("resize", syncAll);
    window.addEventListener("load", syncAll);
  }

  /* ---------- research page: every paper, filtered by field, domain, and year ---------- */

  function renderPapers() {
    const grid = byId("paper-grid");
    const panel = byId("paper-filters");
    if (!grid || !panel) return;
    const count = byId("paper-count");
    const clear = byId("paper-clear");

    // newest first; within a year, published papers before preprints, then data.js order
    const unpublished = (p) => (/preprint|under review|submitted/i.test(String(p.venue || "")) ? 1 : 0);
    const list = allPubs.slice().sort((a, b) =>
      (Number(b.year) || 0) - (Number(a.year) || 0) || unpublished(a) - unpublished(b) || a._order - b._order);

    const facets = [
      { key: "field", label: "Field", value: fieldOf,
        options: fields.map((f) => ({ value: f.id, label: f.name, color: f.color })) },
      { key: "domain", label: "Domain", value: (p) => p.domain || "",
        options: domains.map((d) => ({ value: d.id, label: d.name, icon: d.icon })) },
      { key: "year", label: "Year", value: (p) => String(p.year || ""),
        options: [...new Set(list.map((p) => String(p.year || "")).filter(Boolean))]
          .sort((a, b) => Number(b) - Number(a))
          .map((y) => ({ value: y, label: y })) },
    ];
    // offer only the options that some paper uses
    facets.forEach((f) => { f.options = f.options.filter((o) => list.some((p) => f.value(p) === o.value)); });

    // the address bar keeps the filters, e.g. research.html?field=hci&year=2025
    let params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { params = new URLSearchParams(); }
    const state = {};
    facets.forEach((f) => {
      const v = params.get(f.key) || "";
      state[f.key] = f.options.some((o) => o.value === v) ? v : "";
    });

    const matches = (p, skip) => facets.every((f) => f.key === skip || !state[f.key] || f.value(p) === state[f.key]);
    const filtered = () => facets.some((f) => state[f.key]);

    // the filter rows are drawn once; their counts and pressed states change in place
    panel.innerHTML = facets.map((f) => {
      const chip = (o) =>
        `<button type="button" class="chip" data-facet="${f.key}" data-value="${esc(o.value)}"` +
        (o.color ? ` style="--c:${o.color}"` : "") + ">" +
        (o.color ? '<span class="dot"></span>' : "") +
        (o.icon ? `<i class="fa-solid ${esc(o.icon)}" aria-hidden="true"></i>` : "") +
        `<span>${esc(o.label)}</span><span class="chip-n"></span></button>`;
      return `<div class="filter-row" role="group" aria-labelledby="filter-${f.key}">` +
        `<span class="filter-label" id="filter-${f.key}">${f.label}</span>` +
        `<div class="chips">${[{ value: "", label: "all" }].concat(f.options).map(chip).join("")}</div></div>`;
    }).join("");

    // each count says how many papers that choice would show, given the other filters
    const syncPanel = () => {
      facets.forEach((f) => {
        const base = list.filter((p) => matches(p, f.key));
        panel.querySelectorAll(`.chip[data-facet="${f.key}"]`).forEach((b) => {
          const v = b.dataset.value;
          const n = v ? base.filter((p) => f.value(p) === v).length : base.length;
          const on = state[f.key] === v;
          b.setAttribute("aria-pressed", String(on));
          b.disabled = !on && n === 0;
          b.querySelector(".chip-n").textContent = n;
        });
      });
    };

    const draw = (animate) => {
      const shown = list.filter((p) => matches(p));
      grid.classList.toggle("is-changing", Boolean(animate) && !reduceMotion);
      grid.innerHTML = shown.length
        ? shown.map((p) => `<li>${cardHTML(p, true)}</li>`).join("")
        : '<li class="paper-empty">No papers match these filters.</li>';
      wireImages(grid);
      if (count) {
        count.textContent = filtered() ? `Showing ${shown.length} of ${list.length} papers` : `${list.length} papers`;
      }
      if (clear) clear.hidden = !filtered();
    };

    const syncAddress = () => {
      const q = new URLSearchParams();
      facets.forEach((f) => { if (state[f.key]) q.set(f.key, state[f.key]); });
      const query = q.toString();
      try {
        history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : "") + window.location.hash);
      } catch (e) { /* some local previews do not allow this */ }
    };

    const apply = () => { syncPanel(); draw(true); syncAddress(); };

    panel.addEventListener("click", (event) => {
      const b = event.target.closest(".chip");
      if (!b || b.disabled) return;
      // pressing the chosen chip again goes back to "all"
      state[b.dataset.facet] = state[b.dataset.facet] === b.dataset.value ? "" : b.dataset.value;
      apply();
    });

    // a label on a card filters by that label, then brings the filters into view
    grid.addEventListener("click", (event) => {
      const b = event.target.closest(".pub-label");
      if (!b) return;
      state[b.dataset.facet] = b.dataset.value;
      apply();
      const chip = panel.querySelector(`.chip[data-facet="${b.dataset.facet}"][data-value="${b.dataset.value}"]`);
      if (panel.getBoundingClientRect().top < 0) {
        panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
      if (chip) chip.focus({ preventScroll: true });
    });

    if (clear) {
      clear.addEventListener("click", () => {
        facets.forEach((f) => { state[f.key] = ""; });
        apply();
      });
    }

    syncPanel();
    draw(false);
    // drop filter values from the address bar that match no option
    if (facets.some((f) => params.has(f.key) && params.get(f.key) !== state[f.key])) syncAddress();
  }

  /* ---------- service ---------- */

  function renderService() {
    if (!service.length) return;
    document.querySelectorAll('[data-needs="service"]').forEach((el) => { el.hidden = false; });
    const section = byId("service");
    const list = byId("service-list");
    if (!section || !list) return;
    list.innerHTML = service.map((s) =>
      `<li>${s.text || ""}${s.years ? `<span class="service-years">${esc(s.years)}</span>` : ""}` +
      (s.details && s.details.length ? `<ul>${s.details.map((d) => `<li>${d}</li>`).join("")}</ul>` : "") +
      "</li>").join("");
    section.hidden = false;
  }

  /* ---------- menu highlight ---------- */

  function initScrollSpy() {
    // menu links to sections of this page: href="#news", or data-section="research"
    // for a link that opens another page but has a matching section here
    const links = [...document.querySelectorAll('.site-nav a[href^="#"], .site-nav a[data-section]')];
    if (!links.length) return;
    const targets = links.map((a) => byId(a.dataset.section || a.getAttribute("href").slice(1)));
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

  renderNews();
  renderResearch();
  renderPapers();
  renderService();
  renderUpdated();
  initScrollSpy();
})();
