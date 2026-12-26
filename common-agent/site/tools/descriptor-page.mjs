// descriptor-page.mjs: the text of descriptor.html, the short explanation of
// the Agent Descriptor. It is written by hand. The rules are Section 6 of
// SPEC.md, and spec.html is where a reader finds them, so a change to Section 6
// that alters what this page says needs a change here too.
//
// {{...}} lists ids that earlier versions of the page carried. Each becomes an
// anchor at the part that now covers the subject, so old links keep working.

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ── the diagram ─────────────────────────────────────────────────────────────
const I = {
  in: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M9 14h6M12 11l3 3-3 3"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  book: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12M9 8h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  out: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  key: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="M12 14l4-5"/>',
};
const W = 904, top = 104, H = 86, gap = 14, L = 22, CW = 246, CX = 322, CWD = 260, R = W - 22 - CW;
const y = (i) => top + i * (H + gap);
const box = (x, i, req, href, icon, t, eg, f) => `<a href="${href}" class="${req ? "req" : "opt"}"><rect class="bx" x="${x}" y="${y(i)}" width="${CW}" height="${H}" rx="10"/>
<g class="ic" transform="translate(${x + 14} ${y(i) + 15})">${I[icon]}</g><text class="t" x="${x + 50}" y="${y(i) + 28}">${t}</text><text class="e" x="${x + 50}" y="${y(i) + 49}">${eg}</text><text class="m" x="${x + 50}" y="${y(i) + 71}">${f}</text></a>`;
const arrow = (x1, x2, i, req) => { const Y = y(i) + H / 2; return `<path class="ar ${req ? "req" : "opt"}" d="M${x1} ${Y}H${x2 - 8}"/><path class="hd ${req ? "req" : "opt"}" d="M${x2 - 10} ${Y - 6}L${x2 - 1} ${Y}L${x2 - 10} ${Y + 6}z"/>`; };
const left = [
  [1, "#kinds-of-input", "in", "Your request", "A PDF to summarize", "inputs[]"],
  [0, "#settings", "sliders", "Settings for the job", "Length, tone, model", "run_config"],
  [0, "#shared", "book", "Company material", "Your brand or glossary", "can_use[]"],
  [0, "#on-its-own", "clock", "Events and schedules", "A new file, every week", "triggers"],
];
const right = [
  [1, "#kinds-of-input", "out", "The result", "A one-page summary", "outputs[]"],
  [0, "#touch", "db", "Systems it uses", "Your document library", "systems[]"],
  [0, "#touch", "key", "What it can touch", "Reads files only", "authority"],
  [0, "#limits", "gauge", "Limits on one job", "One hour, 20 dollars", "ceilings"],
];
const mid = [
  ["#example", "Who it is", "summaries@example.org", "subject · acts_for"],
  ["#example", "What it does", "Summarizes a document", "does"],
  ["#how-open", "The work you can ask for", "Summarize a document", "offerings[]"],
  ["#publish", "Its signature", "Shows the agent published this", "signatures"],
];
const cardH = 4 * H + 3 * gap, seg = cardH / 4, sy = top + cardH + 24, sw = (W - 44 - 28) / 3;
const strip = [
  ["#data-use", "What happens to your data", "handling_ref"],
  ["#data-use", "Price and claims", "price_ref · compliance[]"],
  ["#for-people", "Words for people", "name · summary · will_not[]"],
];
const VH = sy + 66 + 22;
const svg = `<svg viewBox="0 0 ${W} ${VH}" role="group" aria-label="An Agent Descriptor as an interface: what goes in, the agent, and what comes out and what it can reach">
<rect class="sheet" x="1.5" y="1.5" width="${W - 3}" height="${VH - 3}" rx="16"/>
<path class="rule" d="M2 48H${W - 2}"/>
<text class="file" x="22" y="31">agent-descriptor.json</text>
<path class="ar req" d="M${W - 268} 26h28"/><text class="k" x="${W - 232}" y="31">Required</text><path class="ar opt" d="M${W - 140} 26h28"/><text class="k" x="${W - 104}" y="31">Optional</text>
<text class="h" x="${L}" y="86">What goes in</text><text class="h" x="${CX}" y="86">The agent</text><text class="h" x="${R}" y="86">Results and reach</text>
${left.map((r, i) => arrow(L + CW + 4, CX - 3, i, r[0]) + box(L, i, ...r)).join("\n")}
${right.map((r, i) => (i < 3 ? arrow(CX + CWD + 4, R - 3, i, r[0]) : "") + box(R, i, ...r)).join("\n")}
<rect class="core" x="${CX}" y="${top}" width="${CWD}" height="${cardH}" rx="14"/>
${mid.map(([h, t, e, f], i) => { const Y = top + i * seg; return `<a href="${h}">${i ? `<path class="div" d="M${CX + 18} ${Y}h${CWD - 36}"/>` : ""}<rect class="hit" x="${CX}" y="${Y}" width="${CWD}" height="${seg}"/><text class="t" x="${CX + 20}" y="${Y + 33}">${t}</text><text class="e" x="${CX + 20}" y="${Y + 55}">${e}</text><text class="m" x="${CX + 20}" y="${Y + 77}">${f}</text></a>`; }).join("\n")}
${strip.map(([h, t, f], i) => { const x = 22 + i * (sw + 14); return `<a href="${h}" class="opt"><rect class="bx" x="${x}" y="${sy}" width="${sw}" height="66" rx="10"/><text class="t" x="${x + 16}" y="${sy + 28}">${t}</text><text class="m" x="${x + 16}" y="${sy + 51}">${f}</text></a>`; }).join("\n")}
</svg>`;

