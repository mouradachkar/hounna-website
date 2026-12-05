/* Hounna Lil Tamkeen: shared script for every page.
   The words and photos live in the content/ folder and are edited from /admin;
   data/ is rebuilt from content/ automatically after every save.
   This file only reads them and draws the pages. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmt = iso => { const [y,m,d] = String(iso).slice(0,10).split("-").map(Number); return y && m ? (d ? d + " " : "") + MONTHS[m-1] + " " + y : esc(iso); };
  const arr = x => Array.isArray(x) ? x : [];
  const list = a => `<ul>${arr(a).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const initials = n => String(n).replace(/[^A-Za-z\s]/g, "").split(/\s+/).filter(w => w.length > 2 && !/^(and|for|the|of)$/i.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const img = src => { const s = String(src || ""); return s.startsWith("/") ? s.slice(1) : s; };

  const ICONS = {
    leaf:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M15 38c0-14 10-22 24-22 0 14-8 24-22 24" fill="#a9b86a"/><path d="M15 39l16-16" stroke="#3d1a3a" stroke-width="2.5"/>',
    heart:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M27 40s-13-7-13-17a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 10-13 17-13 17z" fill="#ff7fb4"/>',
    scale:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M27 13v26M18 40h18M14 19h26" stroke="#fbeef8" stroke-width="2.5"/><path d="M14 19l-5 10h10zM40 19l-5 10h10z" fill="#f3a6c9"/>',
    shield:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M27 12l12 5v9c0 8-6 14-12 16-6-2-12-8-12-16v-9z" fill="#b97aa9"/><path d="M21 27l4 4 8-8" stroke="#fbeef8" stroke-width="3" fill="none"/>',
    hands:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M12 32c4-4 8-6 12-4l6 3c2 1 1 4-1 4h-6M12 32v8h22l10-8c1-2-1-4-3-3l-7 4" fill="none" stroke="#fbeef8" stroke-width="2.5" stroke-linejoin="round"/><circle cx="30" cy="18" r="5" fill="#ff7fb4"/>',
    book:'<circle cx="27" cy="27" r="26" fill="#f3a6c9" opacity=".18"/><path d="M13 17c5-2 10-2 14 1v21c-4-3-9-3-14-1zM41 17c-5-2-10-2-14 1v21c4-3 9-3 14-1z" fill="#b97aa9" stroke="#fbeef8" stroke-width="2"/>'
  };

  /* drawn stand-in used when a project or session has no photo yet */
  const art = seed => { let s = seed * 9301 + 49297; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const peaks = Array.from({length:3}, (_, i) => { const x = 40 + i * 110 + r() * 40, h = 70 + r() * 60; return `<path d="M${x-90} 220 L${x} ${200-h} L${x+90} 220Z" fill="var(--mauve)" opacity="${.45 + i*.2}"/>`; }).join("");
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="220" fill="var(--lilac)"/>${peaks}<path d="M0 200 C120 186 260 206 400 192 V220 H0Z" fill="var(--olive)" opacity=".7"/><circle cx="${300 + r()*60}" cy="${40 + r()*20}" r="16" fill="var(--berry)" opacity=".6"/></svg>`; };
  const photo = (src, alt, seed) => src ? `<img src="${esc(img(src))}" alt="${esc(alt)}">` : art(seed);

  /* parts that need no content: hero trees, menu, back to top, year */
  if ($("trees")) { let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    $("trees").innerHTML = Array.from({length:26}, (_, i) => { const x = i * 56 + r() * 30, y = 388 + r() * 18, k = .7 + r() * .5;
      return `<use href="#olive" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)})"/>`; }).join("") +
      [[180,372],[212,378],[1180,372],[1214,368],[1246,376]].map(([x,y]) => `<use href="#house" transform="translate(${x} ${y})"/>`).join(""); }
  if ($("yr")) $("yr").textContent = new Date().getFullYear();

  const btn = $("menuBtn"), nav = $("nav");
  if (btn && nav) {
    btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  {
    const top = document.createElement("button");
    top.className = "totop"; top.type = "button"; top.setAttribute("aria-label", "Back to top"); top.title = "Back to top";
    top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(top);
    const onScroll = () => top.classList.toggle("show", window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    top.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); document.querySelector(".logo")?.focus({ preventScroll: true }); });
  }

  /* load the content files, then draw */
  /* content/ holds what the editor writes; data/ holds the combined lists built from it */
  const load = f => fetch(f, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  Promise.all(["content/settings.json","content/areas.json","data/projects.json","data/sessions.json","data/donors.json","data/partners.json"].map(load))
    .then(([SITE, a, p, s, d, pa]) => draw(SITE || {}, arr(a.areas), arr(p.projects), arr(s.sessions), arr(d.donors), arr(pa.partners)))
    .catch(() => document.querySelectorAll("[data-needs-content]").forEach(el => { el.innerHTML = '<p class="note">This section could not load. Please refresh the page.</p>'; }));

  function draw(SITE, AREAS, PROJECTS, SESSIONS, DONORS, PARTNERS) {
    /* photo galleries: main photo + extra photos, opened in a full-screen viewer */
    const GAL = {};
    const galSet = (id, main, alt, gallery) => {
      GAL[id] = [main ? { src: img(main), cap: alt || "" } : null, ...arr(gallery).map(g => g && g.image ? { src: img(g.image), cap: g.caption || "" } : null)].filter(Boolean);
      return GAL[id];
    };
    const zoom = (id, k, label) => `data-lb="${esc(id)}" data-i="${k}" role="button" tabindex="0" aria-label="${esc(label)}"`;
    const strip = (id, title) => { const g = GAL[id] || []; const start = g.length && g[0] ? 1 : 0;
      return g.length > 1 ? `<div class="gal" aria-label="More photos">${g.slice(start).map((x, k) => `<span class="gthumb" ${zoom(id, k + start, "Open photo " + (k + start + 1) + " of " + g.length + ": " + title)}><img src="${esc(x.src)}" alt="${esc(x.cap)}" loading="lazy"></span>`).join("")}<span class="gcount">${g.length} photos</span></div>` : ""; };
    const byId = Object.fromEntries([...PROJECTS.map(p => [p.id, String(p.title).split(":")[0]]), ...SESSIONS.map(s => [s.id, s.title])]);

    if ($("areaGrid")) $("areaGrid").innerHTML = AREAS.map(a =>
      `<article class="area"><svg viewBox="0 0 54 54" aria-hidden="true">${ICONS[a.icon] || ICONS.heart}</svg><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p>${a.example ? `<span class="eg">${esc(a.example)}</span>` : ""}</article>`).join("");

    if ($("latest")) $("latest").innerHTML = PROJECTS.slice(0, 3).map((p, i) => `
      <a class="tcard" href="our-work.html#${esc(p.id)}"><div class="ph">${photo(p.photo, p.alt, i + 3)}</div>
        <div class="tx"><h3>${esc(String(p.title).split(":")[0])}</h3><div class="meta" style="margin:0"><span class="pill ${p.status === "Ongoing" ? "on" : ""}">${esc(p.status)}</span><span class="pill">${esc(p.period)}</span></div></div></a>`).join("");
    if ($("donorNames")) $("donorNames").innerHTML = DONORS.map(d => `<li>${esc(d.name)}</li>`).join("");

    if ($("projList")) {
      const show = f => {
        $("projList").innerHTML = PROJECTS.map((p, i) => ({p, i})).filter(({p}) => f === "all" || p.status === f).map(({p, i}) => `
          <article class="pcard" id="${esc(p.id)}">
            ${galSet(p.id, p.photo, p.alt, p.gallery).length ? `<div class="ph zoomable" ${zoom(p.id, 0, "Open photos: " + p.title)}>${photo(p.photo, p.alt, i + 3)}</div>` : `<div class="ph">${photo(p.photo, p.alt, i + 3)}</div>`}
            <div class="tx">
              <h3>${esc(p.title)}</h3>
              <div class="meta"><span class="pill ${p.status === "Ongoing" ? "on" : ""}">${esc(p.status)}</span>${p.period ? `<span class="pill">${esc(p.period)}</span>` : ""}${p.place ? `<span class="pill">${esc(p.place)}</span>` : ""}</div>
              <p>${esc(p.summary)}</p>
              ${p.funder ? `<p class="note" style="margin-top:-6px">Supported by ${esc(p.funder)}</p>` : ""}
              <div class="cols"><div><h4>Objectives</h4>${list(p.objectives)}</div><div><h4>Activities</h4>${list(p.activities)}</div><div><h4>Achievements</h4>${list(p.achievements)}</div></div>
              ${strip(p.id, p.title)}
            </div>
          </article>`).join("") || `<p>No projects in this list yet.</p>`;
      };
      show("all");
      document.querySelectorAll(".chip[data-f]").forEach(b => b.addEventListener("click", () => {
        document.querySelectorAll(".chip[data-f]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        show(b.dataset.f);
      }));
    }
    if ($("sessList")) $("sessList").innerHTML = [...SESSIONS].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((s, i) => `
      <article class="scard" id="${esc(s.id)}" style="scroll-margin-top:90px">
        ${galSet(s.id, s.photo, s.alt, s.gallery).length ? `<div class="ph zoomable" ${zoom(s.id, 0, "Open photos: " + s.title)}>${photo(s.photo, s.alt, i + 11)}</div>` : `<div class="ph">${photo(s.photo, s.alt, i + 11)}</div>`}
        <div class="tx"><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p>
          <dl><dt>Date</dt><dd>${esc(fmt(s.date))}</dd><dt>Where</dt><dd>${esc(s.place)}</dd><dt>For</dt><dd>${esc(s.audience)}</dd><dt>With</dt><dd>${esc(s.partner)}</dd></dl>
          ${strip(s.id, s.title)}
        </div>
      </article>`).join("");

    const card = d => `
      <article class="dcard">
        <div class="badge">${d.logo ? `<img src="${esc(img(d.logo))}" alt="">` : esc(initials(d.name))}</div>
        <div><h3>${esc(d.name)}</h3>${d.other_name ? `<p class="note" style="margin:4px 0 0">${esc(d.other_name)}</p>` : ""}
          <p>${esc(d.description)}</p>
          <div class="tags">${d.years ? `<span class="pill on">${esc(d.years)}</span>` : ""}${[...arr(d.projects), ...arr(d.sessions)].filter(id => byId[id]).map(id => `<a class="pill" href="our-work.html#${esc(id)}">${esc(byId[id])}</a>`).join("")}</div>
        </div>
      </article>`;
    if ($("donorList")) $("donorList").innerHTML = DONORS.map(card).join("");
    if ($("partnerGroups")) {
      const groups = [...new Set(PARTNERS.map(p => p.group || "Partners"))];
      $("partnerGroups").innerHTML = groups.map(g => { const items = PARTNERS.filter(p => (p.group || "Partners") === g);
        return `<div class="group"><h2>${esc(g)}</h2><p>${items.length} organisation${items.length === 1 ? "" : "s"}</p><div class="pgrid">${items.map(card).join("")}</div></div>`; }).join("");
    }

    if (Object.keys(GAL).length) {
      const box = document.createElement("dialog");
      box.className = "lb"; box.setAttribute("aria-label", "Photo viewer");
      box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button class="lbx" type="button" aria-label="Close">&times;</button><button class="lbp" type="button" aria-label="Previous photo">&#8249;</button><button class="lbn" type="button" aria-label="Next photo">&#8250;</button><p class="lbc"></p>';
      document.body.appendChild(box);
      let set = [], at = 0;
      const show = k => { at = (k + set.length) % set.length; const x = set[at];
        box.querySelector("img").src = x.src; box.querySelector("img").alt = x.cap; box.querySelector("figcaption").textContent = x.cap;
        box.querySelector(".lbc").textContent = set.length > 1 ? `${at + 1} / ${set.length}` : "";
        box.querySelectorAll(".lbp,.lbn").forEach(b => b.hidden = set.length < 2); };
      const open = el => { set = GAL[el.dataset.lb] || []; if (!set.length) return; show(Number(el.dataset.i) || 0); if (!box.open) { try { box.showModal(); } catch (e) { box.setAttribute("open", ""); } } };
      document.addEventListener("click", e => { const el = e.target.closest("[data-lb]"); if (el) open(el); });
      document.addEventListener("keydown", e => { const el = e.target.closest?.("[data-lb]"); if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(el); } });
      box.addEventListener("click", e => { if (e.target === box || e.target.closest(".lbx")) box.close(); else if (e.target.closest(".lbp")) show(at - 1); else if (e.target.closest(".lbn")) show(at + 1); });
      box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
    }

    if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 60); }

    if ($("cEmail")) { $("cEmail").textContent = SITE.email || ""; $("cEmail").href = "mailto:" + (SITE.email || ""); }
    if ($("cPhone")) $("cPhone").textContent = SITE.phone || "";
    if ($("cFbRow") && SITE.facebook) { $("cFbRow").hidden = false; $("cFb").href = SITE.facebook; }
    if ($("sampleNote") && !SITE.sampleContact) $("sampleNote").hidden = true;

    /* Contact form. If settings has a form_endpoint (e.g. a Formspree URL), messages are sent there.
       Otherwise the visitor's email app opens with the message addressed to the organisation. */
    const form = $("cForm"), msg = $("formMsg");
    if (form) form.addEventListener("submit", async e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (!f.name.trim() || !f.message.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) { msg.style.color = "var(--berry)"; msg.textContent = "Please add your name, a valid email and a message."; return; }
      if (SITE.form_endpoint) {
        msg.style.color = "var(--soft)"; msg.textContent = "Sending…";
        try {
          const r = await fetch(SITE.form_endpoint, { method: "POST", headers: { "Accept": "application/json" }, body: new FormData(form) });
          if (!r.ok) throw new Error();
          form.reset(); msg.style.color = "var(--olive)"; msg.textContent = "Thank you. Your message has been sent.";
        } catch (err) { msg.style.color = "var(--berry)"; msg.textContent = `Sorry, the message could not be sent. Please write to ${SITE.email}.`; }
        return;
      }
      const body = `${f.message}\n\n${f.name}\n${f.email}`;
      try { window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(f.topic + " – website")}&body=${encodeURIComponent(body)}`; } catch (err) {}
      msg.style.color = "var(--olive)"; msg.textContent = `Your email app should open with this message. If it doesn't, write to ${SITE.email}.`;
    });
  }
}
