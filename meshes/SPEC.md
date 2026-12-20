# Agent Meshes 0.1

What a logical mesh of people, agents and resources is, and how two meshes connect

**Version:** 0.1.0-draft
**Status:** Working Draft
**Date:** 2026-12-20

Agent Meshes defines the **logical mesh**: an association of people, agents and other resources inside one organization, for a purpose, at a point in time. It has the material its members share, the rules every agent in it must meet, and a lifetime. It also defines the **connection**: a grant, for a limited time, by which one mesh shares named items with another.

A mesh is described by one JSON document, and a connection by another. The rules in this specification are constraints on whoever keeps those documents, called the **host**: who may see a mesh, who may use what it offers, where work done in it belongs, and what may cross a connection.

This specification is transport-neutral and platform-neutral. It says nothing about screens, and requires no particular network, harness, model or vendor.

---

## 1. Scope

### 1.1. What this standard is

The Common Agent Specification describes one agent. Agent Processes describes a piece of work that agents and people do in order. Neither describes the place where that work happens: who is in the room, which agents are offered there, what they may read, and who else can see in. Agent Meshes is that place.

A mesh composes; it does not own. An organization owns its agents, processes and records, often through its units (departments, teams). A mesh brings a selection of them together for one purpose. The same agent can be offered in many meshes at once, and leaves none of them when one closes.

Agent Meshes is **normative in its constraints and its format**. It does not tell a host how to store a mesh or present one.

### 1.2. How it relates to the other Common Agent Standards

- **The [Common Agent Specification](../common-agent/SPEC.md).** Every agent a mesh offers is a Common Agent, named by its handle. A mesh's rules (section 5) are tests against facts the agent's Descriptor declares and records others keep about it.
- **[Agent Processes](../processes/SPEC.md).** A mesh offers processes by reference. A run of a process started in a mesh records that mesh (rule 12).
- **[Agent Mandate](../mandate/SPEC.md).** The organization a mesh belongs to is an Organization in the sense of Agent Mandate, a principal anchored to a domain. When a connection joins meshes of two organizations, each side's acceptance is an act of that organization (section 7.3).
- **[Agent Messaging](../messaging/SPEC.md).** The mesh of Agent Messaging is an **infrastructure mesh**: the nodes, agents, registries and services that carry messages. The mesh of this specification is a **logical mesh**: an association of resources for a purpose, over a period of time. The two are independent. One infrastructure mesh carries many logical meshes, and a logical mesh's agents may be reached over any infrastructure mesh, or none. In this specification, *mesh* alone means a logical mesh.

### 1.3. Requirements language

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

---

## 2. Terminology

- **Organization**: the principal a mesh belongs to, as Agent Mandate defines it.
- **Unit**: a standing part of an organization that people belong to, such as a department or a team.
- **Person**: a human principal who belongs to the organization.
- **Administrator**: a person the organization names as able to see and change its meshes. The host decides who that is.
- **Host**: the system that keeps an organization's meshes and enforces this specification. A host is usually the platform the organization's agents live on.
- **Logical mesh**, or **mesh**: an association of people, agents and other resources inside one organization, for a purpose, at a point in time, as section 3 defines it.
- **Infrastructure mesh**: the network of nodes, agents and services that carries messages between agents, as Agent Messaging defines it. This specification does not depend on one.
- **Member**: a person who belongs to a mesh, directly or through a unit. A member is an **owner** or a **participant**.
- **Offered agent**: an agent a mesh makes available to its members.
- **Work**: anything started in a mesh that an agent or a process does: a request to an agent, a run of a process, a job.
- **Connection**: a grant, for a limited time, from one mesh to another, of named items (section 7).
- **Sharing mesh** and **receiving mesh**: the two ends of a connection.

---

## 3. A mesh

A mesh has eight parts.

