# Changelog

Versions of Agent Meshes tagged in this repository, newest first. A version is
tagged as `meshes-v` followed by the version, and the text in this folder at
that tag is the text of that version.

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
