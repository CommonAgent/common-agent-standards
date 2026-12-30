# EXT-2: Mesh packages

| | |
|---|---|
| **Extends** | Agent Meshes, section 10 (How meshes build on each other) |
| **Version** | 0.2.0-draft |
| **Status** | Working Draft |
| **Date** | 2026-12-29 |
| **Requires** | [Agent Processes](../../processes/SPEC.md), for a package that carries processes |

Many organizations have the same kinds of team, and those teams keep the same kinds of record. A team that answers inquiries needs a list of inquiries, a way to give each one an owner, a screen to see them on, and something that notices when one has waited too long. This extension lets all of that be written once, as a folder, and opened as a mesh in any organization.

The folder is a **mesh package**. A mesh that was opened from one is an ordinary mesh of Agent Meshes: it has its own members, rules and conversation, and every rule of the specification holds for it. The package gives it what it starts with and what it can do.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

---

## 1. The folder

1. A mesh package is one folder. It MUST hold `mesh.json` (section 7) and a `changes` folder with a file for the version it is at (section 6). Every other part is OPTIONAL, and a package holds only the parts it uses.

| Part | What it is |
|---|---|
| `mesh.json` | What the package is: its name, version and purpose, the kinds of record it keeps, what it provides, and what it needs |
| `tables/` | Where its records are kept: numbered files, each a step that builds on the one before |
| `api/` | Its actions and views: the only way its records are changed or read (section 2) |
| `ui/` | Its screens, described (section 4) |
| `processes/` | Its processes, each an Agent Processes document |
| `scheduled-jobs/` | What it does at set times (section 5) |
| `agents.json` | The agents it works with, by name, and what each is for |
| `changes/` | One file for each version (section 6) |
| `tests/` | Checks of what must stay true |

2. A package MUST NOT hold any organization's records, members or credentials.
3. A file in `tables/` MUST NOT change once a version that holds it has been released. A later change to the tables is a new file.

## 2. Actions and views

4. Each kind of record a package lists as its own is changed only by the package's **actions**, and read only by its **views** and by actions that read. This holds whoever asks: a person on a screen, an agent, a process, a scheduled job, or another mesh. It is how a package meets Agent Meshes rule 48.
5. Each action MUST state the kind of record it acts on, whether it reads or changes, and who may ask for it: a person, an agent, a scheduled job, or a visitor (section 3).
6. An action MUST either be done whole or leave nothing changed. When it refuses, it MUST say why in words the person or agent asking can act on.
7. The host MUST record each change with what changed, who asked, the agent or job that carried it out, and the mesh it was asked from.
8. Some choices belong to a person, such as approving a text or saying that a contract is signed. A package SHOULD name each such choice. The host MUST refuse an agent that makes one, and MUST refuse an agent's change to a record that stands at one.
9. An agent that is at work on a person's request acts in the meshes that person is a member of, and in no others. The host MUST take who asked from its own record of the request, never from what the agent says.

## 3. People outside the organization

A package can have pages for somebody who is not a member of anything, such as a form to send or an offer to accept.

10. Each such page has an address that cannot be guessed. The address opens one page about one record, and the host MUST NOT let it reach anything else.
11. A visitor MUST be able to ask only for actions that name a visitor (rule 5).
12. A page MUST name the organization it belongs to, and MUST NOT name a member's account.

## 4. Screens

13. A screen is described and not coded: which kind of record it shows, in what shape, with which fields, and which actions it offers. The host draws it, so that every mesh of an organization looks and works alike.
14. A host MUST support the shapes `list`, `board`, `calendar` and `record`, and MAY support others. A host that meets a shape it does not know MUST leave that screen out and MUST show the rest.
15. A description MUST NOT carry a style, a script or a color.
16. A record that another mesh keeps SHOULD be shown by its name, as a link to that mesh for a reader who may see it. A reader who may not see that mesh MUST NOT be given the link.

## 5. Scheduled jobs

17. A scheduled job names one action and how often to ask for it. It MUST NOT do anything an action does not.
18. The host MUST run a job once for each organization that uses the package, and one organization's failure MUST NOT stop another's.
19. What starts because something happened, and not because of the time, belongs in the package's processes or actions.

## 6. Versions and changes

