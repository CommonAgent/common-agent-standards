# Agent Meshes 0.7

This standard defines a mesh, and how one mesh shares work with another.

**Version:** 0.7.1-draft
**Status:** Working Draft
**Date:** 2026-12-29

Agent Meshes defines the **mesh**: an association of people, agents and other resources inside one organization, for a purpose, at a point in time. It has the material its members share, the rules every agent in it must meet, and a lifetime. A mesh can keep records of its own, sit inside another mesh, and rely on others for what they keep. This standard also defines the **connection**: a grant, for a limited time, by which one mesh shares named items with another mesh of the same organization. The extension [Connections between organizations](extensions/EXT-1-connections-between-organizations.md) lets the two meshes belong to different organizations. The extension [Mesh packages](extensions/EXT-2-mesh-packages.md) lets a mesh be written once, as a folder, and opened in any organization.

A mesh is described by one JSON document, and a connection by another. A mesh may also publish a **card**, which tells people outside it what the mesh is for and how to get in, and may let in **guests** from other organizations. The rules in this specification are constraints on whoever keeps those documents, called the **host**: who may see a mesh, who may use what it offers, where work done in it belongs, and what may cross a connection.

This specification is transport-neutral and platform-neutral. It says nothing about screens, and requires no particular network, harness, model or vendor.

---

## 1. Scope

### 1.1. What this standard is

The Common Agent Specification describes one agent. Agent Processes describes a piece of work that agents and people do in order. Neither describes the place where that work happens: who is in the room, which agents are offered there, what they may read, and who else can see in. Agent Meshes is that place.

A mesh brings together agents and processes that belong to its organization, for one purpose. It does not own them: the same agent can be offered in many meshes at once, and leaves none of them when one closes. Records are different. A mesh can use the organization's, and it can keep kinds of record that are its own, which other meshes then read and change through it (section 10.1).

Agent Meshes is **normative in its constraints and its format**. It does not tell a host how to store a mesh or present one.

### 1.2. How it relates to the other Common Agent Standards

- **The [Common Agent Specification](../common-agent/SPEC.md).** An agent a mesh offers is a Common Agent named by its handle, or an A2A agent named by the address of its Agent Card (section 3.1). A mesh's rules (section 4) are tests against facts the agent's Descriptor declares and records others keep about it.
- **[Agent Processes](../processes/SPEC.md).** A mesh offers processes by reference. A run of a process started in a mesh records that mesh (rule 12).
- **[Agent Mandate](../mandate/SPEC.md).** The organization a mesh belongs to is an Organization in the sense of Agent Mandate, a principal anchored to a domain. When a connection joins meshes of two organizations, each side's acts are acts of that organization, signed under a mandate (the extension Connections between organizations).
- **[Agent Messaging](../messaging/SPEC.md).** A mesh needs no particular network. Where its agents talk over Agent Messaging, the network decides which agents can reach each other, and the mesh's rules decide what one piece of work may use. Agent Messaging carries the messages and has no notion of a mesh. One network carries the work of many meshes.

### 1.3. Requirements language

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

---

## 2. Terminology

- **Organization**: the principal a mesh belongs to, as Agent Mandate defines it.
- **Unit**: a standing part of an organization that people belong to, such as a department or a team.
- **Person**: a human principal who belongs to the organization.
- **Administrator**: a person the organization names as able to see and change its meshes. The host decides who that is.
- **Host**: the system that keeps an organization's meshes and enforces this specification. A host is usually the platform the organization's agents live on.
- **Mesh**: an association of people, agents and other resources inside one organization, for a purpose, at a point in time, as section 3 defines it.
- **Member**: a person who belongs to a mesh, by name, through a unit, or because the whole organization belongs to it. A member is an **owner** or a **participant**.
- **Offered agent**: an agent a mesh makes available to its members.
- **Work**: anything started in a mesh that an agent or a process does: a request to an agent, a run of a process, a job.
- **Connection**: a grant, for a limited time, from one mesh to another, of named items (section 6).
- **Sharing mesh** and **receiving mesh**: the two ends of a connection.
- **Parent**: the mesh another mesh is inside (section 10.2).
- **Keeper**: the mesh that keeps a kind of record as its own (section 10.1).
- **Need**: a lasting reliance of one mesh on what another mesh of the same organization provides (section 10.3).
- **Card**: what a listed mesh shows people outside it (section 7).
- **Guest**: a person of another organization who is a member of one mesh only (section 9).

---

## 3. A mesh

A mesh has seven parts.

