// Combines the one-file-per-entry content written by the editor (content/<type>/*.json)
// into the lists the website reads (data/<type>.json). Runs on GitHub after every save.
// The file name of each entry becomes its id, used in links such as our-work.html#women-in-war.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const GROUPS = ["Local associations", "Training and technical partners"];

const read = type => {
  const dir = path.join(root, "content", type);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith(".json")).map(f => {
    try { return { id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }; }
    catch (e) { console.error(`Skipping ${type}/${f}: ${e.message}`); return null; }
  }).filter(Boolean).filter(e => e.hidden !== true && e.draft !== true).map(flatten);
};
// The editor groups some fields into sections (e.g. "text"); the website reads them flat.
const SECTIONS = ["text"];
const flatten = e => {
  const out = { ...e };
  for (const k of SECTIONS) if (out[k] && typeof out[k] === "object" && !Array.isArray(out[k])) { Object.assign(out, out[k]); delete out[k]; }
  delete out.hidden;
  out.gallery = Array.isArray(out.gallery) ? out.gallery.filter(g => g && g.image) : [];
  return out;
};
const desc = k => (a, b) => String(b[k] ?? "").localeCompare(String(a[k] ?? ""));
const byOrder = (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || String(a.name).localeCompare(String(b.name));

const lists = {
  projects: read("projects").sort((a, b) => (a.status === "Ongoing" ? 0 : 1) - (b.status === "Ongoing" ? 0 : 1) || desc("start")(a, b)),
  sessions: read("sessions").sort(desc("date")),
  donors: read("donors").sort(byOrder),
  partners: read("partners").sort((a, b) => {
    const ga = GROUPS.indexOf(a.group), gb = GROUPS.indexOf(b.group);
    return (ga < 0 ? 99 : ga) - (gb < 0 ? 99 : gb) || byOrder(a, b);
  })
};

fs.mkdirSync(path.join(root, "data"), { recursive: true });
for (const [type, items] of Object.entries(lists)) {
  const file = path.join(root, "data", `${type}.json`);
  const next = JSON.stringify({ [type]: items }, null, 2) + "\n";
  const prev = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (next !== prev) { fs.writeFileSync(file, next); console.log(`Updated data/${type}.json (${items.length})`); }
}
