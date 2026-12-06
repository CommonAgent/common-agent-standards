// build-example.mjs: turn a composition.json into the readable page of a worked
// example. tools/build-spec.mjs calls it for examples/design-agent.html; the JSON
// file is copied beside the page unchanged, and a change to the JSON changes the
// page the next time the site is built. Node only, no dependencies.
//
// It returns the pieces of a page (title, summary, metas, body, toc and the
// styles the page adds); build-spec.mjs puts them in the site's page frame.

const GITHUB = "https://github.com/";
const KIND_GROUPS = [
  ["instructions", "Instructions", "The text the agent follows."],
  ["skill", "Skills", "Folders of instructions and files the agent loads when a task calls for them."],
  ["file", "Files", "Files kept outside the skills that use them."],
  ["tool", "Tools", "What the agent can call."],
  ["helper", "Helpers", "Other agents this one hands work to."],
];
const NEED_GROUPS = [
  ["model", "Models", "One for each role the agent uses a model in."],
  ["compute", "Compute", "A machine with the programs the agent runs."],
  ["key", "Keys", "Accounts the agent needs a key for. Only the service is named, never the key."],
  ["material", "Material", "What a customer supplies."],
];
const REL_ORDER = [
  ["follows", "agent to instructions"],
  ["has", "agent to skill, tool or helper"],
  ["routes-to", "instructions or skill to skill"],
  ["reads", "skill to a file of another skill"],
  ["builds-on", "skill to skill"],
  ["stores-apart", "skill to a file kept outside it"],
  ["copied-from", "skill to a source and version"],
  ["needs", "skill, tool or helper to a need"],
  ["shares", "helper to what it shares with the agent"],
];

export const EXAMPLE_STYLE = `<style>
    .canon{ font-size:1rem; color:var(--text-2); }
    .ex-actions{ display:flex; gap:12px; flex-wrap:wrap; margin:20px 0 0; }
    .ex-sum{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; }
    .ex-sum li{ border:1px solid var(--line); border-radius:12px; background:var(--surface); padding:14px 16px; max-width:none; }
    .ex-sum b{ display:block; font-family:var(--disp); font-size:2rem; line-height:1.1; color:var(--accent); }
    .ex-sum span{ display:block; font-size:.95rem; color:var(--text-2); margin-top:4px; }
    .spec h3 .count{ font-family:var(--body); font-weight:500; font-size:1rem; color:var(--text-3); margin-left:8px; }
    .spec .gdesc{ margin:-4px 0 14px; color:var(--text-3); font-size:.95rem; }
    .pmark{ display:inline-block; font-size:.9rem; font-weight:600; border-radius:100px;
      padding:2px 11px 2px 9px; border:1px solid currentColor; white-space:nowrap; line-height:1.5; }
    .rail .foot, .rail .ext, .eyebrow, .iconbtn, .menubtn, .spec th, .sitefoot .wrap, .btn{ font-size:.9rem; }
    .rail .foot, .sitefoot .wrap{ font-size:.9rem; }
    .pmark i{ display:inline-block; width:10px; height:10px; background:currentColor; margin-right:7px; vertical-align:-1px; }
    .pmark.portable{ color:var(--accent); background:var(--accent-tint); }
    .pmark.portable i{ border-radius:50%; }
    .pmark.bound{ color:var(--amber); background:var(--amber-tint); }
    .pmark.bound i{ transform:rotate(45deg) scale(.85); }
    .parts{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr)); gap:10px; }
    .parts li{ border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:11px 14px; max-width:none; color:var(--text-2); min-width:0; }
    .parts .top{ display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; }
    .parts .id{ font-family:var(--wire); font-size:.92rem; font-weight:600; color:var(--text); overflow-wrap:break-word; min-width:0; }
    .parts .meta{ display:block; font-size:.95rem; margin-top:4px; overflow-wrap:anywhere; }
    .parts .meta code{ font-size:.88rem; }
    .skilltable td, .skilltable th{ vertical-align:top; }
    .skilltable .mono, .rels .mono{ font-family:var(--wire); font-size:.9rem; }
    .skilltable td.id{ font-family:var(--wire); font-size:.92rem; font-weight:600; color:var(--text); overflow-wrap:anywhere; }
    .relgroup{ margin:0 0 6px; }
    .rels{ list-style:none; margin:0; padding:0; columns:3 330px; column-gap:28px; }
    .rels.one{ columns:1; }
    .rels li{ break-inside:avoid; padding:5px 0; border-bottom:1px solid var(--line); max-width:none; font-size:.97rem; color:var(--text-2); overflow-wrap:anywhere; }
    .rels .id{ font-family:var(--wire); font-size:.9rem; font-weight:600; color:var(--text); }
    .rels .rel{ font-family:var(--wire); font-size:.9rem; color:var(--accent); }
    .rels .file, .rels .src{ font-family:var(--wire); font-size:.9rem; color:var(--text-2); }
    .srcs{ list-style:none; margin:0; padding:0; display:grid; gap:12px; }
    .srcs li{ border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:14px 16px; max-width:none; }
    .src-top{ display:flex; flex-wrap:wrap; gap:6px 24px; align-items:baseline; color:var(--text-2); }
    .src-top .id{ font-family:var(--wire); font-size:.95rem; font-weight:600; }
    .src-top code{ font-size:.88rem; overflow-wrap:anywhere; }
    .spec p.src-skills{ margin:10px 0 0; max-width:none; line-height:1.9; }
    .src-skills .mono{ font-family:var(--wire); font-size:.88rem; color:var(--text); display:inline-block; margin-right:12px; }
    @media (min-width:761px){ .skilltable td.id{ white-space:nowrap; } .skilltable td:nth-child(3){ white-space:nowrap; } }
    @media (max-width:760px){
      .skilltable thead{ position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); }
      .skilltable, .skilltable tbody, .skilltable tr, .skilltable td{ display:block; width:100%; }
      .skilltable tr{ padding:10px 12px; border-bottom:1px solid var(--line); }
      .skilltable tr:last-child{ border-bottom:0; }
      .spec .skilltable td{ border:0; padding:3px 0; font-size:.95rem; }
      .skilltable td[data-label]::before{ content:attr(data-label) ": "; color:var(--text-3); font-weight:600; }
      .ex-sum b{ font-size:1.7rem; }
    }
  </style>`;

