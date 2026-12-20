// chrome.mjs: the parts every page of commonagent.net/meshes/ shares: the
// head links, the theme bootstrap, the left menu, the footer and the closing
// script. tools/build-spec.mjs uses it for spec.html and versions.html;
// `node meshes/site/tools/chrome.mjs` rewrites the same parts of the
// hand-written pages between their marker comments, so a menu change is made
// here once.
//
// This site is served at a path of commonagent.net, not at a host of its own,
// so every link to one of its own pages and files is relative (spec.html, not
// /spec.html). Relative links stay inside /meshes/, inside
// /meshes/draft/ and inside /meshes/<version>/ without being moved.
//
// The menu lists the other standards in standards.json under "The Common Agent
// Standards", with the family page at commonagent.net first, as on the other
// sites of the suite.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SUITE_REPO = "https://github.com/CommonAgent/common-agent-standards";
export const REPO_URL = `${SUITE_REPO}/tree/main/meshes`;
export const FAMILY = "https://commonagent.net/";
export const SITE = "https://commonagent.net/meshes";
const LEFT_OUT = new Set(["meshes", "work-patterns"]);

const REGISTRY = resolve(dirname(fileURLToPath(import.meta.url)), "../../../standards.json");
export const SUITE = JSON.parse(readFileSync(REGISTRY, "utf8"));
export const ENTRY = SUITE.standards.find((s) => s.id === "meshes");
export const VERSION = ENTRY.version;

export const MARK = `<svg class="mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="31" height="31" rx="6.5" fill="#0F1A1E" stroke="#2A3B40"/><path d="M16 9 8.5 22.5 23.5 22.5Z" fill="none" stroke="#5E7378" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="16" cy="9" r="4.6" fill="#7CB3FF"/><circle cx="8.5" cy="22.5" r="4.2" fill="#34D399"/><circle cx="23.5" cy="22.5" r="4.2" fill="none" stroke="#F2A93B" stroke-width="2.6"/></svg>`;

export const headLinks = `<link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="site.css">
  <script>
  (function(){ var t=null; try{ t=localStorage.getItem('dev-theme'); }catch(e){}
    if(location.hash==='#dark') t='dark'; if(location.hash==='#light') t='light';
    if(t==='dark') document.documentElement.setAttribute('data-theme','dark'); })();
  </script>`;

/** The meta tags a page shares with the other sites of the suite: its
 *  canonical address and its social preview. `path` is "" for the front page. */
export function social({ path, title, description, type = "article" }) {
  const url = `${SITE}/${path}`;
  const e = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return `<meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Agent Meshes">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/brand/png/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Agent Meshes. Where agents and people work, and how meshes connect.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE}/brand/png/og-image.png">
  <link rel="canonical" href="${url}">`;
}

const chev = `<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ext = `<span class="ext" aria-hidden="true">↗</span>`;

export function rail(active) {
  const a = (href, label, key, external) =>
    `<a href="${href}"${key && key === active ? ' class="on" aria-current="page"' : ""}>${label}${external ? ext : ""}</a>`;
  const others = SUITE.standards.filter((s) => !LEFT_OUT.has(s.id))
    .map((s) => a(s.site, s.name, "", true)).join("\n          ");
  return `<aside class="rail" id="rail">
      <div class="railhead">
        <a class="brand" href="./" aria-label="Agent Meshes home">${MARK}<span class="wm">Agent <b>Meshes</b></span></a>
        <button class="iconbtn" id="theme" type="button" aria-label="Switch colour theme"><span class="to-dark"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1z" fill="currentColor"/></svg></span><span class="to-light"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.2" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 1v1.8M8 13.2V15M1 8h1.8M13.2 8H15M3 3l1.3 1.3M11.7 11.7L13 13M3 13l1.3-1.3M11.7 4.3L13 3"/></g></svg></span><span class="to-dark">Dark</span><span class="to-light">Light</span></button>
        <button class="iconbtn menubtn" id="menu" type="button" aria-expanded="false" aria-controls="rail"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>Menu</button>
      </div>
      <nav aria-label="Agent Meshes">
        <details class="sec" open>
          <summary>Agent Meshes${chev}</summary>
          <div class="items">
          ${a("./", "What it is", "home")}
          ${a("spec.html", "The specification", "spec")}
          ${a("gateway.html", "The gateway", "gateway")}
          ${a("schema/mesh.schema.json", "The mesh schema", "")}
          ${a("schema/connection.schema.json", "The connection schema", "")}
          ${a("schema/mesh-card.schema.json", "The card schema", "")}
          ${a("examples.html", "The examples", "example")}
          ${a("versions.html", "Versions and changelog", "versions")}
          ${a(REPO_URL, "On GitHub", "", true)}
          </div>
        </details>
        <details class="sec suite" open>
          <summary>The Common Agent Standards${chev}</summary>
          <div class="items">
          ${a(`${FAMILY}standards.html`, "Every standard", "", true)}
          ${others}
          </div>
        </details>
      </nav>
      <div class="foot">Agent Meshes is one of the <a href="${FAMILY}">Common Agent Standards</a>. It describes the place where agents and people work, where <a href="${FAMILY}spec.html">the Common Agent Specification</a> describes one agent. Sponsored by <a href="${SUITE.sponsor.url}">${SUITE.sponsor.name}</a>.</div>
    </aside>`;
}

export const footer = `<footer class="sitefoot">
        <div class="wrap">
          <span>Agent Meshes</span>
          <a href="spec.html">The specification</a>
          <a href="gateway.html">The gateway</a>
          <a href="schema/mesh.schema.json">The mesh schema</a>
          <a href="schema/connection.schema.json">The connection schema</a>
          <a href="schema/mesh-card.schema.json">The card schema</a>
          <a href="examples.html">The examples</a>
          <a href="versions.html">Versions</a>
          <a href="${REPO_URL}">GitHub</a>
          <a href="${FAMILY}">The Common Agent Standards</a>
          <span>Sponsored by <a href="${SUITE.sponsor.url}">${SUITE.sponsor.name}</a></span>
        </div>
      </footer>`;

export const tailScript = `<script>
  (function(){ var r=document.documentElement;
    document.getElementById('theme').addEventListener('click', function(){
      var dark = r.getAttribute('data-theme')!=='dark';
      if(dark) r.setAttribute('data-theme','dark'); else r.removeAttribute('data-theme');
      try{ localStorage.setItem('dev-theme', dark?'dark':'light'); }catch(e){} });
    var rail=document.getElementById('rail'), mb=document.getElementById('menu');
    mb.addEventListener('click', function(){ var o=rail.classList.toggle('open'); mb.setAttribute('aria-expanded', o?'true':'false'); });
  })();
  </script>`;

// Rewrite the marked regions of the hand-written pages.
const PAGES = { "index.html": "home" };
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  for (const [file, key] of Object.entries(PAGES)) {
    const p = resolve(ROOT, file);
    let s = readFileSync(p, "utf8").replace(/\r\n/g, "\n");
    const parts = { head: headLinks, rail: rail(key), footer, script: tailScript };
    for (const [name, html] of Object.entries(parts)) {
      const re = new RegExp(`(<!-- chrome:${name} -->)[\\s\\S]*?(<!-- /chrome:${name} -->)`);
      if (!re.test(s)) throw new Error(`${file}: no chrome:${name} markers`);
      s = s.replace(re, () => `<!-- chrome:${name} -->\n  ${html}\n  <!-- /chrome:${name} -->`);
    }
    writeFileSync(p, s);
    console.log(`${file}: chrome written`);
  }
}