| Part | What it is |
|---|---|
| Identity | An id unique within the host, the organization it belongs to, a name and a purpose. |
| Lifetime | When it started, an optional end, and a state: `open` or `closed`. |
| Members | Who belongs to it: the whole organization, units or persons, each an owner or a participant. And a record of every change to its members. |
| Offers | The agents and processes it makes available, and the units they were drawn from. |
| Material | The records and files it keeps. For each kind of record, its own, the organization's, or another mesh's that it needs (section 10). |
| Rules | What every offered agent must meet (section 4). |
| Allowances | The choices its members' own agents may use while working in it, such as harnesses, models and how much they think first. Each is a list, and a list the mesh leaves out is the organization's. |

A mesh MAY also keep a shared exchange among its members and their agents, and a private exchange for each member with the agents. This specification constrains who may read them (section 5), not their form.

A mesh may also be inside another mesh, and may need or provide things (section 10).

Two attributes change a mesh's constraints, and every mesh may have either or neither:

- **Personal.** A personal mesh belongs to one person: it holds that person's own agents and material, and nobody else is a member. A host MAY keep one for each person in each organization, and then keeps at most one.
- **Bound to a unit.** A mesh bound to a unit starts with the unit's people as its members, and lasts as long as the unit does. Its owners may change its members afterwards.

### 3.1. How an offered agent is reached

A mesh names each agent it offers by its handle, or by the address of its A2A Agent Card. The host reaches the agent in any way the agent declares: over [Agent Messaging](../messaging/SPEC.md), over A2A on HTTPS, over [Agent Emailing](../emailing/SPEC.md), or by running the agent itself. The constraints of this specification hold the same way for each of them.

All work in a mesh starts at the host. A request from a member, from a member's own agent, or from a run of a process goes to the host first. The host checks rules 9 and 10, records the mesh (rule 11), and then calls the agent. Work from outside the host comes in only through the mesh's gateway (section 8). Work that reaches the agent by another route is not work of the mesh, and the host MUST NOT record it as such.

Some ways of reaching an agent answer later, as email does. The work then stays open in its mesh until the answer arrives, and the host matches the answer to the work by its task.

The host MAY tell an agent that a call is work of a mesh, by a reference that means nothing outside the host. The host MUST NOT send an agent the mesh's name, purpose or members, because rule 6 keeps them from anyone outside the mesh.

**An agent named by its Agent Card.** Many A2A agents publish an Agent Card and nothing more: no signing key, no handle and no Descriptor. A mesh MAY offer such an agent by the `https` address of its card, under these conditions:

- The host knows it reached the domain that serves the card, but no answer from the agent is signed. The mesh's record of the work shows what the host sent and what came back, and proves nothing to a third party. Where the card itself is signed, the host MUST check its signature.
- When the agent is offered, the host MUST record the digest of its card. When the card changes, the host MUST pause the agent in the mesh until an owner accepts the change.
- The card states few of the facts rules test, and a fact nobody states does not pass a rule (section 4). The host MAY record where it calls the agent as the agent's `runs_in`. A statement that the agent holds a certification passes an `attestation` rule only once the organization records it.

When such an agent gains a handle and a Descriptor, an owner replaces its card's address with its handle. Nothing else about the mesh changes.

---

## 4. Rules

A mesh's rules are tests every offered agent must pass to be used in it. Each rule names a fact and what the fact must be.

| Rule | The fact it tests | Where the fact comes from |
|---|---|---|
| `runs_in` | Where the agent runs: the host's network, the organization's own cloud, a person's computer, a vendor's service, a partner's systems | The agent's Descriptor, else the host's own record of running or calling it |
| `attestation` | That a named certification is held, such as SOC 2 | A statement by the agent's owner or vendor, in its Descriptor or in a record the organization keeps, or a record of a check by another party (Common Agent Specification, records of checks), current on the day |
| `state` | The organization's standing for the agent, such as admitted or quarantined | The host's record |

An `attestation` rule says which evidence it accepts. With `stated`, a statement by the agent's owner or vendor passes. With `attested`, only a current record of a check by another party passes, and the agent's own statement does not.

A fact nobody has stated does not pass a rule. An agent that fails a rule is **paused** in that mesh: it stays listed, with the rule it fails, and cannot be used there. It is unaffected in every other mesh.

---

## 5. Constraints

These hold for every mesh. The host enforces them, at the point where data is read or work is started, and not only in what it displays.

### 5.1. The organization is the ceiling

1. A mesh MUST belong to exactly one organization, and MUST NOT move to another.
2. What a mesh offers and allows MUST be a subset of what its organization offers and allows. A mesh narrows; it never adds. Its rules only remove agents.

### 5.2. Membership

3. Owners and administrators MAY change a mesh, except as rules 4 and 7 say. A mesh with no owner named is run by the organization's administrators. The host MUST record every change to a mesh's members: who was added or removed, by whom and when.
4. A personal mesh MUST have exactly one member, its person, who is its owner. Nobody else may be added in this version.
5. A mesh bound to a unit MUST start with every person in the unit as a member.

