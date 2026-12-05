// Hounna side menu for the website editor: always visible, Hounna logo on top,
// the open section highlighted. It only shows once you are signed in.
const SITE = "https://practical-aqua-chinchilla.65-86-32-83.cpanel.site/";   // change at launch

const SECTIONS = [
  { hash: "#/collections/projects", icon: "work", label: "Projects" },
  { hash: "#/collections/sessions", icon: "school", label: "Awareness sessions" },
  { hash: "#/collections/donors", icon: "volunteer_activism", label: "Donors" },
  { hash: "#/collections/partners", icon: "handshake", label: "Partners" },
  { hash: "#/collections/settings", icon: "tune", label: "Site settings" }
];
const TOOLS = [
  { hash: "#/workflow", icon: "rebase_edit", label: "Drafts and review" },
  { hash: "#/assets", icon: "photo_library", label: "Photos and files" }
];

const link = x => `<a class="hb-link" href="${x.hash}" data-hash="${x.hash}"><span class="material-symbols-outlined" aria-hidden="true">${x.icon}</span><span>${x.label}</span></a>`;

const nav = document.createElement("nav");
nav.id = "hb";
nav.setAttribute("aria-label", "Hounna website sections");
nav.innerHTML = `
  <a class="hb-brand" href="#/collections/projects">
    <img src="logo.svg" alt="">
    <span><b>Hounna</b><small class="hb-ar" lang="ar" dir="rtl">هنّ للتمكين</small><small>Website editor</small></span>
  </a>
  <p class="hb-head">Content</p>
  ${SECTIONS.map(link).join("")}
  <p class="hb-head">Publishing</p>
  ${TOOLS.map(link).join("")}
  <a class="hb-link hb-site" href="${SITE}" target="_blank" rel="noopener"><span class="material-symbols-outlined" aria-hidden="true">open_in_new</span><span>View the website</span></a>
  <p class="hb-foot">Changes go live about 5 minutes after publishing.</p>`;
document.body.appendChild(nav);

// highlight the open section, including while an entry of that section is open
const mark = () => {
  const h = location.hash || "";
  nav.querySelectorAll("[data-hash]").forEach(a => {
    const on = h === a.dataset.hash || h.startsWith(a.dataset.hash + "/");
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
};
window.addEventListener("hashchange", mark);
mark();

// show the menu only inside the signed-in editor, not on the sign-in screen
let queued = false;
const sync = () => {
  queued = false;
  const inside = !!document.querySelector("[aria-label='Show Account Menu']");
  document.documentElement.classList.toggle("hb-on", inside);
  mark();
};
new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(sync); } })
  .observe(document.body, { childList: true, subtree: true });
sync();
