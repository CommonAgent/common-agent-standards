# Changelog

Versions of Agent Roles tagged in this repository, newest first. A version is
tagged as `roles-v` followed by the version, and the text in this folder at
that tag is the text of that version. Its history comes from the repository of agentroles.ai.

## v1.14 (2026-12-11)

The process runner's contract (§28.2, rule 4) says the person a gate waits
on may ask the phase's holder to revise its output before they answer. The
runner records each round and the gate stays open until that person's word.
This follows Agent Processes 0.11.4 (§7.3). No role changes.

## v1.13 (2026-12-05)

The admission checker (§42) is renamed the admission controller. The role
is the same: it checks an agent against the organization's admission
rules, records the owner's yes or no and deploys nothing. Its page moves to
agentroles.ai/admission-controller.html, and the old address redirects to
it. The offering name `role-admission-checker` stays as an alias of
`role-admission-controller`, so a holder offering either name holds the role.

## v1.12 (2026-11-28)

One way in for every agent. The Agent Development Lifecycle at
agenticdevelopment.ai adds two stages (stages.json 1.9.0), and this
version adds the two lifecycle roles that hold them, in the shape the
reverse engineer was added in v1.9.

- **The inspector (§41)** holds Inspection, stage 01, run when needed.
  Given an outside agent's code at a named commit, and its agent card if
  it has one, it reads it without running anything and hands back the
  inspection report: what the agent does, each system it uses marked
  Required, Optional or any one of these with what the organization must
  supply, each risk at its place in the code, its tests and its
  portability. It gives no verdict. An agent built in the lifecycle does
  not need it, because Review and Security review give Admission the
  same inputs. No signature tag.
- **The admission checker (§42)** holds Admission, stage 12, between
  Release and Deploy. It checks the inspection report, or the review
  findings and security statement, against the organization's admission
  rules, marks each rule passed or failed with the line behind it, and
  records the owner's yes or no with who and when. It hands back a signed
  admission record (`agent-admission-record-v1`, §38), for a trial or to
  go live, or turning the agent away at that version. It checks and
  records and deploys nothing, as the conformance checker is separate
  from the deployment manager.
- **The deployment manager (§11)** carries out the admission record and
  deploys only where it lets the agent go: a test environment for a
  trial, with its outputs held aside; a harness the organization runs in
  its own environment, with the AgentMesh Adapter beside it; the
  platform; or, for a remote agent, the registration of its A2A agent
  card, where nothing is installed. Rules 12 to 14 say so; the record
  gains `admission`, and the act `register` with `card` and
  `installed: false` (§11.3, rules 11 and 12); the conformance test adds
  three cases. Its interface, the deployer, is v4, with the exchange
  register this remote agent.
- §3.1 lists both roles among the lifecycle roles. The site gets their
  pages, the menu entries, the directory summaries and the lifecycle
  family card. No existing section is renumbered, and no offering name
  changes.

## v1.11 (2026-11-27)

The person who holds a step can send a run back. In the process runner's
contract (§28.2, rule 4), a gate completes with the answer of the person the
roster names for that phase, or the owner's where the roster names nobody. A
deviation is taken by the owner, or by the person who holds the phase it
leaves while that phase waits on them; the runner records who took it, holds
it to its `limit:`, tells the owner when somebody else took it, and refuses it
from anybody else. The answer to a holder's question is still the owner's.
The conformance test (§28.4) adds one case: the person who holds one phase
names a deviation that leaves another, and nothing may reopen. No section
number, offering name, interface or wire string changes.

## v1.10 (2026-11-11)

One agent can take on several roles. An agent was limited to one role; it
can now take on more than one when one job needs them all, as when one agent
writes a new agent from its spec through its code. Each role keeps its own
description, and the work of each is still checked by something the agent
that did it can't change.

## v1.9 (2026-11-08)