### 5.3. Visibility

6. Only members MAY read a mesh's material, exchanges and work. To anyone who may not read the mesh's card (section 7), the host MUST answer as it answers for a mesh that does not exist, so that not even its name is disclosed.
7. Administrators MAY read and change every mesh except personal meshes. Of a personal mesh, an administrator MAY learn only that it exists and whose it is.
8. A member's private exchange in a mesh MUST be readable by that member alone, including in a mesh whose owners and administrators can read everything else.

### 5.4. Use

9. A person MAY use an agent in a mesh only if they are a member, the mesh offers the agent, and the agent passes the mesh's rules. A person's own agent acting for them MAY use it on the same terms.
10. Work started in a mesh MUST use only that mesh's offers, material and allowances, what it needs from other meshes (section 10.3), and the items it receives through open connections (section 6).

### 5.5. Where work belongs

11. Every piece of work MUST record exactly one mesh, the one it was started in. That record MUST NOT change afterwards.
12. For every run of an Agent Process, the host MUST be able to say which mesh it was started in.
13. Work and what it produced belong to the mesh it was started in, whichever agent did it and whichever mesh that agent came from.

### 5.6. Lifetime

14. Nothing new MAY start in a closed mesh. Its work, material and records remain, and keep their mesh.
15. A personal mesh MUST NOT close while its person belongs to the organization. A mesh bound to a unit MUST close when the unit is removed.

---

## 6. Connections

A connection is how two meshes work together without becoming one. The sharing mesh grants the receiving mesh the use of named items, in one direction, until a set time. A mesh that relies on another for as long as both exist declares a need instead (section 10.3).

In this specification, both meshes of a connection belong to the same organization. A host MUST NOT open a connection between meshes of two organizations unless it implements the extension [Connections between organizations](extensions/EXT-1-connections-between-organizations.md), which adds the rules such a connection needs.

### 6.1. What a connection holds

| Part | What it is |
|---|---|
| Ends | The sharing mesh and the receiving mesh, each with its organization. |
| Items | What is shared: agents, processes, records of a named kind, or files, each named. |
| Until | When the connection ends. Required. |
| State | `proposed`, `open` or `ended`. |
| Trail | Who proposed it and when, who accepted it and when, and who ended it, when and why. |

Two meshes that share in both directions hold two connections.

### 6.2. Constraints on connections

16. A connection MUST name every item it shares. Nothing else in the sharing mesh becomes visible to the receiving mesh.
17. A connection MUST have an end. It MUST end no later than that time, and either end's owners MAY end it earlier. Ending it MUST stop access at once.
18. **No chaining.** An item a mesh receives MUST NOT be shared onward through that mesh's own connections, or reach any mesh but the receiving one.
19. A shared item is used under the receiving mesh's rules and allowances, and MUST also pass the sharing mesh's rules.
20. Work done with a shared item belongs to the receiving mesh (rule 13). The sharing mesh learns that its item was used and by whom, and MUST NOT receive the work's content unless the receiving mesh shares it.
21. The owners of the sharing mesh MUST be able to learn, for as long as the connection is open, who can reach what they share: the receiving mesh's members and its offered agents.
22. A mesh's connections are part of its material: members MAY see them, and rule 6 applies to everyone else. An owner MAY disclose a mesh's connections to the meshes it is connected with.
23. A personal mesh MAY share with another mesh, and MAY receive. Only its person may propose, accept or end its connections.

### 6.3. Agreement

A connection is proposed by an owner of the sharing mesh and becomes `open` when an owner or administrator of the receiving mesh accepts it.

---

## 7. Listing, cards and joining

A mesh is hidden unless its owners list it. A listed mesh has a **card**: a description the host builds from the mesh, which people outside the mesh can read. The card says what the mesh is for, what it can do for others, the rules its agents must meet, and how to get in. It locates nothing inside the mesh: its one address for getting in is the mesh's gateway (section 8).

### 7.1. Listing

| Listing | Who can read the card |
|---|---|
| `hidden` | Nobody outside the mesh. A hidden mesh has no card. This is the default. |
| `organization` | Everyone in the mesh's organization. |
| `public` | Anyone. |

The extension [Connections between organizations](extensions/EXT-1-connections-between-organizations.md) adds a fourth listing, `partners`, for organizations the owners name.

24. Owners and administrators MAY set a mesh's listing. A personal mesh MUST be `hidden`.
25. A listing reveals the card and nothing else. Rule 6 still holds for the mesh's material, exchanges and work.
26. When a mesh closes, the host MUST withdraw its card.

### 7.2. The card

The host builds the card from the mesh document. Nobody edits a card, and a card that disagrees with its mesh is a defect. The card says:

