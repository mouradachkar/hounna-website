// Live previews for the Hounna website editor: while editing, the side panel shows the
// entry exactly as it will look on the website, using the website's own stylesheet.
const CMS = window.CMS;
const h = window.h;

CMS.registerPreviewStyle("../style.css?v=3");
CMS.registerPreviewStyle(`
  body{background:#fbf4fa;padding:28px 22px;margin:0}
  .pv-note{font:500 13px/1.4 Figtree,system-ui,sans-serif;color:#6f4a6b;margin:0 0 14px}
  .pv-hidden{font:600 13px/1.4 Figtree,system-ui,sans-serif;color:#b8326f;margin:0 0 14px}
  .pcard .ph,.scard .ph{min-height:220px}
`, { raw: true });

// Read the entry's data whether it arrives as a plain object or an Immutable-style map
const dataOf = entry => {
  if (!entry) return {};
  const d = typeof entry.get === "function" ? entry.get("data") : entry.data;
  if (d && typeof d.toJS === "function") return d.toJS();
  return d || {};
};
// Turn a stored image path into something the preview can display
const assetUrl = (getAsset, path) => {
  if (!path) return "";
  try {
    const a = typeof getAsset === "function" ? getAsset(path) : null;
    const u = a && (a.url || a.toString());
    if (u && !String(u).startsWith("[object")) return String(u);
  } catch (e) { /* fall through */ }
  return ".." + (String(path).startsWith("/") ? "" : "/") + path;
};
const list = items => h("ul", null, ...(Array.isArray(items) ? items : []).filter(Boolean).map((x, i) => h("li", { key: i }, String(x))));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = iso => { const [y, m, d] = String(iso || "").slice(0, 10).split("-").map(Number); return y && m ? `${d ? d + " " : ""}${MONTHS[m - 1]} ${y}` : ""; };
const initials = n => String(n || "").replace(/[^A-Za-z\s]/g, "").split(/\s+/).filter(w => w.length > 2 && !/^(and|for|the|of)$/i.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const hiddenNote = d => d.hidden ? h("p", { className: "pv-hidden" }, "Hidden: this entry will not show on the website.") : null;
const strip = (getAsset, gallery, main) => {
  const g = (Array.isArray(gallery) ? gallery : []).filter(x => x && x.image);
  if (!g.length) return null;
  return h("div", { className: "gal" },
    ...g.map((x, i) => h("span", { className: "gthumb", key: i }, h("img", { src: assetUrl(getAsset, x.image), alt: x.caption || "" }))),
    h("span", { className: "gcount" }, `${g.length + (main ? 1 : 0)} photos`));
};

const Project = window.createClass({
  render() {
    const { entry, getAsset } = this.props;
    const d = dataOf(entry), t = d.text || {};
    return h("div", null,
      h("p", { className: "pv-note" }, "Preview of the project card on the Our work page"),
      hiddenNote(d),
      h("article", { className: "pcard" },
        h("div", { className: "ph" }, d.photo ? h("img", { src: assetUrl(getAsset, d.photo), alt: d.alt || "" }) : null),
        h("div", { className: "tx" },
          h("h3", null, d.title || "Project title"),
          h("div", { className: "meta" },
            d.status ? h("span", { className: "pill" + (d.status === "Ongoing" ? " on" : "") }, d.status) : null,
            d.period ? h("span", { className: "pill" }, d.period) : null,
            d.place ? h("span", { className: "pill" }, d.place) : null),
          h("p", null, t.summary || ""),
          d.funder ? h("p", { className: "note", style: { marginTop: "-6px" } }, `Supported by ${d.funder}`) : null,
          h("div", { className: "cols" },
            h("div", null, h("h4", null, "Objectives"), list(t.objectives)),
            h("div", null, h("h4", null, "Activities"), list(t.activities)),
            h("div", null, h("h4", null, "Achievements"), list(t.achievements))),
          strip(getAsset, d.gallery, d.photo))));
  }
});

const Session = window.createClass({
  render() {
    const { entry, getAsset } = this.props;
    const d = dataOf(entry);
    return h("div", { style: { maxWidth: "420px" } },
      h("p", { className: "pv-note" }, "Preview of the session card on the Our work page"),
      hiddenNote(d),
      h("article", { className: "scard" },
        h("div", { className: "ph" }, d.photo ? h("img", { src: assetUrl(getAsset, d.photo), alt: d.alt || "" }) : null),
        h("div", { className: "tx" },
          h("h3", null, d.title || "Session title"),
          h("p", null, d.description || ""),
          h("dl", null,
            h("dt", null, "Date"), h("dd", null, fmt(d.date)),
            h("dt", null, "Where"), h("dd", null, d.place || ""),
            h("dt", null, "For"), h("dd", null, d.audience || ""),
            h("dt", null, "With"), h("dd", null, d.partner || "")),
          strip(getAsset, d.gallery, d.photo))));
  }
});

const Card = label => window.createClass({
  render() {
    const { entry, getAsset } = this.props;
    const d = dataOf(entry);
    return h("div", { style: { maxWidth: "560px" } },
      h("p", { className: "pv-note" }, `Preview of the card on the ${label} page`),
      hiddenNote(d),
      h("article", { className: "dcard" },
        h("div", { className: "badge" }, d.logo ? h("img", { src: assetUrl(getAsset, d.logo), alt: "" }) : initials(d.name)),
        h("div", null,
          h("h3", null, d.name || "Name"),
          d.other_name ? h("p", { className: "note", style: { margin: "4px 0 0" } }, d.other_name) : null,
          h("p", null, d.description || ""),
          h("div", { className: "tags" },
            d.years ? h("span", { className: "pill on" }, d.years) : null,
            ...[...(d.projects || []), ...(d.sessions || [])].map((id, i) => h("span", { className: "pill", key: i }, String(id).replace(/-/g, " ")))))));
  }
});

CMS.registerPreviewTemplate("projects", Project);
CMS.registerPreviewTemplate("sessions", Session);
CMS.registerPreviewTemplate("donors", Card("Donors"));
CMS.registerPreviewTemplate("partners", Card("Partners"));