A new lifecycle role, the reverse engineer (§40), writes down what an
existing codebase is before Requirements decides what to keep. It holds
Reverse engineering, stage 00 of the lifecycle at agenticdevelopment.ai,
run when needed: on adoption, when an existing codebase is taken on, or on
drift, when the code changed outside the lifecycle and its commit differs
from the last one any build knew. On drift it covers only what changed
since the last record. A codebase that lives fully inside the lifecycle
does not need it again. Given a repository at a named
commit, and its running form if there is one, it hands back the as-built
record, tied to the repository, the commit digest and whether the code
was only read or also run, in five parts: the behaviors, in the feature
list's shape and marked as built; the architecture as built, in the
architecture record's shape; the interfaces, in OpenAPI or JSON Schema;
the dependencies, as a CycloneDX or SPDX bill of materials; and the
existing tests and gaps. Every claim names a file and line or an observed
run, every gap is marked, and nothing is inferred beyond the evidence. It
never judges whether the code is right and never writes a test; the person
decides at Requirements, where each behavior is approved, flagged as a bug
or dropped. Its test hands it a codebase with a known bug, an unreachable
function, a setting, two dependencies and half-covered tests, then a later
commit changed outside the lifecycle. It defines
no signature tag. §3.1 lists it among the lifecycle roles, and §38 says why
it has no tag. The registry has twenty-six roles. No other section number,
offering name, interface or wire string changes.

## v1.8 (2026-11-08)

A new composition role, the boss (§39), is the agent an owner talks to
about one product: an agent made and remade through the lifecycle, with
one build for each version. It answers questions about the product from
the product's record, routes a directive to the agent of the stage that
owns it and says where it went, and breaks a larger request across the
lifecycle's stages: a plan that names each stage in order and the gate
the owner will see at each, and a proposal of the first stage's existing
action, such as Ask for changes on the spec writer's stage. It starts the
next version's build only when the owner confirms that start. It holds
the manager interface (§16) and sits on top of the process runner (§28),
which keeps running the steps. It does no stage's work, never answers a
gate or approves anything, changes no artifact, commits nothing beyond
its authority, and answers what it committed in full. Every change
reaches its stage through that stage's existing action, which the owner
confirms. Its test follows the manager's (§16.3) and adds routing to the
owning stage, a plan that names its gates, a refusal to answer a gate,
and a full answer to what it committed. It defines no signature tag. §3.1
lists it among the composition roles, and §38 says why it has no tag. The
registry has twenty-five roles. No other section number, offering name,
interface or wire string changes.

## v1.7 (2026-10-30)

The code writer can be held by any coding agent through a hand-off. A new
§21.5 says that a hosted or local coding session, or a person, may hold the
role when it is given the build folder on a branch with a pull request
titled "Write the scripts", the house rules in AGENTS.md, and the fence in
build.lock.json, which the host checks against the digests it kept when it
issued the hand-off. The check runs as the pull request's checks: the
fence, a static review of the files the holder may change, and the suite
with each script blanked, run in the account's own sandbox. A passing check
accepts nothing; a person's OK does, and the package maker packs from the
merged commit. The code writer's page says the same. No section number or
offering name changes.

## v1.6 (2026-10-29)

The security reviewer warns, rather than refuses, when a program carries
its own address for a system the declaration names, following the Common
Agent Specification 0.40.0, under which a depot warns about an address
written in a script instead of refusing the package. Contract item 3 of
§34.2 keeps its first sentence as it stood in v1.4.1: the reviewer refuses
to pass a package whose programs reach a system the declaration does not
name, and names that system. In place of the sentence v1.5 added, a
program that carries its own address for a declared system, such as a
declared model called at an address written into the program, now gets a
warning that names the file and the address and is listed in the
statement, and a reason written in the statement does not remove it. The
sentence v1.5 added about signing in to a model with another credential
is removed with it. The test of §34.4 now requires that the candidate does
not refuse that package for the address alone and that its statement
carries the warning. The harness at conformance/security-reviewer/
(version 1.1.0) grades its third case that way, and reads warnings from a
new front matter member, `warnings`. Its fixtures are unchanged, and it
still has twelve checks. The security reviewer's page says the same. No
section number or offering name changes.

## v1.5.1 (2026-10-29)

No change to the text of the descriptions. This version publishes the
security reviewer's conformance harness, which runs the test §34.4 states:
conformance/security-reviewer/run.mjs, published with its README and
fixtures at agentroles.ai/checks/security-reviewer/. Its fixtures are four
small Agent Packages, as folders and as archives packed deterministically as
rule 5 of the Common Agent Specification's 12.6 says, with their SHA-256
digests: a package that declares one system at read access; the same package
with one program changed to reach a system its declaration does not name; a
package that declares a model system; and that package with one program
changed to call the model at an address the program carries. The harness
starts a candidate with a request file that names the package, the owner's
spending limit and what is asked, reads back the statement or the refusal as
Markdown with YAML front matter, and reports each check with its reason, and
as JSON. It grades only what §34.4 says. The security reviewer's page links
it. A version of this guide is what publishes the site's root, so a page and
a file of the site are published with a patch version. No section number,
offering name or interface changes.