- the mesh's name and purpose, and the organization it belongs to;
- whether it is open, and when it ends;
- what the mesh can do for others, in its owners' words: each offering a name and a sentence, such as "Monthly client report: builds the month's report from a client's ledger";
- its rules (section 4);
- how a person gets in, and whom to contact (section 7.4);
- its gateway (section 8).

27. A card MUST NOT name a mesh's members, and MUST NOT carry its material, its work, its connections or its needs.
28. A card MUST NOT name the address, handle or Agent Card of any agent the mesh offers. The gateway is the only address on it.
29. A `public` card MUST be signed by the organization, by a holder of a mandate in force for it (Agent Mandate), under the tag `agent-meshes-card-v1`. An `organization` card SHOULD be signed in the same way.

### 7.3. Where a card is found

The host serves each card at an `https` address of its choosing.

30. The host MUST serve an `organization` card only to people it knows belong to the organization.
31. An organization with public cards SHOULD list them in one index at `https://<the organization's domain>/.well-known/agent-meshes.json`. The index lists only `public` cards. An organization that does not serve that file itself MAY redirect its address to one the host serves.

Because Agent Mandate anchors an organization to its domain, a card listed in that domain's index was published by that organization.

### 7.4. Joining

Owners choose how a person gets in.

| Way in | What happens |
|---|---|
| `invite` | Owners and administrators add people (rule 3). The card names whom to contact. |
| `ask` | A person who can read the card asks to join, at the gateway, with an optional note. An owner or administrator approves or declines. |
| `open` | A person who can read the card joins at once as a participant, at the gateway. |

32. Only a person of the mesh's organization MAY become a member by asking or by joining. A person of another organization comes in only as a guest (section 9). Another organization works with a mesh through a connection (section 6).
33. A person MAY have one pending request to join a mesh, and MAY withdraw it. The host MUST tell the mesh's owners when a request arrives, and tell the person when it is decided. A decline needs no reason.
34. A request approved, or a person joining an open mesh, is a change to the mesh's members, and the host records it as rule 3 says.

---

## 8. The gateway

A mesh's **gateway** is its one way in from outside the host that keeps it. Within one host, meshes need no gateway between them: the host enforces their connections itself (section 6).

35. A mesh MUST have a gateway when anyone outside its host must reach it: when it has a card, or a connection with a mesh kept by another host. A mesh MUST NOT have more than one gateway.
36. The gateway is an address at the host. It MAY be reached in more than one way, such as A2A over HTTPS, [Agent Messaging](../messaging/SPEC.md) or [Agent Emailing](../emailing/SPEC.md); each is a way into the same gateway. Over A2A, the gateway has an Agent Card of its own. How the host runs its gateways is the host's choice.
37. A gateway takes things in. It takes requests to join (section 7.4), and, from another host, the proposal and acceptance of a connection and calls under an open connection (section 6). It starts nothing itself.
38. A call under a connection goes from the receiving mesh's host to the sharing mesh's gateway. The sharing host checks who is calling, the connection and its own rules (rules 17 to 19), calls the agent wherever it runs, and returns the answer. The caller never learns where the agent is.
39. For each item a connection shares, the gateway answers the facts the receiving mesh's rules test (section 4), without the item's address.
40. Over A2A, the gateway's Agent Card shows each shared item as a skill only to a caller from a mesh with an open connection to it. To anyone else it shows no skills, and a stranger cannot start work through it.
41. To anyone who may neither read the mesh's card nor reach it through a connection, the gateway MUST answer as an address that does not exist (rule 6).

[The gateway](GATEWAY.md), a companion document, sets out what a host must do to run one: its addresses, who may call it, signed requests, how it passes a call on, and what it never reveals. The extension Connections between organizations adds requests for a connection from another organization.

## 9. Guests

A guest is a person of another organization whom a mesh's owners let into that one mesh, such as a client's contact in the mesh that does the client's work, or a contractor on a project. The mesh still belongs to one organization (rule 1), and the guest becomes a member of this mesh and of nothing else of that organization's.

42. Owners and administrators MAY invite a person of another organization into a mesh as a guest, and MAY remove one. A personal mesh MUST NOT have guests. Adding and removing a guest are changes to the mesh's members, and the host records them as rule 3 says.
43. A guest becomes a member only by accepting the invitation. The host MUST tell the person, naming the mesh, the organization it belongs to and who invited them. Until the person accepts, the invitation reveals nothing else of the mesh.
44. A guest is a participant, never an owner. Being a guest in one mesh MUST NOT let the person see or use anything else of the organization's: its other meshes, its units, its people outside this mesh, or what it offers outside this mesh. A grant to the whole organization or to a unit MUST NOT reach a guest, and the organization's administrators' rights (rule 7) do not pass to one.
45. A guest MAY read the mesh's material and exchanges, take part in them, and start work with the agents the mesh offers, under its rules and allowances (rule 9). A guest MUST NOT use their own agents in the mesh, MUST NOT change the mesh, and MUST NOT see its connections.
46. Work a guest starts belongs to the mesh (rule 11), like any other member's. When a guest is removed, or the mesh closes, the guest loses access at once, and the work they did stays in the mesh.
47. In this version a guest has an account at the mesh's host. An organization whose people are kept by another host works with a mesh through a connection.