export function renderExample(comp, esc) {
  const parts = comp.parts ?? [];
  const rels = comp.relationships ?? [];
  const byId = new Map(parts.map((p) => [p.id, p]));
  const kindOf = (id) => byId.get(id)?.kind;
  const ofKind = (k) => parts.filter((p) => p.kind === k);
  const skills = ofKind("skill");
  const agent = comp.agent ?? {};

  const mark = (p) => {
    if (p.bound) return `<span class="pmark bound"><i aria-hidden="true"></i>Bound to ${esc(p.bound)}</span>`;
    if (p.portable) return `<span class="pmark portable"><i aria-hidden="true"></i>Portable</span>`;
    return "";
  };
  const id = (s) => `<span class="id">${esc(s)}</span>`;
  const kb = (n) => (n < 1024 ? `${n} bytes` : `${(n / 1024).toFixed(1)} KB`);
  const count = (n) => `<span class="count">${n}</span>`;
  const heading = (level, slug, text, n) =>
    `<h${level} id="${slug}">${esc(text)}${n === undefined ? "" : ` ${count(n)}`}<a class="hl" href="#${slug}" aria-label="Link to this section">#</a></h${level}>`;

  // ── numbers, all counted from the file ──
  const skillLinks = rels.filter((r) => ["routes-to", "builds-on", "reads"].includes(r.rel) && kindOf(r.from) === "skill" && kindOf(r.to) === "skill");
  const copied = new Set(rels.filter((r) => r.rel === "copied-from").map((r) => r.from));
  const nHelpers = ofKind("helper").length;
  const summary = [
    [skills.length, "skills"],
    [ofKind("file").length, "files listed"],
    [skillLinks.length, "links between skills listed"],
    [copied.size, "skills copied from elsewhere"],
    [nHelpers, "helpers"],
  ];

  // ── per skill facts ──
  const reads = new Map(), stores = new Map(), builds = new Map(), source = new Map();
  const push = (m, k, v) => m.set(k, [...(m.get(k) ?? []), v]);
  for (const r of rels) {
    if (r.rel === "reads") push(reads, r.from, r);
    else if (r.rel === "stores-apart") push(stores, r.from, r);
    else if (r.rel === "builds-on") push(builds, r.from, r.to);
    else if (r.rel === "copied-from") source.set(r.from, r);
  }

  const sections = [];
  const toc = [];
  const section = (slug, text, inner) => { toc.push({ slug, text }); sections.push(`${heading(2, slug, text)}\n${inner}`); };

  section("summary", "Summary", `<ul class="ex-sum">\n${summary.map(([v, l]) => `  <li><b>${v}</b><span>${esc(l)}</span></li>`).join("\n")}\n</ul>`);

  // ── parts ──
  const partCard = (p, extra) =>
    `  <li><div class="top">${id(p.id)}${mark(p)}</div>${extra ? `<span class="meta">${extra}</span>` : ""}</li>`;
  const cards = (list, extra) => `<ul class="parts">\n${list.map((p) => partCard(p, extra(p))).join("\n")}\n</ul>`;
  let pbody = `<p>Every part has an id. Portable means it works on any harness that follows the standard it names. Bound means it works only with the harness it names.</p>`;
  for (const [kind, title, desc] of KIND_GROUPS) {
    const list = ofKind(kind);
    if (!list.length) continue;
    const slug = `parts-${kind}`;
    let inner;
    if (kind === "skill") {
      const rows = list.map((p) => {
        const rd = reads.get(p.id) ?? [], st = stores.get(p.id) ?? [];
        const files = [rd.length ? `reads ${rd.length}` : "", st.length ? `stores ${st.length}` : ""].filter(Boolean).join(", ") || "none";
        const src = source.get(p.id);
        const on = builds.get(p.id) ?? [];
        return `  <tr><td class="id">${esc(p.id)}</td><td data-label="Mark">${mark(p)}</td><td data-label="Files">${esc(files)}</td><td data-label="Copied from">${src ? `${esc(src.source)} ${esc(src.version ?? "")}` : "not copied"}</td><td data-label="Builds on">${on.length ? on.map((x) => `<span class="mono">${esc(x)}</span>`).join(", ") : "none"}</td></tr>`;
      }).join("\n");
      inner = `<div class="tablewrap"><table class="skilltable">\n  <thead><tr><th>Skill</th><th>Mark</th><th>Files</th><th>Copied from</th><th>Builds on</th></tr></thead>\n  <tbody>\n${rows}\n  </tbody>\n</table></div>`;
    } else if (kind === "file") {
      inner = cards(list, (p) => `<code>${esc(p.path)}</code>${p.size ? `<br>${kb(p.size)}` : ""}`);
    } else if (kind === "instructions") {
      inner = cards(list, (p) => `<code>${esc(p.path)}</code>`);
    } else {
      inner = cards(list, (p) => esc(p.native ?? ""));
    }
    pbody += `\n${heading(3, slug, title, list.length)}\n<p class="gdesc">${esc(desc)}</p>\n${inner}`;
  }
  for (const [kind, title, desc] of NEED_GROUPS) {
    const list = ofKind(kind);
    if (!list.length) continue;
    const info = (p) => {
      if (kind === "model") return `Role: ${esc(p.role ?? "")}`;
      if (kind === "compute") return `Needs ${(p.needs ?? []).map((x) => `<code>${esc(x)}</code>`).join(", ")}`;
      if (kind === "key") return `${esc(p.service ?? "")}, for ${esc(p.for ?? "")}`;
      return esc(p.description ?? "");
    };
    pbody += `\n${heading(3, `needs-${kind}`, title, list.length)}\n<p class="gdesc">${esc(desc)}</p>\n${cards(list, info)}`;
  }
  section("parts", "Parts", pbody);

  // ── relationships ──
  const known = new Set(REL_ORDER.map(([k]) => k));
  const order = [...REL_ORDER, ...[...new Set(rels.map((r) => r.rel))].filter((k) => !known.has(k)).map((k) => [k, ""])];
  let rbody = "";
  for (const [rel, desc] of order) {
    const list = rels.filter((r) => r.rel === rel);
    if (!list.length) continue;
    const row = (r) => {
      let tail = r.to !== undefined ? ` ${id(r.to)}` : "";
      if (rel === "reads") tail += `<span class="file">: ${esc(r.file)}</span>`;
      if (rel === "copied-from") tail = ` <span class="src">${esc(r.source)} ${esc(r.version ?? "")}</span>`;
      return `  <li>${id(r.from)} <span class="rel">${esc(rel)}</span>${tail}</li>`;
    };
    rbody += `<div class="relgroup">\n${heading(3, `rel-${rel}`, rel, list.length)}\n${desc ? `<p class="gdesc">${esc(desc)}</p>\n` : ""}<ul class="rels${list.length < 4 ? " one" : ""}">\n${list.map(row).join("\n")}\n</ul></div>\n`;
  }
  section("relationships", "Relationships", rbody);

  // ── copied from ──
  const srcs = new Map();
  for (const r of rels.filter((x) => x.rel === "copied-from")) {
    const k = `${r.source}\u0000${r.version}\u0000${r.license}`;
    if (!srcs.has(k)) srcs.set(k, { r, skills: [] });
    srcs.get(k).skills.push(r.from);
  }
  const srows = [...srcs.values()].map(({ r, skills: ss }) => {
    const link = /^[\w.-]+\/[\w.-]+$/.test(r.source) ? `<a href="${GITHUB}${esc(r.source)}">${esc(r.source)}</a>` : esc(r.source);
    return `  <li><div class="src-top"><span class="id">${link}</span><span>version <code>${esc(r.version ?? "")}</code></span><span>license ${esc(r.license ?? "")}</span></div><p class="src-skills">${ss.length} ${ss.length === 1 ? "skill" : "skills"}: ${ss.map((x) => `<span class="mono">${esc(x)}</span>`).join(" ")}</p></li>`;
  }).join("\n");
  section("copied-from", "Copied from", `<ul class="srcs">\n${srows}\n</ul>`);

  const metas = `<div class="metas">${[
    ["version", agent.version],
    ["license", agent.license],
  ].filter(([, v]) => v).map(([k, v]) => `<span>${k} <b>${esc(v)}</b></span>`).join("")}${agent.source ? `<span>source <a href="${esc(agent.source)}">${esc(agent.source.replace(/^https?:\/\/(www\.)?github\.com\//, ""))}</a></span>` : ""}</div>`;
  return { name: agent.name ?? "composition", metas, note: comp.note ?? "", toc, body: sections.join("\n") };
}