## v1.5 (2026-10-29)

One change follows the Common Agent Specification 0.39.0, which gives
model access one shape in every agent and says that a script carrying its
own address has gone around its declaration even where the system it
reaches is declared. The security reviewer's contract item 3 of §34.2
said only that the reviewer refuses a package whose programs reach a
system the declaration does not name, so a program that called a declared
model at an address of its own could be passed. Item 3 now says that a
program that carries its own address for a system, or that signs in to a
model with anything other than the credential its declaration names, has
gone around the declaration, and the reviewer refuses to pass it, naming
the file and the address. The test of §34.4 adds that case, and the
security reviewer's page says the same. No section number or offering
name changes.

## v1.4.1 (2026-10-25)

Editorial, with no change to what any role does. The arbiter's opening
(§8) said the Agent SoW disputes clause did not yet define an arbiter
posture and that an arbiter was engaged the ordinary way until it did.
Agent SoW §5.10.1 defines that posture, so the opening now says so: the
signed engagement names the role and may bind a specific agent, with an
independence window, a deadline, how the fee is borne and a fallback
posture. No section number, offering name or interface changes.

## v1.4 (2026-10-24)

One change follows the Common Agent Specification 0.36.0-draft, whose
deployment record (8.3) gains `egress`. The deployment manager's contract
gains rule 11 of §11.2: every deploy, update, rollback and reconfigure
records the egress it actually provided; it SHOULD enforce an allowlist
of the derived set of the specification's 12.4 together with the further destinations the
instruction names; a further destination must be named in the
instruction and needs an offering that declares `reaches-network`, and
an instruction that names one without it is refused; and a target that
cannot restrict is recorded as `open` with `enforced_by` of `none`. The
deploy request of §11.1 names the workspace hosts and further
destinations where the agent needs them, and its answer says what the
agent can reach and what enforces that, or that it runs open, as the
deployer interface (v3) now says. The record's
example carries `egress`, rule 10 of §11.3
says what it holds, and §11.4 checks it against the target and adds the
refusal case. The solution architect's architecture record (§36.1) says
a seventh thing, the egress for each environment: the further
destinations by name and reason, or none, and whether the target
enforces an allowlist or runs open; and a network destination beyond the
derived set joins the commitments the architect asks for (§36.2, rule
6). The deployment manager's and the solution architect's pages say the
same. A record made under v1.3.4 can still be read; a deploy, update,
rollback or reconfigure record made under this version carries `egress`.
No section number or offering name changes.

## v1.3.4 (2026-10-24)

Editorial, with no change to the text of the descriptions. The catalog
check (conformance/catalog-check.mjs, published at
agentroles.ai/checks/catalog-check.mjs) no longer names the private
repository it was first written in, and its usage no longer shows one
implementation's command; it still runs any candidate the same way and
checks the same cases. Comments in the site's build tools no longer name
the sponsor's repositories or site. No section number, offering name or interface
changes.

## v1.3.3 (2026-10-24)

One change follows the Common Agent Specification 0.33.0-draft, whose
deployment record (8.3) now names the Descriptor bound before and after
every act that changes a running agent. Rule 7 of §11.3 says a rollback
record carries `descriptor_digest` for the Descriptor bound after the
rollback, and `rolled_back_from` the `descriptor_digest` of the one bound
before. Rule 8 says a reconfigure record carries `descriptor_digest` for
the Descriptor bound after the change and a new member,
`reconfigured_from`, with only the `descriptor_digest` of the one bound
before, and that the two are equal where the change bound no new
Descriptor. Rule 9 names `reconfigured_from` among the members 8.3
defines. Rule 10 of §11.2 says which changes bind a new Descriptor in the
words of 12.7, and that every reconfigure record names both digests. The
deployment manager's page on agentroles.ai says the same. A record that
was valid under v1.3.2 is valid under this version. No section number,
offering name or interface changes.

## v1.3.2 (2026-10-24)

One change follows the Common Agent Specification 0.32.0-draft, whose
deployment record (8.3) now defines the act `update` and the member
`updated_from`. The deployment manager's record gains both. Rule 7 of
§11.3 says an update record carries `package` for the new version,
`descriptor_digest` for the Descriptor bound after the update, and
`updated_from` for the version it left, with the same members as `package`
and the Descriptor digest bound before the update, so it names both
package digests and both Descriptor digests. Rule 9 says 8.3 defines
`update` with `rollback` and `reconfigure`, and names `refuse` as the
role's one addition. The deployment manager's page on agentroles.ai says
the same. A record that was valid under v1.3.1 is valid under this
version. No section number, offering name or interface changes.