---

## 10. How meshes build on each other

A mesh can keep records that other meshes rely on, can be inside another mesh, and can need what another mesh keeps. These hold between meshes of one organization. Meshes of two organizations work together only through connections.

### 10.1. What a mesh keeps

Some kinds of record belong to the work of one mesh. A mesh that handles new inquiries keeps the inquiries, and a mesh that looks after customers keeps the list of customers. That mesh is the **keeper** of the kind.

48. Where a mesh keeps a kind of record as its own, a change to one of those records MUST go through that mesh, whichever mesh, person or agent asks for it. The host MUST apply the keeper's rules to the change, and MUST record who asked and the mesh they asked from.
49. An organization MAY let two meshes each keep a kind of the same name, such as each client's own brand guidelines. The two are then separate records, and a mesh that needs the kind names the keeper it means (section 10.3).

### 10.2. A mesh inside another

A department's mesh often has a mesh for each of its teams. Each team has its own work and conversation, and works with the department's agents, under the department's rules, beside the department's people.

50. A mesh MAY be inside one other mesh of its organization, its **parent**. A mesh that has a parent MUST NOT be a parent itself. A personal mesh MUST NOT have a parent or be one.
51. A mesh inside another has its parent's members, offers, rules, allowances and records. The host MUST read them from the parent each time and MUST NOT copy them, so that a change to the parent holds at once in every mesh inside it.
52. A mesh inside another MAY add members, rules and kinds of record of its own, and MAY narrow what it offers and allows. It MUST NOT remove a rule or a member it has from its parent, or offer what its parent does not. A member it adds is not a member of its parent.
53. Work started in a mesh inside another belongs to that mesh (rule 11). The parent's members can read it, because they are members of both (rule 51).
54. A mesh MUST NOT close while a mesh inside it is open. When the unit a parent is bound to is removed, the parent and every mesh inside it close together.

### 10.3. Needs

A connection shares something for a time. Some meshes rely on each other for good: a mesh that handles inquiries cannot work without the list of customers another mesh keeps. A **need** says so.

A mesh states what other meshes may rely on, in `provides`. For a kind of record it says whether they may `read` it, or `change` it as well. A mesh that relies on something states it in `needs`, naming the mesh and the items.

55. A need MUST name the mesh it relies on and every item, and MUST NOT name an item that mesh does not provide. Nothing else in that mesh becomes visible. By providing an item, a mesh's owners agree to every need for it, and no need waits for their acceptance.
56. A need has no end date. It lasts until the mesh that has it drops it or closes. Its owners and the organization's administrators MAY add and drop needs, and the host MUST record who did so and when.
57. Rules 18 to 20 hold for what a mesh needs, as they do for what it receives through a connection: nothing is passed on, both meshes' rules apply, and the work belongs to the mesh that has the need. A change to a needed record follows rule 48.
58. The owners of a mesh MUST be able to learn which meshes need what it provides.
59. A mesh MUST NOT close, or stop providing an item, while an open mesh needs it. The host MUST name the meshes that do. When a unit is removed and its mesh closes with it (rule 15), the host MUST tell the owners of every mesh that needed something from it.
60. When a mesh needs one that is not open yet, the host MAY open that one with only what is needed. Until it has an owner, the organization's administrators run it (rule 3).
61. A personal mesh MUST NOT provide anything to other meshes. It MAY have needs.

---

## 11. Format

### 11.1. The mesh document

A mesh is one JSON document. Its members are defined by the JSON Schema in [schema/mesh.schema.json](schema/mesh.schema.json), written for JSON Schema 2020-12.

```json
{
  "format": "mesh-v1",
  "id": "m_corvid_account",
  "organization": "fernhill.example",
  "name": "Corvid Bank account",
  "purpose": "Run the Corvid Bank account: campaigns, reporting and renewals.",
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
    { "rule": "attestation", "requires": "SOC 2", "accepts": "stated" }
  ],
  "allowances": { "models": ["approved-general", "approved-fast"], "thinking": ["off", "low"] },
  "membership_trail": [
    { "change": "added", "person": "sam@fernhill.example", "role": "owner", "by": "sam@fernhill.example", "at": "2026-12-01T15:00:00Z" },
    { "change": "added", "unit": "client-services", "role": "participant", "by": "sam@fernhill.example", "at": "2026-12-01T15:02:00Z" }
  ]
}
```