// ── the example, each piece with the words beside it ────────────────────────
const rows = [
  [`{\n  "format": "agent-descriptor-v1",\n  "agent_version": "1.0.0",`, "Which format this follows, and which version of the agent it describes."],
  [`  "subject": {\n    "id": "UBMBH4BK6EIH…",\n    "handle": "summaries@example.org"\n  },`, "Who the agent is: its public key, and its name on the network."],
  [`  "acts_for": "anyone",`, "Whom it represents: <code>person</code>, <code>organization</code> or <code>anyone</code>. This one is a public service."],
  [`  "does": "Summarizes a document you send it.",`, "What it does, in one sentence."],
  [`  "offerings": [ {\n    "id": "summarize",\n    "name": "Summarize a document",\n    "does": "Writes a one-page summary.",`, "The work you can ask for. This agent has one offering. It refuses anything it doesn't list."],
  [`    "inputs": [ {\n      "name": "document",\n      "kind": "application/pdf",\n      "required": true\n    } ],`, "What you send: one PDF."],
  [`    "outputs": [ {\n      "name": "summary",\n      "kind": "text/markdown",\n      "when": "per_task"\n    } ]\n  } ],`, "What comes back: one Markdown file for each job."],
  [`  "signatures": [ {\n    "tag": "descriptor-statement-v1",\n    "by": "UBMBH4BK6EIH…",\n    "alg": "ed25519",\n    "sig": "…"\n  } ]\n}`, "The agent's own signature, made with the key above."],
];
JSON.parse(rows.map((r) => r[0]).join("\n")); // the pieces make one valid document
const example = `<div class="anno">\n${rows.map(([code, words]) => `<pre><code class="language-json">${esc(code)}</code></pre><p>${words}</p>`).join("\n")}\n</div>`;