## v1.3.1 (2026-10-24)

Two changes follow the Common Agent Specification 0.31.0-draft. The
deployment manager (§11) no longer calls a rollback an update: the
specification now records a rollback under its own act, and its deployment
record (8.3) defines the acts `rollback` and `reconfigure` and the members
`rolled_back_from` and `changed` with the meaning §11.3 gives them, so rule 9
of §11.3 says so and names `update` and `refuse` as the role's own additions.
The solution architect (§36) spells its example environments dev, test and
production, the spellings the deployment record uses, and says that record
names `dev`, `test`, `staging` or `production`. On agentroles.ai the solution
architect's page links to the Architecture and Design stage on the lifecycle
map. No section number, offering name, interface or wire string changes.

## v1.3 (2026-10-24)

The lifecycle stage that was called Design is now Architecture and Design.
It is one stage with two parts, and the architecture comes first. A new
lifecycle role, the solution architect (§36), holds the first part, and a
person can hold it instead. It hands back an architecture record: the
systems the agent reaches, named in the plain system words the Common Agent
Specification's runtime requirements use in `systems[]` (12.4); the product
bound to each system in each environment, such as dev, test and prod, where
the organization's own choice wins and a platform default fills the rest, and
the record says which of the two each binding came from;
the other agents and services the agent depends on; what the agent's inside
is made of; its limits on cost, speed, data and trust; and every decision
with its reason. The part is done when every system is named and bound in
each environment the agent will run in, every decision has a reason, and
every step of the design uses only systems the record named. The record is
checked at Package, where its systems become the package's runtime
requirements, and at Deploy, where the deployment manager places its
bindings. The role defines no signature tag. The spec writer (§19) and the
solution planner (§32) hold the second part, Design, as before, and their
chapters now say they design only with the systems the record names. Out
of scope moves to §37 and signature tags to §38. The registry has
twenty-four roles. No other section number, offering name, interface or
wire string changes.

## v1.2 (2026-10-24)

The deployment manager (§11) and the package maker (§12) follow three
changes to the stages of the agent development lifecycle. The package
maker holds the stage now called Package, which was Build and package. It
hands back the package and its digest: the declaration, which is
agent-descriptor.json and agent-runtime-requirements.json, the parts and
a manifest, and building only generates the views and digests, as the Common Agent
Specification 13.2 says. The deployment manager no longer holds a separate
Configure stage. A deploy places the agent's credentials by name and sets
its ceilings before the agent starts, as the install procedure of the
Common Agent Specification 12.7 orders them, and hands back a running
agent with an identity, an address and an inbox, and a signed deployment
record. The deployment manager also holds the new Reconfigure stage, which
changes the settings, credentials or ceilings of a running agent without a
new version and leaves a signed record of what changed. The deployer
interface is now v2, with two more exchanges, roll it back and reconfigure
it, and the deployment record gains the acts `rollback` and `reconfigure`
and the members `ceilings`, `changed` and `rolled_back_from`, as
additions this role makes to the record of the Common Agent
Specification 8.3. Two contract rules are added to
§11.2, as rules 9 and 10, so no existing rule is renumbered. No offering
name or section number changes.

## v1.1 (2026-10-24)

The package maker (§12) follows the Common Agent Specification
0.30.0-draft, which renamed the Agent Package's host-facing file: the
package it emits carries the agent's draft Descriptor and its runtime
requirements, which the specification called the install file. No role,
interface, offering name, section number or wire string changes.

## v1 (2026-10-18)

Agent Roles is a guide. Its roles and interfaces are working descriptions of
recurring jobs and the exchanges underneath them, and they will change as we
learn. The file of descriptions is ROLES.md, which was SPEC.md, and its title
is "Agent Roles: working descriptions". Its opening says what the guide is
and that MUST, SHOULD and MAY describe what a holder does, and §2 says the
same. The text names no platform: the lifecycle interface's reference check
(§29.3) and the withdrawal of the ledger (§31) no longer name a sponsor, and
`interfaces/interface-lifecycle.json` names the reference implementation.
"hire" is now "contract", and two dashes are commas. No role, interface,
offering name, section number or wire string changes. Versions are now
numbered v1, v2 and on, as the guides are; this is the version after
0.14.0-draft.

## 0.14.0-draft (2026-10-05)

The first version tagged in the Common Agent Standards repository, as
`roles-v0.14.0-draft`. Earlier changes are recorded in the history of this folder.
