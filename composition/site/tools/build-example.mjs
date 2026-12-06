// build-example.mjs: turn a composition.json into the readable page of a worked
// example. tools/build-spec.mjs calls it for examples/design-agent.html; the JSON
// file is copied beside the page unchanged, and a change to the JSON changes the
// page the next time the site is built. Node only, no dependencies.
//
// Nothing on the page is a long flat list: skills are grouped into families,
// the files of each skill into folders (collapsed until opened), tools by the
// file that defines them, needs by kind, and relationships by type and then by
// what they point at.
//
// It returns the pieces of a page (name, metas, note, toc, body); build-spec.mjs
// puts them in the site's page frame.

const GITHUB = "https://github.com/";
const ESC_FIRST = ["scripts", "references", "assets"];
const NEED_GROUPS = [
  ["model", "Models", "One for each role the agent uses a model in."],
  ["compute", "Compute", "A machine with the programs the agent runs."],
  ["key", "Keys", "Accounts the code reads a key for. Only the service is named, never the key."],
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
    .spec code{ font-size:.9rem; }
    .spec .hl{ font-size:.9rem; }
    .canon{ font-size:1rem; color:var(--text-2); }
    .ex-actions{ display:flex; gap:12px; flex-wrap:wrap; margin:20px 0 0; }
    .ex-sum{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; }
    .ex-sum li{ border:1px solid var(--line); border-radius:12px; background:var(--surface); padding:14px 16px; max-width:none; }
    .ex-sum b{ display:block; font-family:var(--disp); font-size:2rem; line-height:1.1; color:var(--accent); }
    .ex-sum span{ display:block; font-size:.95rem; color:var(--text-2); margin-top:4px; }
    .ex-sum span.sub{ font-size:.9rem; color:var(--text-3); margin-top:2px; }
    .spec h3 .count, .spec h4 .count{ font-family:var(--body); font-weight:500; font-size:1rem; color:var(--text-3); margin-left:8px; }
    .spec .gdesc{ margin:-4px 0 14px; color:var(--text-3); font-size:.95rem; }
    .rail .foot, .rail .ext, .eyebrow, .iconbtn, .menubtn, .spec th, .sitefoot .wrap, .btn{ font-size:.9rem; }
    .pmark{ display:inline-block; font-size:.9rem; font-weight:600; border-radius:100px;
      padding:2px 11px 2px 9px; border:1px solid currentColor; white-space:nowrap; line-height:1.5; }
    .pmark i{ display:inline-block; width:10px; height:10px; background:currentColor; margin-right:7px; vertical-align:-1px; }
    .pmark.portable{ color:var(--accent); background:var(--accent-tint); }
    .pmark.portable i{ border-radius:50%; }
    .pmark.bound{ color:var(--amber); background:var(--amber-tint); }
    .pmark.bound i{ transform:rotate(45deg) scale(.85); }
    .pmark.plain{ color:var(--text-2); background:var(--bg); }
    .pmark.plain i{ border-radius:2px; }
    .parts{ list-style:none; margin:0 0 6px; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr)); gap:10px; }
    .parts li{ border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:11px 14px; max-width:none; color:var(--text-2); min-width:0; }
    .parts .top{ display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; }
    .parts .id{ font-family:var(--wire); font-size:.92rem; font-weight:600; color:var(--text); overflow-wrap:break-word; min-width:0; }
    .parts .meta{ display:block; font-size:.95rem; margin-top:4px; overflow-wrap:anywhere; }
    .parts .meta code{ font-size:.88rem; }
    .spec h4.sub{ font-size:1rem; margin:22px 0 8px; }
    .spec h4.sub code{ font-size:.9rem; }
    .skhead, .sk > summary{ display:grid; grid-template-columns:minmax(11rem,1.4fr) 8.5rem 4rem minmax(15rem,2fr) minmax(0,2fr); gap:6px 16px; align-items:baseline; }
    .skhead{ padding:6px 14px; font-size:.9rem; font-weight:700; color:var(--text); }
    .sk{ border:1px solid var(--line); border-radius:10px; background:var(--surface); margin:0 0 8px; }
    .sk > summary{ list-style:none; cursor:pointer; padding:10px 14px; font-size:.95rem; color:var(--text-2); }
    .sk > summary::-webkit-details-marker{ display:none; }
    .sk .n{ font-family:var(--wire); font-size:.92rem; font-weight:600; color:var(--text); overflow-wrap:anywhere; }
    .sk > summary .n::before{ content:"+"; display:inline-block; width:1.1em; color:var(--accent); font-weight:700; }
    .sk[open] > summary .n::before{ content:"\\2212"; }
    .sk.nofiles > summary{ cursor:default; }
    .sk.nofiles > summary .n::before{ content:""; }
    .sk .mono{ font-family:var(--wire); font-size:.9rem; overflow-wrap:anywhere; }
    .sk .inner{ padding:2px 14px 12px; border-top:1px solid var(--line); }
    .fold{ margin:8px 0 0; }
    .fold > summary{ cursor:pointer; font-size:.95rem; color:var(--text); padding:4px 0; }
    .fold > summary b{ font-family:var(--wire); font-size:.92rem; }
    .fold > summary .c{ color:var(--text-3); margin-left:8px; }
    .fold > summary .pmark{ margin-left:10px; }
    .flist{ list-style:none; margin:6px 0 4px; padding:0; columns:2 380px; column-gap:28px; }
    .flist li{ break-inside:avoid; padding:2px 0; max-width:none; font-size:.95rem; color:var(--text-3); overflow-wrap:anywhere; }
    .flist code{ font-size:.88rem; color:var(--text); background:none; padding:0; }
    .sk.nofiles .row{ display:grid; grid-template-columns:minmax(11rem,1.4fr) 8.5rem 4rem minmax(15rem,2fr) minmax(0,2fr); gap:6px 16px; align-items:baseline; padding:10px 14px; font-size:.95rem; color:var(--text-2); }
    .sk.nofiles .n{ padding-left:1.1em; }
    .spec h5.toolfile{ font-family:var(--body); font-size:.95rem; font-weight:600; margin:14px 0 6px; color:var(--text-2); }
    .spec h5.toolfile code{ font-size:.9rem; }
    .srcs{ list-style:none; margin:0; padding:0; display:grid; gap:12px; }
    .srcs li{ border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:14px 16px; max-width:none; }
    .src-top{ display:flex; flex-wrap:wrap; gap:6px 24px; align-items:baseline; color:var(--text-2); }
    .src-top .id{ font-family:var(--wire); font-size:.95rem; font-weight:600; }
    .src-top code{ font-size:.88rem; overflow-wrap:anywhere; }
    .spec p.src-skills{ margin:10px 0 0; max-width:none; line-height:1.9; }
    .src-skills .mono{ font-family:var(--wire); font-size:.88rem; color:var(--text); display:inline-block; margin-right:12px; }
    .relgroup{ margin:0 0 6px; }
    .rels{ list-style:none; margin:0 0 6px; padding:0; columns:3 330px; column-gap:28px; }
    .rels.one{ columns:1; }
    .rels li{ break-inside:avoid; padding:5px 0; border-bottom:1px solid var(--line); max-width:none; font-size:.97rem; color:var(--text-2); overflow-wrap:anywhere; }
    .rels .id{ font-family:var(--wire); font-size:.9rem; font-weight:600; color:var(--text); }
    .rels .rel{ font-family:var(--wire); font-size:.9rem; color:var(--accent); }
    .rels .file, .rels .src{ font-family:var(--wire); font-size:.9rem; color:var(--text-2); }
    @media (max-width:1100px){
      .skhead{ display:none; }
      .sk > summary, .sk.nofiles .row{ grid-template-columns:minmax(0,1fr); gap:3px; }
      .sk.nofiles .row [data-label]::before{ content:attr(data-label) ": "; color:var(--text-3); font-weight:600; font-family:var(--body); }
      .sk > summary [data-label]::before{ content:attr(data-label) ": "; color:var(--text-3); font-weight:600; font-family:var(--body); }
      .sk > summary .m::before{ content:none; }
      .ex-sum b{ font-size:1.7rem; }
      .flist, .rels{ columns:1; }
    }
  </style>`;

export function renderExample(comp, esc) {
  const parts = comp.parts ?? [];
  const rels = comp.relationships ?? [];
  const byId = new Map(parts.map((p) => [p.id, p]));
  const kindOf = (id) => byId.get(id)?.kind;
  const ofKind = (k) => parts.filter((p) => p.kind === k);
  const skills = ofKind("skill");
  const files = ofKind("file");
  const agent = comp.agent ?? {};

  const mark = (p) => {
    if (p.bound) return `<span class="pmark bound"><i aria-hidden="true"></i>Bound to ${esc(p.bound)}</span>`;
    if (p.portable) return `<span class="pmark portable"><i aria-hidden="true"></i>Portable</span>`;
    return "";
  };
  const id = (s) => `<span class="id">${esc(s)}</span>`;
  const kb = (n) => (n < 1024 ? `${n} bytes` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const heading = (level, slug, text, n, cls = "") =>
    `<h${level}${cls ? ` class="${cls}"` : ""} id="${slug}">${text}${n === undefined ? "" : ` <span class="count">${n}</span>`}<a class="hl" href="#${slug}" aria-label="Link to this section">#</a></h${level}>`;
  const slugOf = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const groupBy = (list, key) => { const m = new Map(); for (const x of list) { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };

  // ── numbers, all counted from the file ──
  const reads = rels.filter((r) => r.rel === "reads");
  const pairs = new Set(reads.map((r) => `${r.from}\u0000${r.to}`));
  const copied = new Map(rels.filter((r) => r.rel === "copied-from").map((r) => [r.from, r]));
  const tools = ofKind("tool");
  const mcp = tools.filter((t) => t.native === "MCP server");
  const codeTools = tools.filter((t) => t.native !== "MCP server");
  const skillOf = (f) => skills.find((s) => s.path && f.path.startsWith(`${s.path}/`));
  const inSkills = files.filter((f) => skillOf(f)).length;
  const summary = [
    [skills.length, "skills", ""],
    [files.length, "files", `${inSkills} in skills, ${files.length - inSkills} stored apart`],
    [reads.length, "links between skills", `${plural(pairs.size, "pair")} of skills`],
    [copied.size, "skills copied from elsewhere", ""],
    [ofKind("helper").length, "helpers", ""],
    [tools.length, "tools", `${mcp.length} MCP servers, ${codeTools.length} code tools`],
  ];

  const sections = [];
  const toc = [];
  const section = (slug, text, inner) => { toc.push({ slug, text }); sections.push(`${heading(2, slug, esc(text))}\n${inner}`); };

  section("summary", "Summary", `<ul class="ex-sum">\n${summary.map(([v, l, s]) => `  <li><b>${v}</b><span>${esc(l)}</span>${s ? `<span class="sub">${esc(s)}</span>` : ""}</li>`).join("\n")}\n</ul>`);

  // ── per skill facts ──
  const builds = new Map(), skillFiles = new Map();
  for (const r of rels) if (r.rel === "builds-on") builds.set(r.from, [...(builds.get(r.from) ?? []), r.to]);
  for (const f of files) { const s = skillOf(f); if (s) skillFiles.set(s.id, [...(skillFiles.get(s.id) ?? []), f]); }

  // Families: the skills copied from one source stay together, and the one the
  // others build on most leads. The agent's own skills are split by whether
  // they build on one another.
  const families = [];
  for (const [source, rs] of groupBy([...copied.values()], (r) => `${r.source}\u0000${r.version ?? ""}`)) {
    const members = rs.map((r) => byId.get(r.from));
    const incoming = (s) => rels.filter((r) => r.rel === "builds-on" && r.to === s.id && members.includes(byId.get(r.from))).length;
    const root = members.slice().sort((a, b) => incoming(b) - incoming(a))[0];
    const [src, ver] = source.split("\u0000");
    const title = members.length > 1 && incoming(root) > 1
      ? `The ${root.id} family`
      : `From ${src}`;
    members.sort((a, b) => (a === root ? -1 : b === root ? 1 : a.id.localeCompare(b.id)));
    families.push({ title, note: `copied from ${src}${ver ? ` ${ver}` : ""}`, members });
  }
  const own = skills.filter((s) => !copied.has(s.id));
  const ownIds = new Set(own.map((s) => s.id));
  const parent = new Map(own.map((s) => [s.id, s.id]));
  const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
  for (const r of rels) if (r.rel === "builds-on" && ownIds.has(r.from) && ownIds.has(r.to)) parent.set(find(r.from), find(r.to));
  const comps = [...groupBy(own, (s) => find(s.id)).values()];
  const linked = comps.filter((c) => c.length > 1).flat();
  const alone = comps.filter((c) => c.length === 1).flat();
  if (linked.length) families.push({ title: "The agent's own skills that build on one another", note: "written for this agent", members: linked.sort((a, b) => a.id.localeCompare(b.id)) });
  if (alone.length) families.push({ title: "The agent's own skills that stand alone", note: "written for this agent", members: alone.sort((a, b) => a.id.localeCompare(b.id)) });
  families.sort((a, b) => b.members.length - a.members.length || a.title.localeCompare(b.title));
  // keep the leading family first, the agent's own after it, then the rest
  const rank = (f) => (f.title.startsWith("The agent's own") ? 1 : 0);
  families.sort((a, b) => rank(a) - rank(b));

  const folderOf = (skill, f) => {
    const rest = f.path.slice(skill.path.length + 1);
    const i = rest.indexOf("/");
    return i < 0 ? "" : rest.slice(0, i);
  };
  const fileList = (list, prefixLen) =>
    `<ul class="flist">${list.map((f) => `<li><code>${esc(f.path.slice(prefixLen))}</code> ${kb(f.size ?? 0)}</li>`).join("")}</ul>`;
  const folders = (list, prefixOf, labelOf, folderKey) => {
    const g = groupBy(list, folderKey);
    const keys = [...g.keys()].sort((a, b) => {
      const ia = ESC_FIRST.indexOf(a), ib = ESC_FIRST.indexOf(b);
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib);
      if (a === "") return 1;
      if (b === "") return -1;
      return a.localeCompare(b);
    });
    return keys.map((k) => {
      const fs = g.get(k);
      const mk = new Set(fs.map((f) => (f.bound ? `b:${f.bound}` : f.portable ? "p" : "")));
      const one = mk.size === 1 ? mark(fs[0]) : "";
      return `<details class="fold"><summary><b>${esc(labelOf(k))}</b><span class="c">${plural(fs.length, "file")}</span>${one}</summary>${fileList(fs, prefixOf(k))}</details>`;
    }).join("\n");
  };

  const skillRow = (s) => {
    const fl = skillFiles.get(s.id) ?? [];
    const cp = copied.get(s.id);
    const on = builds.get(s.id) ?? [];
    const cells = `<span class="n">${esc(s.id)}</span><span class="m">${mark(s)}</span><span class="f" data-label="Files">${fl.length}</span><span class="c" data-label="Copied from">${cp ? esc(`${cp.source} ${cp.version ?? ""}`.trim()) : "not copied"}</span><span class="b" data-label="Builds on">${on.length ? on.map((x) => `<span class="mono">${esc(x)}</span>`).join(", ") : "none"}</span>`;
    if (!fl.length) return `<div class="sk nofiles"><div class="row">${cells}</div></div>`;
    const inner = folders(fl, (k) => s.path.length + 1 + (k ? k.length + 1 : 0), (k) => (k === "" ? "top level" : k), (f) => folderOf(s, f));
    return `<details class="sk"><summary>${cells}</summary><div class="inner">${inner}</div></details>`;
  };
  const skHead = `<div class="skhead" aria-hidden="true"><span>Skill</span><span>Mark</span><span>Files</span><span>Copied from</span><span>Builds on</span></div>`;

  // ── parts ──
  const card = (p, extra) => `  <li><div class="top">${id(p.id)}${mark(p)}</div>${extra ? `<span class="meta">${extra}</span>` : ""}</li>`;
  const cards = (list, extra) => `<ul class="parts">\n${list.map((p) => card(p, extra(p))).join("\n")}\n</ul>`;
  let pbody = `<p>Every part has an id. Portable means it works on any harness that follows the standard it names. Bound means it works only with the harness it names.</p>`;

  const ins = ofKind("instructions");
  if (ins.length) pbody += `\n${heading(3, "parts-instructions", "Instructions", ins.length)}\n<p class="gdesc">The text the agent follows.</p>\n${cards(ins, (p) => `<code>${esc(p.path)}</code>`)}`;

  pbody += `\n${heading(3, "parts-skills", "Skills", skills.length)}\n<p class="gdesc">Grouped by where each came from and what it builds on. Open a skill to see its files by folder.</p>`;
  for (const f of families) {
    pbody += `\n${heading(4, `skills-${slugOf(f.title)}`, esc(f.title), f.members.length, "sub")}\n<p class="gdesc">${esc(f.note[0].toUpperCase() + f.note.slice(1))}.</p>\n${skHead}\n${f.members.map(skillRow).join("\n")}`;
  }

  const stored = files.filter((f) => !skillOf(f));
  if (stored.length) {
    const apart = rels.filter((r) => r.rel === "stores-apart");
    const owners = [...new Set(apart.map((r) => r.from))];
    pbody += `\n${heading(3, "parts-files", "Files stored outside any skill", stored.length)}\n<p class="gdesc">${owners.length ? `Kept apart from ${esc(owners.join(", "))}.` : "Kept apart from the skills."}</p>\n${folders(stored, (k) => k.length + 1, (k) => k || "top level", (f) => f.path.slice(0, f.path.lastIndexOf("/")))}`;
  }

  if (tools.length) {
    pbody += `\n${heading(3, "parts-tools", "Tools", tools.length)}`;
    if (mcp.length) {
      const notSetUp = mcp.every((t) => /commented-out/.test(t.description ?? ""));
      pbody += `\n${heading(4, "tools-mcp", "MCP servers", mcp.length, "sub")}\n<p class="gdesc">${notSetUp ? "Examples in config, not set up. " : ""}Named in <code>${esc([...new Set(mcp.map((t) => t.path))].join(", "))}</code>.</p>\n${cards(mcp, (t) => (/commented-out/.test(t.description ?? "") ? "Example in config, not set up" : esc(t.description ?? "")))}`;
    }
    if (codeTools.length) {
      pbody += `\n${heading(4, "tools-code", "Code tools", codeTools.length, "sub")}\n<p class="gdesc">Grouped by the file that defines them.</p>`;
      for (const [path, list] of groupBy(codeTools, (t) => t.path ?? "")) {
        pbody += `\n<h5 class="toolfile"><code>${esc(path || "no file named")}</code> <span class="count">${list.length}</span></h5>\n${cards(list, (t) => esc(t.native === "code tool" ? "" : t.native ?? ""))}`;
      }
    }
  }

  const helpers = ofKind("helper");
  if (helpers.length) pbody += `\n${heading(3, "parts-helpers", "Helpers", helpers.length)}\n<p class="gdesc">Other agents this one hands work to.</p>\n${cards(helpers, (p) => `${esc(p.native ?? "")}${p.path ? `, <code>${esc(p.path)}</code>` : ""}`)}`;

  for (const [kind, title, desc] of NEED_GROUPS) {
    const list = ofKind(kind);
    if (!list.length) continue;
    const info = (p) => {
      if (kind === "model") return `Role: ${esc(p.role ?? "")}${p.must?.length ? `. Must: ${esc(p.must.join(", "))}` : ""}`;
      if (kind === "compute") return `Needs ${(p.needs ?? []).map((x) => `<code>${esc(x)}</code>`).join(", ")}`;
      if (kind === "key") return `${esc(p.service ?? "")}${p.for ? `, for ${esc(p.for)}` : ""}${p.description ? `<br>${esc(p.description)}` : ""}`;
      return esc(p.description ?? "");
    };
    pbody += `\n${heading(3, `needs-${kind}`, esc(title), list.length)}\n<p class="gdesc">${esc(desc)}</p>\n${cards(list, info)}`;
  }
  section("parts", "Parts", pbody);

  // ── relationships ──
  const known = new Set(REL_ORDER.map(([k]) => k));
  const order = [...REL_ORDER, ...[...new Set(rels.map((r) => r.rel))].filter((k) => !known.has(k)).map((k) => [k, ""])];
  const subKey = {
    has: (r) => `${kindOf(r.to) ?? "other"}s`,
    "routes-to": (r) => r.from,
    reads: (r) => r.to,
    "builds-on": (r) => r.to,
    "stores-apart": (r) => r.from,
    "copied-from": (r) => `${r.source}${r.version ? ` ${r.version}` : ""}`,
    needs: (r) => r.to,
  };
  const subTitle = {
    has: (k) => `${k}`,
    "routes-to": (k) => `from ${k}`,
    reads: (k) => `reading ${k}`,
    "builds-on": (k) => `building on ${k}`,
    "stores-apart": (k) => `stored apart by ${k}`,
    "copied-from": (k) => `from ${k}`,
    needs: (k) => `needing ${k}`,
  };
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
    const ul = (l) => `<ul class="rels${l.length < 4 ? " one" : ""}">\n${l.map(row).join("\n")}\n</ul>`;
    let inner;
    const key = subKey[rel];
    const g = key ? groupBy(list, key) : null;
    if (g && g.size > 1) {
      inner = [...g.entries()].map(([k, l]) => `${heading(4, `rel-${rel}-${slugOf(k)}`, esc(subTitle[rel](k)), l.length, "sub")}\n${ul(l)}`).join("\n");
    } else inner = ul(list);
    rbody += `<div class="relgroup">\n${heading(3, `rel-${rel}`, esc(rel), list.length)}\n${desc ? `<p class="gdesc">${esc(desc)}</p>\n` : ""}${inner}</div>\n`;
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
    return `  <li><div class="src-top"><span class="id">${link}</span><span>version <code>${esc(r.version ?? "")}</code></span><span>license ${esc(r.license ?? "")}</span></div><p class="src-skills">${plural(ss.length, "skill")}: ${ss.map((x) => `<span class="mono">${esc(x)}</span>`).join(" ")}</p></li>`;
  }).join("\n");
  section("copied-from", "Copied from", `<ul class="srcs">\n${srows}\n</ul>`);

  const metas = `<div class="metas">${[
    ["version", agent.version],
    ["license", agent.license],
  ].filter(([, v]) => v).map(([k, v]) => `<span>${k} <b>${esc(v)}</b></span>`).join("")}${agent.source ? `<span>source <a href="${esc(agent.source)}">${esc(agent.source.replace(/^https?:\/\/(www\.)?github\.com\//, ""))}</a></span>` : ""}</div>`;
  return { name: agent.name ?? "composition", metas, note: comp.note ?? "", toc, body: sections.join("\n") };
}