// ── the page ────────────────────────────────────────────────────────────────
const BODY = `{{motivation primary s6-1 6-1-primary-and-others-bind}}
{{terms document s6-2 6-2-the-document s6-12 shape 6-12-the-former-shape}}
<h2 id="whats-in-it">What's in it</h2>
<p>This is one sample agent. Solid parts are in every running agent's Descriptor. Dashed parts are there when they help a reader. Select any part to read about it.</p>

<figure class="map">
<div class="scroll">{{MAP}}</div>
<div class="outside">
  <p class="ot">In other files</p>
  <div><b>Address and sign-in</b><span>On the <a href="https://a2a-protocol.org/latest/specification/">Agent Card</a> or the registration</span></div>
  <div><b>Keys and passwords</b><span>In the settings made at install</span></div>
  <div><b>Test results and reviews</b><span>In <a href="https://agentdoc.net/attestation.html">attestations</a> signed by others, shown in the <a href="https://agentdoc.net/">AgentDoc</a></span></div>
</div>
</figure>

<h2 id="example">A complete example</h2>
<p>This is a whole Descriptor for a small agent that summarizes documents. Nothing required is left out.</p>

{{ANNOTATED}}

<p id="kinds-of-input">{{kinds s6-3 6-3-kinds s6-13-7 6-13-7-kinds-as-specific-as-what-the-agent-takes}}For a file, <code>kind</code> is its media type. For anything else it is <code>text</code>, <code>url</code>, <code>identifier</code> (a name, such as a record number) or <code>document</code> (a file of any type). Be as exact as you can: other agents use it to work out what they can hand over. <a href="/spec.html#s6-3">More about kinds</a></p>

{{rules s6-4 6-4-the-rules doctrine s6-10 6-10-the-declaration-doctrine}}
<h2 id="ideas">Four ideas behind it</h2>
<dl class="ideas">
  <dt>Write each fact once</dt>
  <dd>The Descriptor is where the operator, whoever runs the agent, states a fact. A card or a registration can carry a copy, made from the Descriptor. If the two disagree, the copy is wrong.</dd>
  <dt>Missing means not stated</dt>
  <dd>If a field isn't there, the operator hasn't said. Never read it as no, as none, or as fine.</dd>
  <dt>No secrets and no addresses</dt>
  <dd>Say that the agent uses a ticket system. Leave out where it is and how the agent signs in.</dd>
  <dt>It is the operator's word</dt>
  <dd>Everything here is a claim. Proof comes from other people, in documents they sign themselves.</dd>
</dl>

<h2 id="where">Where it's used</h2>
<p>The Descriptor is the full description of an agent. Other places use it, or something made from it.</p>
<dl class="ideas">
  <dt>A2A Agent Card</dt>
  <dd>The short version, made from the Descriptor. It adds the address and sign-in, so other agents can connect.</dd>
  <dt>Registry</dt>
  <dd>Points to the signed Descriptor of each running agent, or keeps a copy.</dd>
  <dt>Package store</dt>
  <dd>Holds agents you can install. Each package carries a draft Descriptor, so you can judge an agent before you install it.</dd>
  <dt>Catalog</dt>
  <dd>Helps people choose an agent. It links to the <a href="https://agentdoc.net/">AgentDoc</a>, which combines the Descriptor with what others have found.</dd>
</dl>

{{declaration-set s6-9 6-9-the-wider-declaration-set}}
<h2 id="more">What else you can say</h2>

{{scope s6-11 6-11-scope-and-authority}}
<h3 id="how-open">How open the work is</h3>
<p>Some offerings do one named job. Others take any instruction you give them. <code>scope</code> says which, so nobody mistakes an agent that will try anything for one that can do anything.</p>
<table>
<thead><tr><th><code>scope</code></th><th>You can ask for</th></tr></thead>
<tbody>
<tr><td><code>task-specific</code></td><td>The named job. This is what you get if <code>scope</code> is left out.</td></tr>
<tr><td><code>open-with-focus</code></td><td>Anything within one area, such as software, documents or research.</td></tr>
<tr><td><code>open-ended</code></td><td>Anything. The agent makes no claim about how well it will do.</td></tr>
</tbody>
</table>
<p>The two open kinds must also say what they can touch, and set limits on time and cost.</p>

<h3 id="touch">What it can touch</h3>
<p><code>authority</code> lists what an offering can do beyond taking its inputs and returning its outputs.</p>
<table>
<thead><tr><th>Area</th><th>Values</th></tr></thead>
<tbody>
<tr><td>Files</td><td><code>reads-files</code>, <code>writes-files</code></td></tr>
<tr><td>Connected systems</td><td><code>reads-systems</code>, <code>updates-systems</code>, <code>triggers-systems</code></td></tr>
<tr><td>Everything else</td><td><code>runs-commands</code>, <code>reaches-network</code>, <code>sends-messages</code>, <code>spends-money</code></td></tr>
</tbody>
</table>
<p>An empty list means it touches nothing else. The systems themselves are listed in <code>systems[]</code>, each with the access it has and why. <a href="/spec.html#s6-11">All the rules on scope and authority</a></p>

<h3 id="limits">Limits on one job</h3>
<p><code>ceilings</code> caps the time, cost, spending and messages of a single job. Each limit also says what holds the agent to it: <code>rule</code> means software stops the job, and <code>model</code> means the AI model was asked to stay within it.</p>
<pre><code class="language-json">"ceilings": {
  "job_seconds": { "most": 3600, "decided_by": "rule" },
  "cost_per_job": {
    "most": { "amount_micro": 20000000, "currency": "USD" },
    "decided_by": "rule"
  }
}</code></pre>
<p>That is one hour and 20 US dollars, both enforced by software. An agent that can spend money or send messages must cap those too.</p>

<h3 id="data-use">Data use</h3>
<p>What happens to the content you send. The operator states it once, for the whole agent.</p>
<table>
<thead><tr><th>You want to know</th><th>What it can say</th></tr></thead>
<tbody>
<tr><td>Will you train on it, share it, or have people read it?</td><td>Any of three promises: <code>no_training</code>, <code>no_third_party_sharing</code>, <code>no_human_reading</code></td></tr>
<tr><td>How long do you keep it?</td><td>The longest it is kept, in days</td></tr>
<tr><td>Do you remember it for later jobs?</td><td>It remembers, or it starts clean each time</td></tr>
<tr><td>Who else benefits from what you remember?</td><td>Only my later jobs, or every caller's</td></tr>
<tr><td>Which other services see it?</td><td>Their names, AI model services included</td></tr>
<tr><td>Where does it go?</td><td>The places it may be processed or stored</td></tr>
</tbody>
</table>
<p>A promise that isn't listed hasn't been made. If you sign a contract with the operator, the contract is what counts. <a href="/spec.html#s6-9">All the rules on data use, compliance claims and access</a></p>

<h3 id="on-its-own">When it acts on its own</h3>
<p>Most agents wait to be asked. Some act when something happens, or once a week. <code>triggers</code> says what sets the agent off, whether it can set its own reminders, and whom it will contact.</p>
<pre><code class="language-json">"triggers": {
  "events": [ {
    "system": "tickets",
    "kind": "ticket-opened",
    "does": "Drafts a first reply for a person to send."
  } ],
  "schedules": [ {
    "every": "week",
    "does": "Sends its owner a summary of open tickets."
  } ],
  "sets_own": false,
  "contacts": ["owner"]
}</code></pre>
<p><a href="/spec.html#s6-2">All the rules on triggers</a></p>

<h3 id="settings">Settings for a job</h3>
<p><code>run_config</code> lists what can be changed from one job to the next, such as the model, the tone or the length. Each setting is one of two kinds:</p>
<ul>
  <li>A <b>preference</b>, such as tone. The choice made closest to the job wins.</li>
  <li>A <b>rule</b>, such as the most pages allowed. It can be tightened for a job, and never loosened.</li>
</ul>
<p>If a setting isn't listed, it can't be changed. <a href="/spec.html#s6-2">All the rules on settings</a></p>

{{s6-14 6-14-what-an-agent-draws-on-setup-library-and-this-job s6-14-1 6-14-1-the-three-sources s6-14-2 6-14-2-standing-assets s6-14-3 6-14-3-layers s6-14-4 6-14-4-can_use-what-an-agent-reads-from-a-library s6-14-5 6-14-5-run-records-cite-every-version-used s6-14-6 6-14-6-across-companies s6-14-7 6-14-7-an-example s6-14-8 6-14-8-checking-them}}
<h3 id="shared">Shared company material</h3>
<p>Your brand, style guide or glossary should be the same for every agent you use. <code>can_use</code> says which of these an agent reads, which parts it reads, and what it does when there isn't one.</p>
<pre><code class="language-json">"can_use": [ {
  "schema": "https://schemas.example.org/brand/v1",
  "reads": ["palette.ink", "type.heading.family"],
  "does": "Sets the colors and heading font.",
  "without": "Uses black text on white."
} ]</code></pre>
<p>A person approves each version of the material, and the record of every job lists the versions it was given. <a href="/spec.html#s6-14">All the rules on shared material</a></p>

{{s6-13 6-13-members-for-people-presentation-and-views s6-13-1 6-13-1-words-for-a-person s6-13-2 6-13-2-who-starts-it-and-who-gives-what s6-13-3 6-13-3-what-it-will-not-do-for-a-person s6-13-4 6-13-4-settings-a-page-can-draw s6-13-5 6-13-5-presentation s6-13-6 6-13-6-views s6-13-8 6-13-8-an-example-for-each-offering-a-person-starts s6-13-9 6-13-9-an-example s6-13-10 6-13-10-checking-them s6-13-11 6-13-11-the-agent39s-own-app}}
<h3 id="for-people">Words for people</h3>
<p>If people use the agent through a page, a few more fields help the page make sense to them.</p>
<table>
<thead><tr><th>Field</th><th>What it gives the page</th></tr></thead>
<tbody>
<tr><td><code>name</code>, <code>summary</code></td><td>A display name, and one sentence written for a person.</td></tr>
<tr><td><code>will_not[]</code></td><td>What the agent won't do, in plain words.</td></tr>
<tr><td><code>example</code></td><td>A sample job that really runs, on each offering. Required when a person can start the offering.</td></tr>
<tr><td><code>views[]</code></td><td>The agent's own way of displaying a result, such as a quiz.</td></tr>
<tr><td><code>app</code></td><td>A link to the agent's own web app.</td></tr>
</tbody>
</table>
<p><a href="/spec.html#s6-13">All the fields for people</a>, and <a href="/descriptor-ui.html">how a page uses them</a></p>

{{versioning s6-5 6-5-versioning-and-the-digest signature s6-6 6-6-the-signature serving s6-7 6-7-serving-and-discovery consumers s6-8 6-8-projections-and-consumers conformance}}
<h2 id="publish">Publish it, sign it, check it</h2>
<ol>
  <li><b>Write a draft.</b> It needs only <code>format</code>, <code>agent_version</code> and <code>does</code>. Most drafts also list the offerings.</li>
  <li><b>Install the agent.</b> That gives it an identity and settles whom it acts for.</li>
  <li><b>Sign it</b> with the agent's own key, so anyone can check a copy wherever they find it.</li>
  <li><b>Publish it.</b> An agent with a web domain serves it at <code>/.well-known/agent-descriptor.json</code>. Others put its location in their registration. Either way, the agent hands it over when asked.</li>
  <li><b>Replace it when something changes.</b> Each version is a whole new document. Keep the old ones available, because a contract may point to one.</li>
</ol>
<p>Contracts point to a Descriptor by its digest, a fingerprint of the exact file. A later edit can't change what was signed.</p>
<p>Software can check that a Descriptor is complete, correctly signed and free of addresses. Whether the agent really behaves that way takes a test by someone else. <a href="/spec.html#s6-8">The full list of checks</a>, and <a href="/conformance.html">the test files</a></p>`;

export const descriptorBody = `<div class="easy">\n${BODY
  .replace("{{MAP}}", () => svg)
  .replace("{{ANNOTATED}}", () => example)
  .replace(/\{\{([^}]+)\}\}/g, (_, ids) => ids.trim().split(/\s+/).map((id) => `<span class="alias" id="${id}"></span>`).join(""))}\n</div>`;
