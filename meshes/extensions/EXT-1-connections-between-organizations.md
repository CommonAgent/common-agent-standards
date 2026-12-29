# EXT-1: Connections between organizations

| | |
|---|---|
| **Extends** | Agent Meshes, section 6 (Connections) |
| **Version** | 0.2.1-draft |
| **Status** | Working Draft |
| **Date** | 2026-12-29 |
| **Requires** | [Agent Mandate](../../mandate/SPEC.md) |

Agent Meshes lets one mesh share named items with another mesh of the same organization. This extension lets the two meshes belong to different organizations. Every constraint of Agent Meshes section 6 still holds. This extension adds what a connection between two organizations needs: each side's acts are signed under a mandate, the terms are named, the sharing side learns which organizations can reach what it shares, and each host enforces its own end. It also lets a mesh's card be read by partner organizations, and lets another organization ask for a connection from that card.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

---

## 1. Acts of an organization

1. The proposal and the acceptance of a connection between two organizations are each an act of an organization: the proposal of the sharing mesh's organization, and the acceptance of the receiving mesh's.
2. Each MUST be signed by a person who holds a mandate in force for that organization, as Agent Mandate section 6 defines it. The signature uses the tag `agent-meshes-connection-v1`, and the signed bytes name the act (`propose` or `accept`), so that a relay cannot turn one into the other.
3. Before the connection becomes `open`, each host MUST check the other side's signature and the mandate behind it: the mandate is in force and its chain verifies (Agent Mandate section 7, checks 1 and 2). A connection whose check fails stays `proposed`, and the host says which check failed.
4. Ending a connection early is also an act of an organization, and MUST be signed in the same way.

## 2. Terms

5. A connection between two organizations SHOULD name the terms the shared items are used under: an [Agent SoW](https://agentsow.com) for the work, and an [Agent NDA](https://agentnda.net) for what is shared. Where it names them, the terms are part of what each side signs.

## 3. Who can reach what is shared

6. The owners of the sharing mesh MUST be able to learn, for as long as the connection is open, the receiving mesh's members grouped by organization, and its offered agents (Agent Meshes rule 21).
7. When a person from an organization not already among them becomes a member of the receiving mesh, the host MUST tell the sharing mesh's owners.

## 4. Each host enforces its own end

The two meshes may be kept by different hosts.

8. The receiving mesh's host enforces who may use a shared item: its members, under its rules and allowances (Agent Meshes rules 9 and 19).
9. The sharing mesh's host enforces the connection at its gateway (Agent Meshes section 8). A call for a shared item comes from the receiving mesh's host, signed with a key that holds a mandate in force for the receiving organization. The gateway admits it only while the connection is open, only from the receiving mesh's organization, and only when the item still passes the sharing mesh's rules. It refuses everything else as it refuses a request for an item that is not shared.
10. The sharing mesh's host keeps the record of use that Agent Meshes rule 20 describes: that its item was used, and by whom, without the work's content.

A connection decides what may be used. The receiving mesh's host reaches the sharing mesh's gateway in any way the gateway declares, such as A2A over HTTPS or [Agent Messaging](../../messaging/SPEC.md), and nothing reaches a shared agent except through that gateway.

## 5. Partners and the card

This extension adds a listing, `partners`, to Agent Meshes section 7.1, and lets another organization ask for a connection from a mesh's card.

11. The owners name the partner organizations in the mesh document's `card.partners`. The host MUST serve a `partners` card only to a reader that proves it acts for one of them, by a request signed by a holder of a mandate in force for that organization. The card MUST NOT name the other partners, and MUST be signed as Agent Meshes rule 28 says of a public card.
12. A `partners` or `public` card MAY carry `connections.agreements`: which of an Agent SoW and an Agent NDA the mesh requires before it shares anything.
13. Another organization asks for a connection at the mesh's gateway. The request names the asking organization's mesh and the items it asks for, and is signed as section 1 says. Only the sharing mesh proposes a connection (Agent Meshes section 6.3): its owners answer the request by proposing one, or by declining. The proposal and the acceptance also travel between the two gateways.

## 6. Format

A connection between two organizations is a connection document of Agent Meshes section 11.2, whose `from.organization` and `to.organization` differ, with these additions.

```json
{
  "format": "mesh-connection-v1",
  "id": "c_91b4",
  "from": { "mesh": "m_ledger_tools", "organization": "corvid.example" },
  "to": { "mesh": "m_corvid_account", "organization": "fernhill.example" },
  "items": [{ "agent": "statements.corvid.example" }],
  "until": "2027-06-30T23:59:59Z",
  "state": "open",
  "terms": {
    "sow": "https://corvid.example/agreements/sow-2026-114",
    "nda": "https://corvid.example/agreements/nda-2026-031"
  },
  "trail": {
    "proposed": { "by": "lee@corvid.example", "at": "2026-12-20T17:05:00Z", "signature": "<signed act>" },
    "accepted": { "by": "sam@fernhill.example", "at": "2026-12-20T18:30:00Z", "signature": "<signed act>" }
  }
}
```

| Member | What it says |
|---|---|
| `terms` | OPTIONAL. `sow` and `nda`, each the address of the agreement (section 2). |
| `trail.proposed.signature`, `trail.accepted.signature` | REQUIRED. The signed act of section 1. |
| `trail.ended.signature` | REQUIRED when the connection was ended early by one side (section 1, item 4). |

The schema of Agent Meshes ([schema/connection.schema.json](../schema/connection.schema.json)) allows these members.

## 7. Conformance

A host conforms to this extension when:

1. it meets Agent Meshes, including every constraint of its sections 6 and 8;
2. it opens no connection between two organizations whose proposal and acceptance are not both signed and checked (section 1);
3. its gateway answers a request for a shared item from outside the receiving mesh's organization, or after the connection ends, exactly as it answers a request for an item that is not shared (section 4);
4. every connection document it writes for two organizations carries the signatures of section 6; and
5. it serves a `partners` card only to the organizations named for it (section 5).

---

## Change history

**0.2.1-draft, 2026-12-29.** No rule changes. References to the connection document name section 11.2 of Agent Meshes 0.7, where it moved.

**0.2.0-draft, 2026-12-20.** A mesh can be listed to named partner organizations, and a partners or public card can say which agreements the mesh requires (section 5). Requests for a connection, proposals, acceptances and calls for shared items all go to the sharing mesh's gateway (Agent Meshes section 8). Format is now section 6 and Conformance section 7.

**0.1.0-draft, 2026-12-20.** The first draft. Signed acts under a mandate, which were a recommendation in Agent Meshes 0.3, become required. The notice when a new organization joins the receiving mesh moves here from Agent Meshes rule 21. The terms of a connection and the duties of each host are new.