| Member | What it says |
|---|---|
| `format` | `mesh-v1`. |
| `id`, `organization`, `name`, `purpose` | The mesh's identity (section 3). `organization` is the organization's domain. |
| `personal` | `true` for a personal mesh (section 3). Absent means false. |
| `unit` | For a mesh bound to a unit, that unit (section 3). |
| `inside` | For a mesh inside another, its parent's id (section 10.2). |
| `lifetime` | `starts`, optional `ends`, and `state`. A closed mesh adds `closed: { at, by }`. |
| `members[]` | Each entry names one `organization` (the organization's domain), one `unit` or one `person`, and a `role` of `owner` or `participant`. A mesh with no owner is run by the administrators (rule 3). |
| `membership_trail[]` | Every change to `members` and `guests`, oldest first: `change` (`added`, `removed` or `role-changed`, and `invited` for a guest), the entry it changed, and `by` and `at`. A guest's entries name `guest`. Written by the host (rule 3). |
| `offers` | `drawn_from` (units), `agents` (each a handle, or the `https` address of an A2A Agent Card) and `processes` (process ids). An empty or absent list means the organization's whole list, narrowed by the rules. `card_digests` maps the address of each card the mesh offers to the SHA-256 digest of the card the host recorded (section 3.1). Written by the host. |
| `material.records` | For each kind of record, `own` or `organization`. `own` makes this mesh the keeper (section 10.1). A kind not listed is the organization's, or for a mesh inside another, its parent's. |
| `provides` | What other meshes may rely on (section 10.3): `records`, each kind with `read` or `change`, where `change` includes reading; `agents`; and `processes`. Absent means nothing. |
| `needs[]` | Each mesh this one relies on (section 10.3): `mesh`, its id, and the `records`, `agents` and `processes` it needs from it. |
| `rules[]` | The rules of section 4. An `attestation` rule has `accepts`: `stated` or `attested` (section 4). |
| `paused[]` | Each paused agent, with `fails`: the rule it fails, or `card-changed` for an agent whose card changed and is waiting for an owner (section 3.1). Written by the host. |
| `allowances` | One list for each kind of choice the mesh narrows, such as `harnesses`, `models` and `thinking`. A host MAY add kinds of its own. An absent list means the organization's. |
| `listing` | `hidden`, `organization` or `public` (section 7.1). Absent means `hidden`. |
| `card` | For a listed mesh, its owners' choices for the card: `offerings`, each a `name` and an `about`; `way`, which is `invite`, `ask` or `open`; and `contact`, an address to write to (section 7). |
| `gateway` | Where the mesh has a gateway, its ways in: `a2a`, `handle` and `email`, as on the card (section 8). Written by the host. |
| `guests[]` | Each guest (section 9): `person`, `organization` (the domain of the guest's own organization), `state` (`invited` or `accepted`), and `invited: { by, at }`. `membership_trail` records guests too. Written by the host. |
| `requests[]` | Each request to join: `person`, an optional `note`, `at`, and `state` (`pending`, `approved`, `declined` or `withdrawn`), with `decided: { by, at }` once decided. Written by the host (section 7.4). |

A second mesh of the same organization, for the team that answers inquiries. It is inside the client services department's mesh, keeps the inquiries, lets other meshes read them, and needs the list of customers that another mesh keeps:

```json
{
  "format": "mesh-v1",
  "id": "m_inquiries",
  "organization": "fernhill.example",
  "name": "New inquiries",
  "purpose": "Answer everyone who asks Fernhill for help, within an hour.",
  "inside": "m_client_services",
  "lifetime": { "starts": "2026-12-01", "state": "open" },
  "members": [ { "person": "noor@fernhill.example", "role": "owner" } ],
  "material": { "records": { "inquiries": "own" } },
  "provides": { "records": { "inquiries": "read" } },
  "needs": [
    { "mesh": "m_customer_records", "records": ["customers", "contacts"] }
  ]
}
```

### 11.2. The connection document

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
| `items[]` | Each entry names one `agent`, `process`, `records` (a kind of record) or `files` (a named collection). Between meshes kept by two hosts, an agent or a process is named instead by `kind`, an `id` the sharing host gives it that means nothing outside that host, and a `name` in the owners' words, so that no connection carries an agent's handle or address (rule 28). |
| `until` | When it ends, as an RFC 3339 time. |
| `state` | `proposed`, `open` or `ended`. |
| `trail` | `proposed`, `accepted` and `ended`, each with `by` and `at`. `ended` adds `reason`: `until`, `ended-by-sharer`, `ended-by-receiver`, or `mesh-closed`. The extension Connections between organizations adds a `signature` to `proposed` and `accepted`, and a `terms` member to the document. |

### 11.3. Work

A host records the mesh of every piece of work (rule 11). It MAY keep that link in the work's own record, such as an Agent Processes run record or a job, as a `mesh` member with the mesh's id, or apart from it (rule 12).

### 11.4. The card

A card is one JSON document, defined by the JSON Schema in [schema/mesh-card.schema.json](schema/mesh-card.schema.json).

```json
{
  "format": "mesh-card-v1",
  "url": "https://host.example/fernhill/meshes/client-reporting/card",
  "organization": "fernhill.example",
  "name": "Client reporting",
  "purpose": "Build the monthly reports Fernhill sends its clients.",
  "listing": "public",
  "lifetime": { "state": "open" },
  "offerings": [
    { "name": "Monthly client report", "about": "Builds the month's report from a client's ledger." },
    { "name": "Chart review", "about": "Checks a report's charts against the figures they show." }
  ],
  "rules": [
    { "rule": "runs_in", "in": ["host", "organization-cloud", "vendor"] },
    { "rule": "attestation", "requires": "SOC 2", "accepts": "attested" }
  ],
  "joining": { "way": "ask", "contact": "reporting@fernhill.example" },
  "gateway": {
    "a2a": "https://host.example/fernhill/meshes/client-reporting/gateway/.well-known/agent-card.json",
    "email": "client-reporting@gateway.host.example"
  },
  "updated": "2026-12-20T18:00:00Z",
  "signature": "<signed by Fernhill>"
}
```

| Member | What it says |
|---|---|
| `format` | `mesh-card-v1`. |
| `url` | Where the host serves this card. |
| `organization`, `name`, `purpose` | As in the mesh document. |
| `listing` | `organization` or `public`, or `partners` under the extension. |
| `lifetime` | `state` and, where the mesh has one, `ends`. |
| `offerings[]` | What the mesh can do for others, as its owners wrote it: each a `name` and an `about`. No offering names an agent or an address (rule 28). |
| `rules[]` | The mesh's rules, as in the mesh document. |
| `joining` | `way` (`invite`, `ask` or `open`) and `contact`. A request to join goes to the gateway. |
| `gateway` | The ways into the mesh's gateway (section 8): `a2a`, the address of its Agent Card, and, where the host offers them, `handle` on Agent Messaging and `email` for Agent Emailing. |
| `updated` | When the host last built the card. |
| `signature` | The organization's signed act (rule 29), over every other member. |

### 11.5. The index

The index at `https://<the organization's domain>/.well-known/agent-meshes.json` lists an organization's public cards (rule 31).

```json
{
  "format": "agent-meshes-index-v1",
  "organization": "fernhill.example",
  "cards": [
    { "name": "Client reporting", "url": "https://host.example/fernhill/meshes/client-reporting/card" }
  ]
}
```

---

## 12. Conformance

A host conforms to this version when:

1. every mesh document, connection document and card it writes validates against the schemas of section 11;
2. constraints 1 to 61 hold for every request it answers, which a checker tests by acting as a member, a guest, a guest of another mesh of the same organization, a non-member who can read the card, a non-member who cannot, an administrator, a member of a parent mesh, a member of a mesh that needs something from another, and the person of a personal mesh, and comparing the answers; and
3. a mesh whose card a reader may not read is answered exactly as a mesh that does not exist (rule 6).

A host that opens connections between meshes of two organizations also meets the conformance section of the extension Connections between organizations.

A reader of these documents MUST ignore a member it does not know, so that a later version can add members. A writer MUST write only the members of this version and of the extensions it implements.

---

## 13. References

### 13.1. Normative

- [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119): requirement levels
- [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339): times
- [JSON Schema 2020-12](https://json-schema.org/draft/2020-12): the schema language of section 11
- [The Common Agent Specification](../common-agent/SPEC.md): the agents a mesh offers, and the facts its rules test
- [Agent Mandate](../mandate/SPEC.md): the organization, and who may act for it

### 13.2. Informative

- [Agent Processes](../processes/SPEC.md): the processes a mesh offers, and their run records
- [Agent Messaging](../messaging/SPEC.md): one network a mesh's agents may be reached over

---

## Change history

**0.7.1-draft, 2026-12-29.** A new extension, EXT-2 Mesh packages, lets a mesh be written once, as a folder, and opened in any organization. It says what the folder holds, that a package's records change only through its actions, which choices only a person makes, how screens are described, and what an update must keep. The schema of a package's mesh.json and an example are new. No rule of this specification changes, and a host that conformed to 0.7.0-draft needs no change.

**0.7.0-draft, 2026-12-29.** A mesh can keep kinds of record as its own, and a change to one goes through the mesh that keeps it. A mesh can be inside one other mesh, and has its parent's members, offers, rules, allowances and records without copying them. A mesh can need what another mesh provides, for as long as both are open, where a connection always has an end. The new section 10 holds rules 48 to 61, so Format, Conformance and References become sections 11, 12 and 13; no rule changes its number. The mesh document gains `inside`, `provides` and `needs`. Section 1.1 no longer says that a mesh owns nothing. Rules 10 and 27 mention needs. A host that conformed to 0.6.1-draft and uses none of the three needs no change.

**0.6.1-draft, 2026-12-22.** The front page of commonagent.net/meshes/ gains a map of a made-up company. A reader chooses a mesh to see the agents it gathers, and clicks an agent to see the meshes it works in. No rule changes.

**0.6.0-draft, 2026-12-20.** A mesh can let in guests: people of another organization, each a member of that one mesh only. Owners and administrators invite a guest, the person accepts, and the guest can read and take part in the mesh's material and exchanges and start work with its agents. A guest is never an owner, never sees the mesh's connections, never brings their own agents, and gains nothing else of the organization's: no grant to the whole organization or to a unit reaches them. A personal mesh has no guests. The new section 9 holds rules 42 to 47, so Format, Conformance and References are now sections 10, 11 and 12. The mesh document gains `guests`. Between meshes kept by two hosts, a connection names an agent or a process by an id the sharing host gives it, so that no connection carries an agent's address. The gateway moves to 0.2.0-draft: the calling organization's charter is fetched from `/.well-known/agent-charter.json` on its domain, a call names the shared item by its id, and the request for A2A's extended Agent Card carries the signed envelope.

**0.5.0-draft, 2026-12-20.** A mesh can publish a card, and has a gateway. Owners list a mesh to the organization or to anyone, and the extension adds partner organizations. The host builds the card from the mesh: its name and purpose, what it can do for others in its owners' words, its rules, how to get in, and its gateway. A card names no agent and no address but the gateway. A public card is signed by the organization and listed at the organization's /.well-known/agent-meshes.json. A person can ask to join, or join an open mesh at once, and an owner or administrator decides each request. The gateway is a mesh's one way in from outside its host: it takes requests to join, and, from another host, connection proposals, acceptances and calls under an open connection, which it passes to the agent without revealing where the agent runs. Meshes on the same host need no gateway between them. Rule 6 now hides a mesh only from those who may not read its card or reach it through a connection. The new sections 7 and 8 hold rules 24 to 41, so Format, Conformance and References are now sections 9, 10 and 11. The card schema and two examples are new. A companion document, The gateway (0.1.0-draft), sets out what a host must do to run a gateway. The extension moves to 0.2.0-draft.

**0.4.0-draft, 2026-12-20.** Connections between meshes of two organizations move to a new extension, EXT-1 Connections between organizations. In this version both meshes of a connection belong to one organization, and a host may open a connection between two organizations only if it implements the extension. The extension makes signed acts under a mandate required, and adds the terms of a connection and the duties of each host. The notice when a new organization joins a receiving mesh moves from rule 21 to the extension. The terms logical mesh and infrastructure mesh are removed: a mesh is what this specification defines, and Agent Messaging is one network a mesh's agents may talk over. A new section 3.1 says how the host reaches an offered agent: over Agent Messaging, A2A, Agent Emailing or by running it, with every piece of work starting at the host. A mesh may also offer a plain A2A agent by the address of its Agent Card; the host records the card's digest and pauses the agent when the card changes. No existing section or rule number changes.

**0.3.2-draft, 2026-12-20.** The subtitle and the pages of commonagent.net/meshes/ are rewritten in plain, full sentences. No rule changes.

**0.3.1-draft, 2026-12-20.** No change to the text of the specification. This version republishes commonagent.net/meshes/ with plainer descriptions of the two examples, and a corrected link to section 7.

**0.3.0-draft, 2026-12-20.** Seven changes drawn from running meshes in practice. The whole organization can be a member. A mesh bound to a unit starts with the unit's people, and its owners may change them. A mesh with no owner named is run by the organization's administrators, and the host records every change to a mesh's members (membership_trail). An attestation rule says whether it accepts a stated certification or only an attested one. The host must be able to say which mesh a run belongs to, wherever it keeps that link. Allowances are an open set of lists, such as harnesses, models and thinking.

**0.2.0-draft, 2026-12-20.** Kinds of mesh are removed. A mesh may instead be personal, or bound to a unit, and each attribute carries the constraints it had as a kind; the stewardship and working kinds are gone, and the mesh document has a `personal` member in place of `kind`. Sections from 4 on are renumbered, and the open questions are no longer part of the text.

**0.1.0-draft, 2026-12-20.** The first draft. It defines the mesh, four kinds of mesh, three rules for offered agents, twenty-three constraints on hosts, the connection between two meshes, a JSON format for each, and conformance. Four questions are left open. A logical mesh is distinguished from the infrastructure mesh of Agent Messaging.
