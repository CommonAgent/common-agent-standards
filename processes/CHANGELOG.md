# Changelog

Versions of Agent Processes tagged in this repository, newest first. A version is
tagged as `processes-v` followed by the version, and the text in this folder at
that tag is the text of that version. Its history comes from jeffrschneider/agentprocesses.

## 0.12.0-draft (2026-12-12)

- Section 5.5: A trigger is a list of starts. Each is written as a `start:`
  line under the trigger sentence, naming its kind and then its words:
  `on request`, a person asks for a run, or an agent asks for someone;
  `on a schedule`, one of the organization's schedules comes round; or
  `on an event`, the record a `watch:` line names changes. Any one
  start begins a run. Events that must all have happened are one event
  start with `watch:` lines joined by `and`. Each start's words govern
  its `watch:` or `suggested rule:` line, and the trigger sentence becomes a
  summary that names no way in the starts do not carry. A date written
  on a record, such as a persona's review date, is an event, not a
  schedule.
- Section 5.5.1: Starting on request is the default: every process can be
  started by a person unless its document says
  `start: not on request - <why>`, which needs an event or a schedule
  start beside it. A runtime refuses and records a request to such a
  process. A phase of another process may still run it.
- Section 5.5.2: A trigger written without `start:` lines is one start besides
  the default: on a schedule where every `watch:` line is a clock
  (`every=`), and on an event otherwise, its `watch:` lines read as
  they always were.
- Sections 5.5.3 and 13.2: Every run's record names the start that began it on
  its `trigger:` line: the person who asked, the occurrence of the
  organization's schedule with its date, time and zone, or the record
  that changed. A schedule is never recorded as a person.
- Section 5.5.4: Where the trigger is rendered as data, it is a list with one
  object per start (`kind`, `text`, and `watch` or `suggested`, with
  the suggestion's `words`, `rule` and `counted_from`), and the items it carries sit beside the list. A trigger
  rendered as one object reads as Section 5.5.2 says.
- Section 5.6: A schedule has two layers, kept apart. The process document
  carries a suggestion: the suggested cadence in words, after
  `suggested:`, and as an RFC 5545 recurrence rule on a
  `suggested rule:` line, which names no date, zone or calendar. The
  organization's schedule (its rule, time zone, working-day calendar,
  whether it is on, skipped occurrences, and the items it hands each
  run) is not in the document; it is kept by whatever starts the
  organization's runs. Adopting a process offers the suggestion as the
  starting value; the organization can change it, turn it off or add
  more, and none of that changes the document.
- Section 5.6.1: "Working day" stays in the suggestion's words and the rule
  names Monday to Friday; holidays are the organization's calendar. A
  reference process may state the suggestion; it is the one chosen
  number a reference process may carry (Section 15.2).
- Section 5.6.2: What a runtime keeps for an organization's schedule: an IANA
  zone, without which no scheduled run starts; a working-day calendar,
  by which an occurrence on a day off moves to the next working day, or
  to the one before where the next would leave the rule's period; on or
  off and skipped occurrences; a record of every change. A late run
  starts once and is recorded; no occurrence is dropped without a
  record. An organization may also schedule a process whose document
  has no schedule start, where a person may start it.
