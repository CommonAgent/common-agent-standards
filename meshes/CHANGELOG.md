# Changelog

Versions of Agent Meshes tagged in this repository, newest first. A version is
tagged as `meshes-v` followed by the version, and the text in this folder at
that tag is the text of that version.

## EXT-2 0.2.0-draft (2026-12-29)

A mesh package can say which systems it stands in for, by the id agents and processes name them by. An organization is not asked for a system its own meshes keep, an agent is told which mesh to use, and a system the organization named still stands. No rule of Agent Meshes changes.

## 0.7.1-draft (2026-12-29)

A new extension, EXT-2 Mesh packages, lets a mesh be written once, as a folder, and opened in any organization. It says what the folder holds, that a package's records change only through its actions, which choices only a person makes, how screens are described, and what an update must keep. The schema of a package's mesh.json and an example are new. No rule of this specification changes, and a host that conformed to 0.7.0-draft needs no change.

## 0.7.0-draft (2026-12-29)

A mesh can keep kinds of record as its own, and a change to one goes through the mesh that keeps it. A mesh can be inside one other mesh, and has its parent's members, offers, rules, allowances and records without copying them. A mesh can need what another mesh provides, for as long as both are open, where a connection always has an end. The new section 10 holds rules 48 to 61, so Format, Conformance and References become sections 11, 12 and 13; no rule changes its number. The mesh document gains `inside`, `provides` and `needs`. Section 1.1 no longer says that a mesh owns nothing. Rules 10 and 27 mention needs. A host that conformed to 0.6.1-draft and uses none of the three needs no change.

## 0.6.1-draft (2026-12-22)

The front page of commonagent.net/meshes/ gains a map of a made-up company. A reader chooses a mesh to see the agents it gathers, and clicks an agent to see the meshes it works in. No rule changes.

## 0.6.0-draft (2026-12-20)

A mesh can let in guests: people of another organization, each a member of that one mesh only. Owners and administrators invite a guest, the person accepts, and the guest can read and take part in the mesh's material and exchanges and start work with its agents. A guest is never an owner, never sees the mesh's connections, never brings their own agents, and gains nothing else of the organization's: no grant to the whole organization or to a unit reaches them. A personal mesh has no guests. The new section 9 holds rules 42 to 47, so Format, Conformance and References are now sections 10, 11 and 12. The mesh document gains `guests`. Between meshes kept by two hosts, a connection names an agent or a process by an id the sharing host gives it, so that no connection carries an agent's address. The gateway moves to 0.2.0-draft: the calling organization's charter is fetched from `/.well-known/agent-charter.json` on its domain, a call names the shared item by its id, and the request for A2A's extended Agent Card carries the signed envelope.

## 0.5.0-draft (2026-12-20)

A mesh can publish a card, and has a gateway. Owners list a mesh to the organization or to anyone, and the extension adds partner organizations. The host builds the card from the mesh: its name and purpose, what it can do for others in its owners' words, its rules, how to get in, and its gateway. A card names no agent and no address but the gateway. A public card is signed by the organization and listed at the organization's /.well-known/agent-meshes.json. A person can ask to join, or join an open mesh at once, and an owner or administrator decides each request. The gateway is a mesh's one way in from outside its host: it takes requests to join, and, from another host, connection proposals, acceptances and calls under an open connection, which it passes to the agent without revealing where the agent runs. Meshes on the same host need no gateway between them. Rule 6 now hides a mesh only from those who may not read its card or reach it through a connection. The new sections 7 and 8 hold rules 24 to 41, so Format, Conformance and References are now sections 9, 10 and 11. The card schema and two examples are new. A companion document, The gateway (0.1.0-draft), sets out what a host must do to run a gateway. The extension moves to 0.2.0-draft.

## 0.4.0-draft (2026-12-20)

Connections between meshes of two organizations move to a new extension, EXT-1 Connections between organizations. In this version both meshes of a connection belong to one organization, and a host may open a connection between two organizations only if it implements the extension. The extension makes signed acts under a mandate required, and adds the terms of a connection and the duties of each host. The notice when a new organization joins a receiving mesh moves from rule 21 to the extension. The terms logical mesh and infrastructure mesh are removed: a mesh is what this specification defines, and Agent Messaging is one network a mesh's agents may talk over. A new section 3.1 says how the host reaches an offered agent: over Agent Messaging, A2A, Agent Emailing or by running it, with every piece of work starting at the host. A mesh may also offer a plain A2A agent by the address of its Agent Card; the host records the card's digest and pauses the agent when the card changes. No existing section or rule number changes.

## 0.3.2-draft (2026-12-20)

The subtitle and the pages of commonagent.net/meshes/ are rewritten in plain, full sentences. No rule changes.

## 0.3.1-draft (2026-12-20)

No change to the text of the specification. This version republishes commonagent.net/meshes/ with plainer descriptions of the two examples, and a corrected link to section 7.

## 0.3.0-draft (2026-12-20)

Seven changes drawn from running meshes in practice. The whole organization can be a member. A mesh bound to a unit starts with the unit's people, and its owners may change them. A mesh with no owner named is run by the organization's administrators, and the host records every change to a mesh's members (membership_trail). An attestation rule says whether it accepts a stated certification or only an attested one. The host must be able to say which mesh a run belongs to, wherever it keeps that link. Allowances are an open set of lists, such as harnesses, models and thinking.

## 0.2.0-draft (2026-12-20)

Kinds of mesh are removed. A mesh may instead be personal, or bound to a unit, and each attribute carries the constraints it had as a kind; the stewardship and working kinds are gone, and the mesh document has a `personal` member in place of `kind`. Sections from 4 on are renumbered, and the open questions are no longer part of the text.

## 0.1.0-draft (2026-12-20)

The first draft. It defines the mesh, four kinds of mesh, three rules for offered agents, twenty-three constraints on hosts, the connection between two meshes, a JSON format for each, and conformance. Four questions are left open. A logical mesh is distinguished from the infrastructure mesh of Agent Messaging.
