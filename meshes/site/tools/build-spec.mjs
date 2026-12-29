// build-spec.mjs: write the generated parts of commonagent.net/meshes/ from
// meshes/ in the Common Agent Standards repository.
//
//   node meshes/site/tools/build-spec.mjs --out <folder>
//
// It writes, into the output folder:
//   spec.html        meshes/SPEC.md, the specification
//   versions.html    meshes/CHANGELOG.md, every version and the changelog
//   schema/          the JSON Schemas of a mesh and of a connection
//   examples/        the two example files, and examples.html, which sets them out to read
// and it fills, in the hand-written pages tools/render-site.sh has already
// copied there:
//   index.html       the line that names the version
//
// tools/render-site.sh at the repository root copies the hand-written pages
// (index.html, site.css and the rest) into the output folder first, then runs
// this, then moves every root-relative link under the base, marks the draft
// noindex, checks contrast and publishes. The pages of this site link to each
// other with relative links, because the site is served at a path of
// commonagent.net and not at a host of its own.
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { SITE, SUITE_REPO, REPO_URL, ENTRY, headLinks, social, rail, footer, tailScript } from "./chrome.mjs";

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STANDARD = resolve(HERE, "..");
const REPO = resolve(STANDARD, "..");
const arg = (flag) => { const i = process.argv.indexOf(flag); return i >= 0 ? process.argv[i + 1] : undefined; };
if (!arg("--out")) throw new Error("usage: node meshes/site/tools/build-spec.mjs --out <folder>");
const OUT = resolve(arg("--out"));
mkdirSync(OUT, { recursive: true });
const TAG_PREFIX = "meshes-v";