- Section 5.6.3: A suggestion timed by the fiscal year is written relative to
  it ("the first working day of the quarter before the fiscal year
  starts"), with a rule written for a fiscal year that starts on 1
  January and a `counted from: the fiscal year` line. Adoption re-bases
  the rule by adding the months between January and the organization's
  fiscal year start to every `BYMONTH` value.
- Section 5.6.4: Section 20.1's four tests applied: the kinds and
  `not on request` change the work; the suggestion is needed by a
  person running from the page, and its rule stays beside its words as
  a `watch:` line does; the organization's schedule differs by
  organization and changes without the work changing, so it belongs to
  whatever starts runs; a catalog copies the starts and suggestions.
- Sections 5.2 and 5.3: `concurrency:` covers every start together, and each
  firing is resolved the same way whichever start it came from.
- Section 15.7: The Descriptor's offering is the start on request, absent where
  the document says `not on request`; each event start gives an event
  and each schedule start a schedule.
- Sections 17.1 and 17.3: What a conforming document and a conforming runtime
  owe for starts. Section 18.2: adding or removing a start, saying
  `not on request` and changing a suggestion are new versions; an
  organization changing its own schedule changes no document. Section
  21.1: the digest of a document's shape leaves out the `suggested
  rule:` and `counted from:` lines. Section 21.2: a test case may say
  which kind of start it stands in for, and an organization's schedule
  never begins a test run.
- Every new part is optional, and a trigger without starts reads as
  one, so a document valid under 0.11.3 is valid under this version.
  What changes for it is that a person may now start a run of it on
  request, which the format never refused and every catalog already
  offered.

## 0.11.3 (2026-12-05)

- The admission checker is now the admission controller, as Agent Roles
  1.13 says (agentroles.ai/admission-controller.html). The reference
  processes make-a-new-agent and onboard-an-agent use the new name, and
  their links go to the new Agent Roles page. The role does the same
  job, and no step changed.

## 0.11.2 (2026-11-28)

- The reference processes onboard-an-agent and offboard-an-agent name
  their example agents as plain text. The links went to a private
  catalog that readers could not open. No step changed.

## 0.11.1 (2026-11-28)

- There is one way in for every agent, as the Agent Development
  Lifecycle now says (agenticdevelopment.ai, stages.json 1.9.0). Two
  reference processes pass it.
- The reference process make-a-new-agent is version 4. Its phase
  approve-the-deploy becomes admit-the-agent: the admission checker
  checks the package's records against the organization's admission
  rules, marks each rule passed or failed with the line behind it, and
  records the owner's yes or no with who and when. The signed admission
  record is what deploy-the-agent carries out, and the checker deploys
  nothing. An agent made here needs no trial. The goal is unchanged; a
  handoff, a deviation, the policy, a record, the roster blank and a
  failure edge say so.
- The reference process onboard-an-agent is version 2. The outside
  agent is inspected (inspect-agent: its code read without running it,
  with no verdict), admitted for a trial where there is one
  (admit-for-trial), deployed to a test environment for the trial
  (deploy-for-trial), tried, admitted to go live (admit-to-go-live, in
  place of decide-go-live), given access (grant-access, in place of
  admit-and-grant), deployed (deploy-agent), and checked against its own
  declarations (check-conformance) before the context is handed over and
  it goes live. Inspection and the trial are marked as phases that do
  not run in every run (Section 6.5.2): an agent reached only through
  its A2A agent card goes to admission with its card, and an
  organization that needs no trial goes straight to the admission to go
  live. A failed conformance case goes back to that admission.
- The language does not change, and a document valid under 0.11.0 is
  valid under this version.

## 0.11.0 (2026-11-21)

- §15.7 An adopted process is an agent. It presents the interface the
  Common Agent Specification defines: another agent finds it, reads what
  it does and starts a run of it as it starts any agent's offering. Its
  Descriptor is generated from the document, and the runtime that runs
  the document is its harness. The section says which part of the
  document each member comes from: `does` from the goal and the close,
  the offering's inputs from what the trigger carries, its outputs from
  what the closing phases hand on and the run record, `triggers` from
  the trigger's watches and clock, `systems[]` from the bindings and
  the watches, `escalates[]` from the phases at `never`, and the limits
  from `concurrency:`, each phase's `by:` and the caps. Where the
  Descriptor and the document disagree, the document governs. A
  reference process has a Descriptor too, with its blanks left open as
  what setting it up needs, and a catalog may publish it. The Common
  Agent Specification 0.43.0, Section 12.5.1, says how a package carries
  the document and names its harness.
- §15.4 A blank MAY end, inside its brackets, in a mark saying what
  kind of answer it takes: `(person)`, `(system)`, `(policy)`,
  `(number)` or `(run)`, as in `<your legal reviewer (person)>`. The
  mark is not part of the answer, and whoever fills the blank replaces
  it whole. A blank whose words already say its kind, or that sits in a
  place this specification defines, needs no mark.
- §15.3 A role SHOULD keep one wording throughout a document: in the
  activity table, in every blank that names it, and as the owner of the
  phases it holds.
- Every new part is optional, so a document valid under 0.10.2 is valid
  under this version.

## 0.10.2 (2026-11-12)

- The reference process make-a-new-agent is version 3. Version 2 had the
  two writing phases right, but inside build-the-agent it fixed an order
  (the architecture, the agent's own files, the suite, the scripts), each
  checked before the next started and unchanged once it passed. That was
  not the intent. In version 3 the builder writes those four in whatever
  order it works best, and a check it can't change judges them together.
  One order stays fixed: the suite is shown to fail against an empty
  stand-in for every script, and once the scripts are first judged against
  it, it can't change. The goal, the phase, a handoff, the policy, a
  record and a failure edge say so. The language does not change, and a
  document valid under 0.10.1 is valid under this version.

## 0.10.1 (2026-11-11)

- The reference process make-a-new-agent is version 2: two writing phases
  where there were five. The person writes or approves the spec, then one
  builder makes everything else once it is approved, and each stage passes a
  check the builder does not control before the next begins. Agent Roles
  v1.10 says one agent may take on several roles. The language does not
  change, and a document valid under 0.10.0 is valid under this version.

## 0.10.0 (2026-11-10)

- §8.4.1 Starting on a draft. A handoff out of a phase that waits on a
  person (a `human:` phase at `never`, or a `supervised` phase) MAY end
  with `on draft: <key>`, naming the handoff the person is reading. The
  receiving phase may then begin on that draft. Nothing it produces is
  handed on, it does not close, and no edge out of it is satisfied
  until the handoff exists. Where what it was given changed, or the
  handoff never arrives, its work is discarded. A phase that acts in
  the world, or is at `never`, does not start on a draft. Each early
  round is recorded with its draft and whether it was kept (§13.3).
  §6.5, §8.4 and §17.3 name the exception; §17.3 gains the matching
  obligations. No document in the corpus changes.

## 0.9.2 (2026-11-01)

- §21.1: a test case is pinned to the digest of the process's shape, the
  SHA-256 of its text with the `bindings:` block left out. Swapping or
  upgrading the agent that holds a role keeps a suite valid; changing the
  process itself does not.
- §6.7.1: a deviation line MAY end with `limit: <n>`, the most times one
  run may take that way back; the run stops there and says so.
- The five reference processes in `processes/reference/` no longer reuse a
  handoff key as a record key (§8.6), and onboard-an-agent no longer gives
  two handoffs one key. make-a-new-agent, record-an-incident
  and retire-an-agent now name a quality gate (§12.2).

## 0.9.1 (2026-11-01)

- §21.3: a test run runs every phase as it would for real, models
  included. Only a phase that acts in the world (sends to somebody
  outside, publishes, pays, signs) returns its stand-in, decided by what
  its holder declares; a holder that declares none runs as it does for
  real. Calling a model is not acting in the world. §17.3's test-run
  obligations say the same.

## 0.9.0 (2026-11-01)

- Test runs (§21). A process can be tested by a program. A test run
  follows a test case kept beside the document: `carried:` (what the run
  is handed), `answer:` (how each approval is answered, approve, changes
  or reject, in order where a phase runs more than once), `stand-in:`
  (what a phase that reaches outside returns in place of acting) and
  `expect:` (what must be true at the end). The record says `mode: test`
  and names the test case; every answer is the test case's, never a
  person's; no phase reaches outside; test runs are kept out of anything a
  reader relies on for the real work. A test case written for another
  digest of the document is refused. A process MAY have a suite.
- §7.3: an approval waits for a person on every real run; a test run is
  the one exception, and §17.3 gains the matching obligations.
- No process document changes, so no document in the corpus fails
  anything new.

## 0.8.0 (2026-11-01)

- Published. Earlier versions were working drafts.
- A process offered to others, or a reference process published to be
  adopted, is listed as a process entry under the Common Agent catalog
  profile, Section 14, which copies the header, pins the document by
  digest, names the agent that runs it and discloses the phases held
  outside and by people (§1.3).

- A trigger can say what a run is handed when it starts, written
  `carries:` under the trigger sentence (§5.4): each item by name, what it
  is, and `required` or `optional`. The items are the trigger's handoff. A
  runtime does not start a run without every required item, fills no
  optional item with a default the document does not state, and names in
  the run record what the run was handed (§13.2, §17.3).
- `from:` can name a process copied from another organization, written
  `<owner> <id> v<n>`, not only a reference process (§4). A copy carries
  none of the original's people, and blanks stand in their places.
- A document can name `example:`, somewhere to see what a run produced
  (§4). The catalog gains an `example` column that copies it, so the
  catalog still keeps nothing of its own.
- A `supervised` phase is approved by a person on every run, the first run
  of a new version, a trial run and a run started by the approver included
  (§7.3, §17.3). Skipping an approval is a lower level, and a lower level
  is an amendment.
- Extensions (§20): an optional `extensions:` block, the last in the
  document, for what only software needs. Each extension is defined by its
  own published document and named by its address and version. An
  extension never changes the work; a runtime that does not know one runs
  the document as if its lines were absent; and lines this specification
  does not define go nowhere else. §20.1 gives the four tests that decide
  whether something belongs in this specification, in an extension, in
  whatever starts runs, or in the catalog. The first two extensions are
  published beside the specification: `start-form` and `typed-handoffs`
  (`processes/extensions/`).
- Every new part is optional, so no document in the corpus fails anything
  new.

## 0.7.1-draft (2026-10-24)

- Editorial. The site's Reference processes section gains three reference
  processes for the agents an organization runs itself, kept in
  `processes/reference/`: `ref/dev/make-a-new-agent`, which turns a request
  into an approved spec, a test suite written before the scripts, a package,
  a deploy on the owner's yes and a conformance check by an agent that built
  none of it; `ref/dev/record-an-incident`, which turns a quiet agent or a
  failed job into a timeline that names the source of every fact and every
  gap, and leaves the decision to a person; and `ref/dev/retire-an-agent`,
  which tells whoever depends on an agent, takes down its listing, removes
  it on the owner's yes and closes its AgentDoc with the date and the
  reason. The intro of every reference process drops its line about whether
  the process has run. The incident process states its first phase as the
  watcher or a person noticing, and the make-a-new-agent and retire-an-agent
  processes drop the sentences that said why a phase stays with the owner.
  No rule in this specification changes.

## 0.7.0-draft (2026-10-19)

- A run MAY close with a signed close (§13.5.1): one attestation, made by
  the process owner in the record convention of the Common Agent
  Specification §8.1 under the tag `agent-process-close-v1`, that names
  every record the run left by the SHA-256 of its exact bytes, from `RUN`
  through `RUN DONE`. A reader who holds the records can check that they are
  the records the owner closed the run on, with none added, changed or
  dropped. A runtime that writes one lists every record in it and writes no
  record for the run after it (§17.3). The signed close is `evidence` of what
  the records were. Whether what they say is true is a separate question,
  which the close does not answer.
- The reference process `ref/gm/offboard-an-agent` closes with a signed
  close, so the run's own records are the signed proof of exit. Its
  `sign-exit` gate stays for an organization that wants named people to
  countersign, and is marked as a phase that does not run in every run.
- Both reference processes give their exception phase a row in the activity
  table (`close-rejected` in onboarding, `escalate-holdout` in offboarding),
  so the table and the phase list describe the same work in the same order,
  and each activity's description is cut to fit the 60 characters a
  catalog's diagram gives it. The same documents are in the agentcatalog
  library.
- The minor version moves because the signed close adds obligations for a
  runtime that writes one.

## 0.6.1-draft (2026-10-19)

- Editorial. The site gains a Reference processes section with two
  reference processes, `ref/gm/onboard-an-agent` and
  `ref/gm/offboard-an-agent`, kept in `processes/reference/`. They bring
  an agent of another owner into an organization's work and take it out
  again, using acts the Common Agent Standards already define. No rule in
  this specification changes.

## 0.6.0-draft (2026-10-18)

- A process document can name the Agent NDA every outside participant
  shares, written `confidential-under:` in the header (Section 4). The
  value is the agreement's identifier, version and digest, or the blank
  `<your agreement>` in a reference process (Section 15.2).
- Every agent of another owner that holds a phase or receives a handoff
  MUST belong to an owner bound by that agreement, as Agent NDA §8.1
  defines it. A runtime that implements the key checks before it starts
  such a phase or delivers such a handoff, refuses with the reason
  named, and records a `REFUSED:` record in the run record
  (Sections 8.4, 13.2 and 17.3).
- The process owner MUST be a party to the named agreement, as the
  discloser of the open offer or as a member, and a runtime that
  implements the key does not start a run when it is not (Section 4).
- A phase that runs another process passes the agreement on to the
  inner run. An inner document with no `confidential-under:` of its own
  is held to the outer agreement. An inner document that names its own
  is held to both, so it can add an agreement and cannot drop the outer
  one. A firing that joins an inner run already in flight is checked
  against the outer agreement first (Sections 4 and 6.3.1).
- An agent that a `harness:` phase contracts on its own is bound by
  flow-down only (Agent NDA §5.5), and the runtime does not check it.
- The check is enforced at the runtime that makes it. What each party
  does with the material afterwards stays a recorded promise under the
  agreement. A runtime that does not implement the check says so under
  Section 11.3.
- A phase's `under:` (Section 6.4.1) is unchanged, and a document can
  carry both. The section recommends a multilateral agreement when
  outside parties pass their own material to each other, and an open
  offer from the process owner when every handoff carries only the
  process owner's material.
- The key is optional and no document in the corpus carries it, so no
  document fails anything new.

## 0.5.1-draft (2026-10-18)

Editorial, with no normative change. Section 6.3 says that a `convenes`
phase runs in one shared record, which is a room by default and can be a
message thread or a document's version history, following Agent Collab
v1.1. No requirement, field, example, or section number changes.

## 0.5.0-draft (2026-10-18)

- A phase can be handed to an agent that runs its own loop, written
  `harness: <what the agent works out>` (Section 6.3). The process names
  the output and never reaches inside the phase, and the phase closes
  with one `HARNESS DONE` record shaped like a run's close (Section
  13.3). This is harness-led orchestration.
- The form replaces `runs <pattern>:`, which named a pattern from Agent
  Work Patterns, a library that has been retired. A runtime reads
  `runs` followed by any name other than `process` as a `harness:`
  phase, so documents written against earlier versions stay readable.
- A conforming runtime has a sixth set of obligations, for `harness:`
  phases (Section 17.3), and translation names the `harness:` phase as
  a part that is often lost (Section 16.2).
- The reference profile no longer describes itself by comparison with a
  work pattern (Section 15).

## 0.4.0-draft (2026-09-17)

The first version tagged in the Common Agent Standards repository, as
`processes-v0.4.0-draft`. Earlier changes are recorded in the history of this folder.