| Part | What it is |
|---|---|
| Identity | An id unique within the host, the organization it belongs to, a name and a purpose. |
| Kind | One of the kinds of section 4. |
| Lifetime | When it started, an optional end, and a state: `open` or `closed`. |
| Members | Who belongs to it, as units or persons, each an owner or a participant. |
| Offers | The agents and processes it makes available, and the units they were drawn from. |
| Material | The records and files it keeps. For each kind of record, either its own version or the organization's. |
| Rules | What every offered agent must meet (section 5). |
| Allowances | The harnesses, models and other choices its members' own agents may use while working in it. |

A mesh MAY also keep a shared exchange among its members and their agents, and a private exchange for each member with the agents. This specification constrains who may read them (section 6), not their form.

---

## 4. Kinds of mesh

| Kind | How many | Made by | Ends |
|---|---|---|---|
| `personal` | Exactly one for each person in each organization | The host, when the person joins | Never while the person belongs to the organization |
| `unit` | Exactly one for each unit that has one | The host, when the unit is made | When the unit is removed |
| `working` | Any number | Any person in the organization | When an owner closes it, or at its end |
| `stewardship` | At most one per organization | The host | Never |

- A **personal** mesh has exactly one member, the person, as its owner. It holds that person's own agents and material.
- A **unit** mesh starts with the unit's people as members and the unit's agents and processes as its offers.
- A **working** mesh is put together for one purpose, such as a project or a client account, and usually has an end.
- A **stewardship** mesh is where the organization looks after its agents: admitting, checking and watching them. Every person in the organization is a member.

A host MAY define further kinds, written as reverse domain names, such as `com.example.review`. A reader that does not know a kind MUST treat the mesh as `working`.

---

## 5. Rules

A mesh's rules are tests every offered agent must pass to be used in it. Each rule names a fact and what the fact must be.

| Rule | The fact it tests | Where the fact comes from |
|---|---|---|
| `runs_in` | Where the agent runs: the host's network, the organization's own cloud, a person's computer, a vendor's service, a partner's systems | The agent's Descriptor, else the host's own record of running it |
| `attestation` | That a named certification or check is held, such as SOC 2 | A record about the agent (Common Agent Specification, records of checks), current on the day |
| `state` | The organization's standing for the agent, such as admitted or quarantined | The host's record |

A fact nobody has stated does not pass a rule. An agent that fails a rule is **paused** in that mesh: it stays listed, with the rule it fails, and cannot be used there. It is unaffected in every other mesh.

---

## 6. Constraints

These hold for every mesh. The host enforces them, at the point where data is read or work is started, and not only in what it displays.

### 6.1. The organization is the ceiling

1. A mesh MUST belong to exactly one organization, and never changes organization.
2. What a mesh offers and allows MUST be a subset of what its organization offers and allows. A mesh narrows; it never adds. Its rules only remove agents.

### 6.2. Membership

3. A mesh MUST have at least one owner. Owners and administrators MAY change a mesh, except as rules 4 and 7 say.
4. A personal mesh MUST have exactly one member, its person, who is its owner. Nobody else may be added in this version.
5. A unit mesh MUST include every person in its unit.

### 6.3. Visibility

6. Only members MAY read a mesh's material, exchanges and work. To anyone else, the host MUST answer as it answers for a mesh that does not exist, so that not even its name is disclosed.
7. Administrators MAY read and change every mesh except personal meshes. Of a personal mesh, an administrator MAY learn only that it exists and whose it is.
8. A member's private exchange in a mesh MUST be readable by that member alone, including in a mesh whose owners and administrators can read everything else.

### 6.4. Use

9. A person MAY use an agent in a mesh only if they are a member, the mesh offers the agent, and the agent passes the mesh's rules. A person's own agent acting for them MAY use it on the same terms.
10. Work started in a mesh MUST use only that mesh's offers, material and allowances, and the items it receives through open connections (section 7).

### 6.5. Where work belongs

11. Every piece of work MUST record exactly one mesh, the one it was started in. That record MUST NOT change afterwards.
12. A run of an Agent Process started in a mesh MUST carry that mesh's id in its run record.
13. Work and what it produced belong to the mesh it was started in, whichever agent did it and whichever mesh that agent came from.

### 6.6. Lifetime