20. Every version has a file in `changes/`, named for the version. It says what the version is for, what changed, and what must stay true. It is written so that a person, or an agent changing their own copy, can tell whether a change of theirs still agrees with it.
21. Each statement of what must stay true SHOULD have a check in `tests/`.
22. When a host updates a mesh to a newer version, the organization's records, members, rules and settings MUST be kept.
23. An organization MAY keep a changed copy of a package. The host MUST NOT write over a changed copy, and SHOULD show the changes files of the versions released since it was made.

## 7. Format

`mesh.json` has the members below. The schema is [schema/mesh-package.schema.json](../schema/mesh-package.schema.json), and [examples/inquiries.package.json](../examples/inquiries.package.json) is an example.

```json
{
  "format": "mesh-package-v1",
  "id": "inquiries",
  "version": "1.2.0",
  "name": "New inquiries",
  "purpose": "Answer everyone who asks for help, within an hour.",
  "material": { "records": { "inquiries": "own", "forms": "own" } },
  "provides": { "records": { "inquiries": "read" } },
  "needs": [ { "mesh": "customer-records", "records": ["customers", "contacts"] } ],
  "stands_in_for": [ { "system": "common.support-system", "records": ["inquiries"] } ],
  "settings": { "answer_minutes": 60 }
}
```

| Member | What it says |
|---|---|
| `format` | `mesh-package-v1`. |
| `id` | The package's name in lowercase words joined by hyphens. It is the name of its folder. |
| `version` | Three numbers joined by points. |
| `name`, `purpose` | What a mesh opened from it is called and is for, until its owners change them. |
| `material.records` | Each kind of record the package keeps, as `own` (Agent Meshes section 10.1). |
| `provides`, `needs` | As in a mesh document (Agent Meshes section 10.3), except that `needs[].mesh` is the `id` of a package. |
| `stands_in_for` | OPTIONAL. The systems the package takes the place of, and with which of its records (section 9). |
| `settings` | OPTIONAL. Numbers an organization may set for itself, each with the value it starts with. |

24. When a host opens a mesh from a package, it MUST write the mesh document of Agent Meshes section 11.1. Each need that names a package becomes a need of the organization's mesh that was opened from that package. Where there is none, Agent Meshes rule 60 applies.
25. Two packages MAY need each other. For that reason, the files in one package's `tables/` MUST NOT refer to another package's tables.

## 8. Keeping organizations apart

26. A host MAY keep the records of many organizations in one set of tables. It MUST then keep them apart where the records are stored, so that a mistake in a package's actions cannot show one organization another's records.
27. An action MUST NOT take the organization it acts for from what it is sent. The host sets it.

## 9. Systems a package stands in for

Agents and processes are written against systems by name: a customer record, a consent record, a content inventory. When a package keeps the same records, the organization needs no such system, and an agent that is told to use it has to know where to look.

28. A package MAY list, in `stands_in_for`, each system it takes the place of, by the id agents and processes name it by, with the kinds of its own records that do so. It MUST list only records an agent can read through its views or actions.
29. Where an organization has named a system of its own, the host MUST use that system. A package stands in only where the organization named none.
30. Where a package stands in for a system, the host SHOULD NOT ask the organization for that system. It MUST tell an agent whose work names the system which mesh keeps the records.
31. Several packages MAY stand in for one system, each with a part of it. The host MUST tell the agent of each one that is open in the organization.

## 10. Conformance

A host conforms to this extension when:

1. it meets Agent Meshes, including section 10;
2. every change to a record of a kind a package keeps goes through one of its actions, and is recorded as rule 7 says;
3. it refuses an agent the choices a package names as a person's (rule 8);
4. it keeps an organization's records, members, rules and settings through an update (rule 22);
5. it keeps organizations apart as section 8 says; and
6. it follows rules 29 to 31 for a package that stands in for a system.

A package conforms when its `mesh.json` meets the schema, it holds a changes file for its version, its actions state what rule 5 asks, and it meets rules 2, 3, 15, 25 and 28.

---

## Change history

**0.2.0-draft, 2026-12-29.** A package can say which systems it stands in for (section 9, rules 28 to 31).

**0.1.0-draft, 2026-12-29.** The first draft.