const read = (rel) => readFileSync(resolve(STANDARD, rel), "utf8").replace(/\r\n/g, "\n");
const git = (...a) => execFileSync("git", ["-C", REPO, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
let commit = "";
try { git("diff", "--quiet", "HEAD", "--", "meshes"); commit = git("rev-parse", "--short=8", "HEAD"); } catch { /* uncommitted or not a repository */ }

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
marked.setOptions({ gfm: true, breaks: false });
const write = (file, html) => { writeFileSync(resolve(OUT, file), html); console.log(`${file} written: ${(html.length / 1024).toFixed(0)} KB`); };
const source = (rel) => `<a href="${SUITE_REPO}/blob/main/meshes/${rel}">meshes/${rel}</a>`;
const stamp = (rel) => `Rendered from ${source(rel)} in the Common Agent Standards repository${commit ? `, at commit <span class="mono">${commit}</span>` : ""}.`;

// Headings get the ids the earlier copy of the site gave them ("3.3. The human
// part and the subject" is 3-3-the-human-part-and-the-subject), and the h2s
// make the table of contents.
function anchor(html) {
  const seen = new Map();
  const toc = [];
  const out = html.replace(/<h([1-4])>([\s\S]*?)<\/h\1>/g, (m, lvl, inner) => {
    const text = inner.replace(/<[^>]+>/g, "");
    let slug = text.toLowerCase().replace(/&amp;/g, "and").replace(/[^\w\s.§-]/g, "")
      .replace(/\./g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    if (n) slug = `${slug}-${n}`;
    if (lvl === "2") toc.push({ slug, text });
    return `<h${lvl} id="${slug}">${inner}<a class="hl" href="#${slug}" aria-label="Link to this section">#</a></h${lvl}>`;
  });
  return { html: out.replace(/<table>/g, '<div class="tablewrap"><table>').replace(/<\/table>/g, "</table></div>"), toc };
}

const PAGE_STYLE = `<style>
    html{ scroll-behavior:smooth; scroll-padding-top:20px; }
    .spec-hero{ padding-top:64px; padding-bottom:30px; border-bottom:1px solid var(--line); }
    .spec-hero h1{ font-size:clamp(2.2rem,4.2vw,3rem); margin:0 0 12px; }
    .spec-hero .sub{ color:var(--text-2); font-size:1.15rem; max-width:62ch; margin:0 0 6px; }
    .metas{ display:flex; gap:10px; flex-wrap:wrap; margin:16px 0 0; }
    .metas span{ font-size:.9rem; color:var(--text-2); border:1px solid var(--line);
      border-radius:100px; padding:4px 12px; background:var(--surface); }
    .metas span b{ color:var(--accent); font-weight:700; }
    .canon{ margin-top:16px; font-size:.95rem; color:var(--text-3); max-width:78ch; }
    .canon a{ color:var(--accent); }
    .toc{ margin:26px 0 0; border:1px solid var(--line); border-radius:12px; background:var(--surface);
      padding:16px 18px; columns:2; column-gap:28px; }
    .toc a{ display:block; font-size:.95rem; color:var(--text-2); text-decoration:none; padding:3px 0; break-inside:avoid; }
    .toc a:hover{ color:var(--accent); text-decoration:underline; }
    .spec{ padding-top:10px; padding-bottom:70px; }
    .spec h2{ font-size:1.75rem; margin:54px 0 14px; padding-top:22px; border-top:1px solid var(--line); }
    .spec h3{ font-size:1.25rem; margin:34px 0 10px; }
    .spec h4{ font-family:var(--disp); font-weight:600; font-size:1.05rem; margin:26px 0 8px; color:var(--text); }
    .spec .hl{ opacity:0; margin-left:8px; font-family:var(--wire); font-size:.8em; color:var(--accent); text-decoration:none; }
    .spec h2:hover .hl, .spec h3:hover .hl, .spec h4:hover .hl, .spec .hl:focus{ opacity:1; }
    .spec p, .spec li{ color:var(--text-2); max-width:76ch; }
    .spec a{ color:var(--accent); overflow-wrap:anywhere; }
    .spec strong{ color:var(--text); font-weight:600; }
    .spec code{ font-family:var(--wire); font-size:.86em; color:var(--accent); background:var(--accent-tint);
      border-radius:5px; padding:1px 5px; overflow-wrap:anywhere; }
    .spec pre{ background:var(--surface); border:1px solid var(--line); border-radius:12px;
      padding:16px 18px; overflow-x:auto; line-height:1.7; }
    .spec pre code{ background:none; padding:0; color:var(--text); font-size:.85rem; overflow-wrap:normal; }
    .spec blockquote{ margin:18px 0; border:1px solid var(--line); border-left:4px solid var(--accent);
      border-radius:10px; background:var(--surface); padding:12px 18px; }
    .spec .tablewrap{ margin:18px 0; overflow-x:auto; border:1px solid var(--line); border-radius:10px; }
    .spec table{ border-collapse:collapse; width:100%; }
    .spec th{ font-size:.85rem; font-weight:700; color:var(--text); text-align:left; padding:10px 14px;
      background:var(--surface); border-bottom:1px solid var(--line); }
    .spec td{ padding:9px 14px; border-bottom:1px solid var(--line); font-size:.95rem; color:var(--text-2); vertical-align:top; }
    .spec tr:last-child td{ border-bottom:0; }
    .spec td:first-child{ color:var(--text); }
    .spec hr{ border:0; border-top:1px solid var(--line); margin:40px 0; }
    @media (max-width:900px){ .toc{ columns:1; } .spec-hero{ padding-top:40px; } }
    @media (max-width:700px){
      .spec h2{ font-size:1.45rem; margin-top:40px; }
      .spec h3{ font-size:1.12rem; }
      .spec pre{ padding:12px 14px; overflow-x:visible; }
      .spec pre code{ font-size:.76rem; white-space:pre-wrap; overflow-wrap:anywhere; word-break:break-word; }
      .spec .tablewrap{ overflow-x:visible; }
      .spec th, .spec td{ padding:8px 9px; font-size:.86rem; overflow-wrap:anywhere; }
    }
  </style>`;

// A page in a folder below the site's root (examples/) reaches the shared files one level up.
const up = (html) => html.replace(/(\s(?:href|src)=")(?!https?:|#|\/|mailto:)([^"]*)"/g, (m, a, v) => `${a}../${v === "./" ? "" : v}"`);

function page({ file, active, title, description, eyebrow, h1, sub = "", metas = "", canon = "", toc = [], body, actions = "", style = "", depth = 0 }) {
  const U = depth ? up : (x) => x;
  const tocHtml = toc.length > 2 ? `<nav class="toc" aria-label="Sections">\n            ${toc.map((t) => `<a href="#${t.slug}">${t.text}</a>`).join("\n            ")}\n        </nav>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  ${U('<script async src="ga.js"></script>')}
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${social({ path: file, title, description })}
  ${U(headLinks)}
  ${PAGE_STYLE}${style}
</head>
<body>
  <div class="layout">

    ${U(rail(active))}

    <main class="main">

      <div class="wrap spec-hero">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h1>${esc(h1)}</h1>
        ${sub ? `<p class="sub">${esc(sub)}</p>` : ""}
        ${metas}
        ${canon ? `<p class="canon">${canon}</p>` : ""}
        ${actions ? `<div class="ex-actions">${actions}</div>` : ""}
        ${tocHtml}
      </div>

      <div class="wrap spec">
${body}
      </div>

      ${U(footer)}

    </main>
  </div>
  ${tailScript}
</body>
</html>
`;
}

// ── the specification ───────────────────────────────────────────────────────
const md = read("SPEC.md");
const head = md.match(/^# (.+)\n+(?:([^*\n][^\n]*)\n+)?\*\*Version:\*\*[\s\S]*?\*\*Date:\*\*.*\n/);
if (!head) throw new Error("SPEC.md does not start with the title and the Version, Status and Date lines");
const TITLE = head[1].trim();
const SUBTITLE = (head[2] ?? "").trim();
const VERSION = (head[0].match(/\*\*Version:\*\*\s*(.+)/) ?? [])[1].trim();
const DATE = (head[0].match(/\*\*Date:\*\*\s*(.+)/) ?? [])[1].trim();
if (VERSION !== ENTRY.version) throw new Error(`SPEC.md carries ${VERSION} and standards.json says ${ENTRY.version}`);
const chip = (k, v) => `<span>${k} <b>${esc(v)}</b></span>`;
{
  const anchored = anchor(marked.parse(md.slice(head[0].length)));
  const toc = anchored.toc;
  // A relative link out of the folder goes to the specification's page on its own site;
  // links to schema/ and examples/ stay relative, because those folders are copied into the site below.
  const SPECS = { "common-agent": "https://commonagent.net/spec.html", processes: "https://agentprocesses.ai/spec.html",
    mandate: "https://agentmandate.net/spec.html", messaging: "https://agentmessaging.ai/spec.html",
    emailing: "https://agentemailing.ai/spec.html" };
  const html = anchored.html.replace(/href="\.\.\/([a-z-]+)\/SPEC\.md"/g, (m, id) => {
    if (!SPECS[id]) throw new Error(`SPEC.md links to ../${id}/SPEC.md, which the site does not know a page for`);
    return `href="${SPECS[id]}"`;
  }).replace(/href="extensions\//g, `href="${SUITE_REPO}/blob/main/meshes/extensions/`).replace(/href="GATEWAY\.md"/g, 'href="gateway.html"');
  if (/href="\.\.\//.test(html)) throw new Error("SPEC.md links to a file outside meshes/ that the site does not carry");
  write("spec.html", page({
    file: "spec.html", active: "spec",
    title: `${TITLE}: the specification`,
    description: `${TITLE}: ${SUBTITLE}. The full text, version ${VERSION}.`,
    eyebrow: "The specification", h1: TITLE, sub: SUBTITLE,
    metas: `<div class="metas">${chip("version", VERSION)}${chip("date", DATE)}</div>`,
    canon: `${stamp("SPEC.md")} The schemas are <a href="schema/mesh.schema.json">schema/mesh.schema.json</a>, <a href="schema/connection.schema.json">schema/connection.schema.json</a> and <a href="schema/mesh-card.schema.json">schema/mesh-card.schema.json</a>. <a href="schema/mesh-package.schema.json">schema/mesh-package.schema.json</a> is the extension Mesh packages'. <a href="examples.html">The examples</a> show each format in use. <a href="versions.html">Versions and changelog</a> lists every version.`,
    toc, body: html,
  }));
}

// ── the gateway, a companion document ───────────────────────────────────────
{
  const gmd = read("GATEWAY.md");
  const gh = gmd.match(/^# (.+)\n+(?:([^*\n][^\n]*)\n+)?\*\*Version:\*\*[\s\S]*?\*\*Date:\*\*.*\n/);
  if (!gh) throw new Error("GATEWAY.md does not start with the title and the Version, Status and Date lines");
  const gTitle = gh[1].trim(), gSub = (gh[2] ?? "").trim();
  const gVersion = (gh[0].match(/\*\*Version:\*\*\s*(.+)/) ?? [])[1].trim();
  const gDate = (gh[0].match(/\*\*Date:\*\*\s*(.+)/) ?? [])[1].trim();
  const part = (ENTRY.parts ?? []).find((p) => p.path === "meshes/GATEWAY.md");
  if (!part || part.version !== gVersion) throw new Error(`GATEWAY.md carries ${gVersion} and standards.json says ${part?.version}`);
  const SPECS = { messaging: "https://agentmessaging.ai/spec.html", emailing: "https://agentemailing.ai/spec.html" };
  const a = anchor(marked.parse(gmd.slice(gh[0].length)));
  const html = a.html.replace(/href="\.\.\/([a-z-]+)\/SPEC\.md"/g, (m, id) => {
    if (!SPECS[id]) throw new Error(`GATEWAY.md links to ../${id}/SPEC.md, which the site does not know a page for`);
    return `href="${SPECS[id]}"`;
  });
  if (/href="\.\.\//.test(html)) throw new Error("GATEWAY.md links to a file outside meshes/ that the site does not carry");
  write("gateway.html", page({
    file: "gateway.html", active: "gateway",
    title: `${gTitle}: Agent Meshes`,
    description: `${gTitle}: ${gSub} Version ${gVersion}.`,
    eyebrow: "The gateway", h1: gTitle, sub: gSub,
    metas: `<div class="metas">${chip("version", gVersion)}${chip("date", gDate)}</div>`,
    canon: `${stamp("GATEWAY.md")} It is part of <a href="spec.html">Agent Meshes</a>, whose section 8 says when a mesh has a gateway.`,
    toc: a.toc, body: html,
  }));
}

// ── versions and changelog ──────────────────────────────────────────────────
{
  const log = [];
  for (const block of read("CHANGELOG.md").split(/^(?=## )/m)) {
    const m = block.match(/^## (\S+) \(([^)]*)\)\n+([\s\S]*?)\s*$/);
    if (m) log.push({ ver: m[1], when: m[2], text: m[3], id: `v${m[1].replace(/[^a-z0-9]+/gi, "-")}` });
  }
  if (!log.some((e) => e.ver === VERSION)) throw new Error(`CHANGELOG.md has no entry for ${VERSION}`);
  let kept = [];
  try {
    kept = git("tag", "-l", `${TAG_PREFIX}*`).split("\n").filter(Boolean).map((t) => t.slice(TAG_PREFIX.length));
  } catch { /* not a repository */ }
  const archive = kept.length
    ? ` A tagged version is also kept at an address of its own: ${kept.map((v) => `<a href="${SITE}/${encodeURIComponent(v)}/">${esc(v)}</a>`).join(", ")}.`
    : "";
  const rows = log.map((e) => `  <tr><td><a href="#${e.id}">${esc(e.ver)}</a></td><td>${esc(e.when)}</td><td>${marked.parseInline(e.text.split(/\.\s/)[0].replace(/\s*\n\s*/g, " ").replace(/\.$/, ""))}</td></tr>`).join("\n");
  const entries = log.map((e) => `<h3 id="${e.id}">${esc(e.ver)} (${esc(e.when)})</h3>\n${marked.parse(e.text)}`).join("\n");
  const body = `<h2 id="versions">Versions<a class="hl" href="#versions" aria-label="Link to this section">#</a></h2>
<p>The specification is published one version at a time. This site carries version ${esc(VERSION)}, dated ${esc(DATE)}, and the specification page names it at the top.</p>
<p>The source of every version is in the <a href="${REPO_URL}">Common Agent Standards repository</a>, where each version is tagged as <span class="mono">${TAG_PREFIX}</span> followed by the version.${archive} The main branch, which can be ahead of the published version, is rendered at <a href="${SITE}/draft/">commonagent.net/meshes/draft/</a>.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Version</th><th>Date</th><th>What it changed</th></tr></thead>
  <tbody>
${rows}
  </tbody>
</table></div>
<h2 id="changelog">Changelog<a class="hl" href="#changelog" aria-label="Link to this section">#</a></h2>
<p>The changelog is part of the standard's source and is reproduced here in full, newest first.</p>
${entries}`;
  write("versions.html", page({
    file: "versions.html", active: "versions",
    title: "Versions and changelog: Agent Meshes",
    description: "Every version of the Agent Meshes specification, with its date and what it changed.",
    eyebrow: "Versions", h1: "Versions and changelog",
    canon: stamp("CHANGELOG.md"),
    body,
  }));
}

// ── the two example files, set out to read ──────────────────────────────────
// examples.html shows examples/*.json as they are in the repository. The JSON
// files themselves are copied to the site below, byte for byte.
{
  const one = (file, id, heading, intro) => {
    const text = read(`examples/${file}`).trimEnd();
    return `<h2 id="${id}">${heading}<a class="hl" href="#${id}" aria-label="Link to this section">#</a></h2>
<p>${intro} <a href="examples/${file}">Download the file</a>.</p>
<pre><code>${esc(text)}</code></pre>`;
  };
  const body = [
    one("corvid-account.mesh.json", "a-mesh", "Fernhill runs a mesh for its Corvid Bank account.",
      "Sam owns this mesh. The client services team works in it, and Dana from Corvid Bank is a guest. It offers a copywriter, a report builder and the monthly client report. Its agents must run on the host or in Fernhill's own cloud. Their vendors must say they hold SOC 2."),
    one("inquiries.mesh.json", "a-mesh-inside-another", "Fernhill's inquiries team has a mesh inside its department's.",
      "The mesh has the client services department's people, agents and rules, and adds an owner of its own. It keeps the inquiries, which other meshes may read. It needs the customers and contacts that another mesh keeps, for as long as both are open."),
    one("riley-to-corvid.connection.json", "a-connection", "Riley shares work with the Corvid Bank mesh.",
      "This connection shares a notes agent and a folder of proposals from Riley's personal mesh. It ends on 31 January 2027. Riley proposed it, and Sam accepted it."),
    one("client-reporting.card.json", "a-card", "Fernhill posts a public card for its client reporting mesh.",
      "Anyone can read this card. It says the mesh builds client reports and checks their charts, and that its agents must hold an audited SOC 2. People at Fernhill can ask to join. Everything else goes through the mesh's gateway."),
    one("fernhill.agent-meshes.json", "an-index", "Fernhill lists its public cards on its own domain.",
      "Fernhill serves this file at fernhill.example/.well-known/agent-meshes.json, so a reader can find its public meshes and know Fernhill published them."),
    one("inquiries.package.json", "a-package", "A mesh for inquiries is written once, for any organization to open.",
      "This is the mesh.json of a mesh package. A mesh opened from it keeps inquiries and the forms they arrive on, lets other meshes read the inquiries, and needs the customers and contacts another package keeps. An organization can change how many minutes an inquiry may wait."),
  ].join("\n");
  write("examples.html", page({
    file: "examples.html", active: "example",
    title: "The examples: Agent Meshes",
    description: "A mesh, a connection, a card and an index, as Agent Meshes defines them.",
    eyebrow: "The examples", h1: "These examples show a mesh, a connection and a card.",
    sub: "",
    canon: `${stamp("examples/")} The documents validate against <a href="schema/mesh.schema.json">the mesh schema</a>, <a href="schema/connection.schema.json">the connection schema</a> and <a href="schema/mesh-card.schema.json">the card schema</a>. <a href="spec.html#11-format">Section 11 of the specification</a> defines the format.`,
    body,
  }));
}

// ── the schema and the example, so they can be downloaded from the site ────
for (const dir of ["schema", "examples"]) {
  cpSync(resolve(STANDARD, dir), resolve(OUT, dir), { recursive: true });
  console.log(`${dir}/ copied: ${readdirSync(resolve(STANDARD, dir)).length} file(s)`);
}

// ── the hand-written pages' generated parts ─────────────────────────────────
const fill = (file, fn) => {
  const p = resolve(OUT, file);
  if (!existsSync(p)) return;
  writeFileSync(p, fn(readFileSync(p, "utf8").replace(/\r\n/g, "\n")));
  console.log(`${file}: filled`);
};

fill("index.html", (s) => {
  const re = /(<!-- spec:version -->)[\s\S]*?(<!-- \/spec:version -->)/;
  if (!re.test(s)) throw new Error("index.html: no spec:version markers");
  return s.replace(re, () => `<!-- spec:version -->Agent Meshes ${esc(VERSION)}<!-- /spec:version -->`);
});

console.log(`${TITLE} ${VERSION} (${DATE})${commit ? `, commit ${commit}` : ", no commit stamp"}; written to ${OUT}`);