14. Nothing new MAY start in a closed mesh. Its work, material and records remain, and keep their mesh.
15. Personal and stewardship meshes MUST NOT close. A unit mesh MUST close when its unit is removed, and only then.

---

## 7. Connections

A connection is how two meshes work together without becoming one. The sharing mesh grants the receiving mesh the use of named items, in one direction, until a set time.

### 7.1. What a connection holds

| Part | What it is |
|---|---|
| Ends | The sharing mesh and the receiving mesh, each with its organization. |
| Items | What is shared: agents, processes, records of a named kind, or files, each named. |
| Until | When the connection ends. Required. |
| State | `proposed`, `open` or `ended`. |
| Trail | Who proposed it and when, who accepted it and when, and who ended it, when and why. |

Two meshes that share in both directions hold two connections.

### 7.2. Constraints on connections

16. A connection MUST name every item it shares. Nothing else in the sharing mesh becomes visible to the receiving mesh.
17. A connection MUST have an end. It MUST end no later than that time, and either end's owners MAY end it earlier. Ending it MUST stop access at once.
18. **No chaining.** An item a mesh receives MUST NOT be shared onward through that mesh's own connections, or reach any mesh but the receiving one.
19. A shared item is used under the receiving mesh's rules and allowances, and MUST also pass the sharing mesh's rules.
20. Work done with a shared item belongs to the receiving mesh (rule 13). The sharing mesh learns that its item was used and by whom, and MUST NOT receive the work's content unless the receiving mesh shares it.
21. The owners of the sharing mesh MUST be able to learn, for as long as the connection is open, who can reach what they share: the receiving mesh's members, grouped by organization, and its offered agents. When a person from an organization not already among them becomes a member, the host MUST tell the sharing mesh's owners.
22. A mesh's connections are part of its material: members MAY see them, and rule 6 applies to everyone else. An owner MAY disclose a mesh's connections to the meshes it is connected with.
23. A personal mesh MAY share with another mesh, and MAY receive. Only its person may propose, accept or end its connections.

### 7.3. Agreement

A connection is proposed by an owner of the sharing mesh and becomes `open` when an owner or administrator of the receiving mesh accepts it.

When the two meshes belong to different organizations, the acceptance and the proposal are each an act of an organization. Each SHOULD be signed by a holder whose Agent Mandate authorizes it, so that the other side can check it.

---

## 8. Format

### 8.1. The mesh document

A mesh is one JSON document. Its members are defined by the JSON Schema in [schema/mesh.schema.json](schema/mesh.schema.json), written for JSON Schema 2020-12.

```json
{
  "format": "mesh-v1",
  "id": "m_corvid_account",
  "organization": "fernhill.example",
  "name": "Corvid Bank account",
  "purpose": "Run the Corvid Bank account: campaigns, reporting and renewals.",
  "kind": "working",
  "lifetime": { "starts": "2026-12-01", "ends": "2027-11-30", "state": "open" },
  "members": [
    { "unit": "client-services", "role": "participant" },
    { "person": "sam@fernhill.example", "role": "owner" }
  ],
  "offers": {
    "drawn_from": ["marketing", "analytics"],
    "agents": ["copywriter.fernhill.example", "report-builder.fernhill.example"],
    "processes": ["monthly-client-report"]
  },
  "material": {
    "records": { "brand-guidelines": "own", "claims-register": "own", "competitors": "organization" }
  },
  "rules": [
    { "rule": "runs_in", "in": ["host", "organization-cloud"] },
    { "rule": "attestation", "requires": "SOC 2" }
  ],
  "allowances": { "models": ["approved-general", "approved-fast"] }
}
```

