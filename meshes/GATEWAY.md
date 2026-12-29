# The Agent Meshes gateway 0.2

What a host must do to give a mesh a gateway.

**Version:** 0.2.1-draft
**Status:** Working Draft
**Date:** 2026-12-29

Agent Meshes says when a mesh has a gateway and what the gateway takes in (Agent Meshes section 8). This document says how a gateway works: its addresses, who may call it, what each call does, how it passes a call on to an agent, and what it must never reveal. It is part of Agent Meshes, and uses its terms.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

---

## 1. Addresses

1. A gateway's main address is an A2A Agent Card served over HTTPS. A host MAY also give the gateway a handle on [Agent Messaging](../messaging/SPEC.md) and an address for [Agent Emailing](../emailing/SPEC.md). Every way in leads to the same gateway, under the same rules.
2. The address of a hidden mesh's gateway MUST NOT carry the mesh's name, purpose or anything else rule 6 hides. It is an identifier that means nothing outside the host.
3. A gateway's addresses MUST NOT change while its mesh is open. When the host must change one, it rebuilds the card and tells every host with an open connection to the mesh.

## 2. Who calls a gateway

| Caller | How the gateway knows who it is | What it may do |
|---|---|---|
| Anyone | Nothing | Read the gateway's Agent Card, which shows no skills, and read the mesh's card where its listing allows. |
| A person of the mesh's organization | They are signed in at the host, or an agent acts for them as Agent Messaging section 4.16 says | Ask to join, withdraw a request, or join an open mesh. |
| A host acting for another mesh | A signed request (section 3) | Set up and end connections, call shared items, and ask the facts of shared items. |

4. A gateway MUST treat every caller it cannot identify as "anyone".
5. Over A2A, the gateway's public Agent Card MUST list no skills. A2A's extended Agent Card, which A2A serves only to an authenticated client, lists one skill for each item a connection shares with the caller's mesh, and nothing for any other connection. The request for it carries the signed envelope of section 3 in `params.metadata`, under the extension URI of rule 9.

## 3. Signed requests from another host

6. Every request from another host is a signed Agent Messaging envelope. Over HTTPS, the envelope travels inside the A2A request as the extension Agent Messaging over A2A (EXT-14) says. Over Agent Messaging, it is the message itself. Over email, it travels as Agent Emailing says.
7. The envelope is signed with a key that holds a mandate in force for the calling organization (Agent Mandate). The calling organization serves its charter at `https://<its domain>/.well-known/agent-charter.json`, which is also the charter's proof of domain control (Agent Mandate section 5, rule 1). The gateway MUST fetch the charter, and check the signature and the chain from the charter's root keys to the signing key, before anything else.
8. The gateway MUST apply Agent Messaging's inbound protections to every envelope (Agent Messaging section 22): it refuses a duplicate, a message outside the freshness window, a message addressed to someone else, and a message over the size limit.
9. The envelope names the calling mesh, and, for a call or a request for facts, the connection and the item, by the `id` the connection gives it (Agent Meshes section 11.2). Its `metadata` carries these under the extension URI `https://commonagent.net/meshes/gateway/v1`.

## 4. What a gateway takes

Each request names one operation in that same `metadata`.

| Operation | From | What the gateway does |
|---|---|---|
| `ask-to-join`, `withdraw`, `join` | A person of the organization | Records the request or the joining (Agent Meshes section 7.4) and tells the owners. |
| `ask-for-connection` | Another organization's host (the extension Connections between organizations) | Records the request and tells the owners. |
| `propose`, `accept`, `end` | Another host | Checks the signed act and records it in the connection's trail (Agent Meshes section 6). |
| `call` | The receiving mesh's host | Passes the call on (section 5). |
| `facts` | The receiving mesh's host | Answers the facts of a shared item (section 6). |

10. A gateway MUST refuse any other operation, and any operation from a caller the table does not allow, with the answer it gives for an item that does not exist.

## 5. Passing a call on

11. Before it passes a call on, the gateway MUST check, in this order: the signature (section 3); that the connection is open and its receiving mesh is the calling mesh; that the connection names the item; and that the item still passes the sharing mesh's rules. A call that fails any check gets the answer for an item that does not exist.
12. The call names who started the work in the receiving mesh: a person or an agent. The gateway records it as Agent Meshes rule 20 says: the item, the calling mesh, who started the work, and when, and never the work's content.
13. The host calls the agent as itself, in any way the agent declares (Agent Meshes section 3.1). It MUST NOT pass on the caller's signature or credentials.
14. The gateway presents the work to the caller as an A2A Task of its own, with its own Task id. It passes on the Task's states, messages and artifacts, and a cancel from the caller. When the agent answers later, as over email, the Task stays open until it does.
15. Nothing the gateway returns MAY say where the agent is. The gateway MUST remove or replace:
    - the agent's addresses, handle and Agent Card;
    - addresses of the agent's files, which the gateway serves at an address of its own or carries in the answer;
    - the agent's own Task ids, and headers or error text that name the agent or its host's servers.
16. A gateway MAY limit how often a connection calls it. It answers a call over the limit with when to try again.

## 6. The facts of a shared item

17. For each item a connection shares, the gateway answers the facts a receiving mesh's rules test (Agent Meshes section 4): where the agent runs, each certification it holds with whether it is stated or attested, and its standing in the sharing organization.
18. The answer is signed by the sharing organization, as the envelopes of section 3 are. It MUST NOT name the agent. A record of a check by another party names its subject, so the gateway includes one only where the sharing mesh's owners allow it.

## 7. What a gateway never reveals

19. A gateway MUST NOT reveal a mesh's members, its material, its other connections, or the identity or address of any agent it offers.
20. A gateway's refusals MUST be the same whatever the reason, so that a caller cannot tell an item that does not exist from one it may not use. To anyone who may neither read the mesh's card nor reach it through a connection, the gateway's whole address answers as one that does not exist (Agent Meshes rule 41).

## 8. Records

21. A gateway MUST record every request it takes and every one it refuses: when, the calling organization and mesh, the operation, the item, and the outcome. It MUST NOT record the work's content.
22. The sharing mesh's owners MAY read these records. They are how the owners learn who reaches what they share (Agent Meshes rule 21).

## 9. Conformance

A gateway conforms to this version when a checker, acting as a stranger, as a person of the organization, and as a host with and without an open connection, finds that:

1. the public Agent Card lists no skills, and the extended card lists only what the caller's connection shares;
2. an unsigned request, a replayed one, a stale one and one signed by a key with no mandate in force are each refused;
3. a call after its connection ends, or for an item the connection does not name, gets the same answer as a call for an item that does not exist;
4. no answer, artifact, header or error contains an address, handle or Agent Card of the agent behind a shared item;
5. a hidden mesh's gateway answers a caller with no connection exactly as an address that does not exist; and
6. every request taken or refused appears in the gateway's records, without content.

---

## Change history

**0.2.1-draft, 2026-12-29.** No rule changes. References to the connection document name section 11.2 of Agent Meshes 0.7, where it moved.

**0.2.0-draft, 2026-12-20.** Written down from the first implementation, the mesh-gateway reference gateway and test host. The calling organization's charter is fetched from `/.well-known/agent-charter.json` on its domain (rule 7). A call names the shared item by the id the connection gives it (rule 9). The request for A2A's extended Agent Card carries the signed envelope in `params.metadata` (rule 5).

**0.1.0-draft, 2026-12-20.** The first draft. It defines a gateway's addresses, its callers, signed requests carried as Agent Messaging envelopes, its operations, how it passes a call on without revealing the agent, the facts of a shared item, what it never reveals, its records, and conformance.