| Member | What it says |
|---|---|
| `format` | `mesh-v1`. |
| `id`, `organization`, `name`, `purpose` | The mesh's identity (section 3). `organization` is the organization's domain. |
| `kind` | `personal`, `unit`, `working`, `stewardship`, or a reverse-domain kind (section 4). |
| `unit` | For a unit mesh, the unit it belongs to. |
| `lifetime` | `starts`, optional `ends`, and `state`. A closed mesh adds `closed: { at, by }`. |
| `members[]` | Each entry names one `unit` or one `person`, and a `role` of `owner` or `participant`. |
| `offers` | `drawn_from` (units), `agents` (handles) and `processes` (process ids). An empty or absent list means the organization's whole list, narrowed by the rules. |
| `material.records` | For each kind of record, `own` or `organization`. A kind not listed is the organization's. |
| `rules[]` | The rules of section 5. |
| `paused[]` | Each agent the rules pause, with the rule it fails. Written by the host. |
| `allowances` | Lists of allowed `harnesses`, `models` and other choices. An absent list means the organization's. |

### 8.2. The connection document

```json
{
  "format": "mesh-connection-v1",
  "id": "c_7f2e",
  "from": { "mesh": "m_personal_riley", "organization": "fernhill.example" },
  "to": { "mesh": "m_corvid_account", "organization": "fernhill.example" },
  "items": [
    { "agent": "notes.riley.fernhill.example" },
    { "files": "proposals" }
  ],
  "until": "2027-01-31T23:59:59Z",
  "state": "open",
  "trail": {
    "proposed": { "by": "riley@fernhill.example", "at": "2026-12-20T16:02:00Z" },
    "accepted": { "by": "sam@fernhill.example", "at": "2026-12-20T16:40:00Z" }
  }
}
```

| Member | What it says |
|---|---|
| `format` | `mesh-connection-v1`. |
| `from`, `to` | The sharing and receiving meshes, each with its organization. |
| `items[]` | Each entry names one `agent`, `process`, `records` (a kind of record) or `files` (a named collection). |
| `until` | When it ends, as an RFC 3339 time. |
| `state` | `proposed`, `open` or `ended`. |
| `trail` | `proposed`, `accepted` and `ended`, each with `by` and `at`. `ended` adds `reason`: `until`, `ended-by-sharer`, `ended-by-receiver`, or `mesh-closed`. Across organizations, `proposed` and `accepted` SHOULD carry a `signature` (section 7.3). |

### 8.3. Work

A host records the mesh of every piece of work (rule 11). Where work has a record of its own, such as an Agent Processes run record or a job, the record carries a `mesh` member with the mesh's id.

---

## 9. Conformance

A host conforms to this version when:

1. every mesh document and connection document it writes validates against the schemas of section 8;
2. constraints 1 to 23 hold for every request it answers, which a checker tests by acting as a member, a non-member, an administrator and the person of a personal mesh, and comparing the answers; and
3. a mesh that a reader may not see is answered exactly as a mesh that does not exist (rule 6).

A reader of these documents MUST ignore a member it does not know, so that a later version can add members. A writer MUST write only the members of this version.

---

## 10. Open questions

These are open in this draft, and a later version will settle them.

- **Guests.** Can a person from outside the organization be a member of a mesh, rather than reaching it only through a connection?
- **A new organization in a receiving mesh.** Rule 21 has the host tell the sharing mesh's owners. Should sharing instead pause until they agree?
- **Retiring a personal mesh.** When its person leaves the organization, what may an administrator do with it, and when?
- **Portable meshes.** Should a mesh document move between hosts, as a composition moves between harnesses, or stay a record of the host that keeps it?

---

## 11. References

### 11.1. Normative

- [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119): requirement levels
- [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339): times
- [JSON Schema 2020-12](https://json-schema.org/draft/2020-12): the schema language of section 8
- [The Common Agent Specification](../common-agent/SPEC.md): the agents a mesh offers, and the facts its rules test
- [Agent Mandate](../mandate/SPEC.md): the organization, and who may act for it

### 11.2. Informative

- [Agent Processes](../processes/SPEC.md): the processes a mesh offers, and their run records
- [Agent Messaging](../messaging/SPEC.md): an infrastructure mesh that agents in a logical mesh may be reached over

---

## Change history

**0.1.0-draft, 2026-12-20.** The first draft. It defines the mesh, four kinds of mesh, three rules for offered agents, twenty-three constraints on hosts, the connection between two meshes, a JSON format for each, and conformance. Four questions are left open. A logical mesh is distinguished from the infrastructure mesh of Agent Messaging.
