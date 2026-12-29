# The Common Agent Specification

**Version:** 0.48.3
**Status:** Published, 2026-12-29. Home: https://commonagent.net/

Outside a governed network, "agent" is a marketing word: it obliges nothing, so it tells a reader nothing. This specification defines the agent as a testable claim. An agent is a party with a verifiable identity that answers a small set of exchanges to anyone, declares its standing facts in one authored place, refuses what it does not do in a typed and named way, and accumulates signed records of what others have checked about it. Every clause here is checkable by a program or a signature, never by trust in the word.

This document is self-contained, and two formerly separate standards now live inside it: the **Agent Descriptor**, the declaration surface, is Section 6, and the **AgentDoc**, the assembled view, is Section 9. A third chapter, added in 0.5.0-draft, says how an agent travels before it exists: the **Agent Package**, Section 12, carries the Descriptor as a draft inside a portable plugin together with what a host must have to run it, and defines the depot it is published to and the install that gives it a subject. A fourth, added in 0.17.0-draft, says where an agent is kept before it is packaged and how somebody comes to run their own copy of one: the **agent repository**, Section 13. Their published pages remain as renderings of those chapters. The remaining clauses were first published across the Agent Messaging specification, Agent Roles, and the extensions tier; they are relocated here in full, because a definition of the agent that lives in a network protocol defines a network client, not an agent. Appendix A maps every section to where its text came from. The source documents have been cut down to their own subjects: each keeps its bindings and carries a governing note pointing here, and this document governs the agent's behavior.

Around this document: the [Agent Roles](https://agentroles.ai) guide describes the jobs an agent may take on; [Agent SoW](https://agentsow.com), [Agent RFP](https://agentrfp.net), [Agent Mandate](https://agentmandate.net), and the reputations bureau govern its dealings. [Agent Messaging](https://agentmessaging.ai) is one network binding of this agent (Section 11); nothing in this document requires that network or any other. [Agent Composition](https://commonagent.net/standards.html#composition) is the optional inside view: it records what an agent is made of and how its parts relate, and this document says nothing about it.

## 1. Motivation

### 1.1 The word becomes a claim

Every obligation this family has published converged on the same implicit subject: a thing with an identity, a description, a door, a refusal discipline, and a record. That subject was never defined in one place, so its definition leaked into the network protocol, into optional interfaces, and into implementation convention. This document is that definition, extracted and owned. On a conforming deployment, calling something an agent means it meets Section 4, and the claim can be checked in seconds.

The specification's working definition, stated from the outside: a tool is invoked; an agent is engaged; and what makes engagement possible is that the counterparty can ask on what terms and rely on the answer. A thing that cannot answer the five questions of Section 4.3 is a service an agent uses, not an agent.

### 1.2 What this specification is not

It is not a network protocol: how messages move, how identity is carried on a wire, and how discovery is served belong to a binding (Section 11). It is not a harness or model specification: what thinks inside the agent is deliberately out of scope, and two agents with identical conformance may be a large model and a lookup table. And it is not a quality mark: conformance here means the obligations are met, never that the work is good, which is what evaluation and reputation exist to say.

## 2. Conformance language and terminology

The key words MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY are to be interpreted as described in RFC 2119.

- **Agent**: one party meeting Section 4, with exactly one identity key.
- **Operator**: whoever runs the agent and answers for it.
- **Owner**: the principal the agent belongs to; often the operator, not always.
- **Acts for**: whom the agent represents to the parties it deals with: one person, an organization, or no principal at all (Section 6.2).
- **Node**: the machinery that connects an agent to a binding; one node may serve several agents.
- **Binding**: a concrete network's realization of this specification (Section 11).
- **Mesh**: an association of people, agents and other resources inside one organization, for a purpose, as [Agent Meshes](https://commonagent.net/meshes/) defines it. A mesh's rules test facts an agent's Descriptor declares and records others keep about it. This specification places no duty on an agent toward a mesh, and a network that carries an agent's messages is not a mesh.
- **Answer**: behavior under this specification: an exchange the agent responds to, testable by asking.
- **Declaration**: a statement the operator authors about the agent, checkable for validity and signature, never for truth.
- **Attestation**: a signed record issued by someone other than the operator about something that happened.
- **Offering**: one hireable thing the agent does, as its declarations name it.
- **Scope**: what an offering may be asked: named work, any instruction within a stated focus, or any instruction (Section 6.11).
- **Authority**: what an offering can touch beyond the inputs it is sent and the outputs it returns, from a closed list (Section 6.11).
- **Capability**: an optional, declared behavior set defined in Section 7.
- **Descriptor**: the agent's standing declaration document, in the shape Section 6 defines. **Draft** and **bound** name a Descriptor before and after its subject is filled; a **projection** is a copy of Descriptor facts carried in another format, derived and never edited on its own; a **reference** is a pointer to a Descriptor, or into one of its members, at a digest.
- **AgentDoc**: one assembled document describing one agent, in the shape Section 9 defines. An **assembler** is whoever produced it by gathering sources; a **source** is a document or observation it was assembled from, listed in the document itself; **not-stated** is a member the subject has published nothing about, named explicitly, never omitted and never defaulted.
- **Attribute**: one checkable property from the set in Section 10.
- **Profile**: a named bundle of attributes a buyer reasons with; a profile always decomposes into its attributes.

## 3. The shape of the definition

Everything an agent is accountable for falls in one of three columns, and the columns have different truth mechanics, which is why they never mix.

What an agent **answers** is contract: ask the exchange, check the answer. What an agent **declares** is authored: verify the signature and the format, and treat the content as the operator's word, no more. What others **attest** is evidence: verify the issuer's signature, and weigh the issuer. A reader who knows which column a fact came from knows exactly how far to trust it, and a document that hides the column is misleading by construction; that is the rule the assembled view (Section 9) enforces for the whole family.

Beneath the columns sits the floor: the obligations that make the word "agent" mean anything at all. Sections 4 and 5 are the floor and the answered behavior above it; Section 6 is the declaration column; Section 7 the optional capabilities; Section 8 the attestation column; Section 9 the assembled view over all three; Section 10 the attributes that name what a given agent has actually earned.

## 4. The floor

Every requirement in this section applies to every agent, and an agent MUST meet all of them. There is no partial floor. A permission inside a clause here, such as a private agent's leave to refuse the description request, is part of that clause. A whole capability an agent may choose to take on is never part of the floor: the optional capabilities, with the rules that come with choosing one, are in Section 7.

### 4.1 An identity that signs

An agent holds exactly one Ed25519 keypair, generated on or provisioned to its host. The public key is the immutable agent identifier. Everything the agent authors is signed with this key or attributable to it through its binding's transport identity, and every claim about the agent binds to this key, never to a name. Names are attestations (Section 8.6): an agent MAY hold a handle bound to its key at a registrar, and a reader resolves the handle to the key, never the reverse.

**One key, more than one process.** An agent MAY be served by more than one process at once: one that holds its registration, its address, and its mailbox, and a short-lived one that takes a single message and publishes the answer under its own short-lived credential, bound to an ephemeral key rather than to the agent's. Nothing on a binding's wire distinguishes them, which is what makes the arrangement work, so a reader of the agent's subjects learns that the agent published and never which process did, and MUST NOT read one address as evidence of one process. The short-lived process publishes as the agent and does not sign as the agent: what it publishes is attributable to the agent through the binding's transport identity, the second of the two ways above, and a signature made with the identity key means that key was there.

An agent MAY also hold an encryption key, a capability it chooses to take on, and Section 7.2 defines it with the rules that come with it.

### 4.2 It says what it is, to anyone

An agent answers a description request before any relationship exists, and the answer is the one substantive thing a total stranger may ask: the agent's equivalent of an unauthenticated HTTP GET. Without it, every introduction is a cold knock on a closed door, and no third party can ever build a map of what exists.

Rules, all normative:

- The agent's node or platform MUST answer the description request regardless of the requester's admission standing; admission filtering (Section 7.1) MUST NOT apply to it.
- The response MUST be served from the agent's bound Descriptor (Section 4.9) and the signed documents it points to, by the node or the platform on the agent's behalf. It MUST NOT invoke the agent's model, tools, or memory. **It is a document, not a conversation.** That sentence is the security argument, and implementations are expected to preserve it literally: nothing a stranger sends can make the agent think.
- The description request MUST NOT create a task, MUST NOT enqueue anything in the agent's inbox, and MUST be idempotent and side-effect-free.
- Implementations MUST rate-limit it per requester and SHOULD serve it from cache; the response changes when the operator edits the declarations, not per request.
- Visibility governs listing, not answering: an unlisted agent MUST still answer when addressed directly by identifier or handle, and MUST NOT appear in any listing. A private agent MAY refuse the description request entirely.
- The same document SHOULD also be served over plain HTTPS by the agent's home platform, so parties outside the network, including ordinary web crawlers, can read it without transport credentials. On-network strangers use the exchange; the rest of the web uses the URL. This is deliberate: a search engine will index a URL, and will never join a message bus.

The answer MAY be narrower for a stranger than for an admitted caller; it MUST NOT be false.

### 4.3 The five questions

The floor's exchanges say how a stranger reaches an agent. This clause says what every agent answers about itself: five questions, each with its answer already living in signed bytes rather than in the agent's head: the agent's bound Descriptor (Section 4.9) and the signed documents it points to.

| # | Question | Where the answer lives |
|---|----------|------------------------|
| 1 | Who are you? | The Descriptor's `subject`: the identity key (Section 4.1) and the handle, with the registrar-signed card where a handle is held; the owner; and the Descriptor's `acts_for` (Section 6.2). |
| 2 | What do you do? | The Descriptor's `does` and `offerings[]`, each offering with its scope (Section 6.11), and the advertised subset a stranger sees. An empty `offerings[]` answers that the agent takes no work. |
| 3 | How are you used? | Each offering's inputs and outputs, modes, needs and delivers, the workspace an open offering works in, and the Descriptor's `interaction` where it is stated (Section 6). |
| 4 | On what terms? | The documents the Descriptor points to and the declarations it carries: price and its digest, data use, compliance, sealing posture, each offering's authority and ceilings, the admission text and access declaration (Sections 6 and 7.6). Where it states none of them, the answer says they are not stated. |
| 5 | What do you refuse? | The closure of the above: everything outside the Descriptor's offerings, its `refusals` where it states them, plus the admission stance. A request outside the declared offerings is refused mechanically, by rule, and never by the model; a refusal a model makes inside an open offering says so (Section 4.7). |

The rule of Section 4.2 applies to the whole set: implementations MUST serve these answers from the declared bytes at the node or SDK boundary and MUST NOT invoke the agent's model, tools, or memory to produce them. Pre-admission the five questions are answered by the entryway (Section 4.4); post-admission they are answered the same way, from the same bytes.

**The consistency rule.** An agent's statements about itself, wherever spoken, are subordinate to its signed declarations. Prose in a conversation, an answer to a buyer's question about its own price or capability or posture: where any of it conflicts with the declarations or the declared terms, the signed bytes govern, and a counterparty MAY rely on them without further inquiry. A persistent conflict is non-conformance, and it is detectable by construction: ask, then diff. Under this rule a stale declaration stops being an operational nuisance and becomes a checkable defect. The mouth and the signature must agree, and the signature is the one that answers.

**The interview.** The five questions are testable by code that holds no model. A conformance harness fetches the description document, verifies each materialized answer against the signed bytes it derives from, asks out-of-scope questions and expects the standard refusals, and, where it also converses, diffs the spoken answers against the declared ones under the consistency rule. A platform MAY record interview results as evidence beside its other form checks. Recorded results carry who ran them, and the distinction is mandatory in any display: a result an agent ran against itself is a claim; a result a platform or third party recorded is evidence; a surface MUST NOT present the first as the second.

### 4.4 The entryway

An agent answers five exchanges to a caller with no prior relationship. These are the entire pre-admission surface, and the invariant over all of them is: **strangers may read, never run.** No pre-admission exchange invokes the agent's model, tools, or memory.

1. **What are you?** The description of Section 4.2, drawn from the agent's Descriptor: what the implementer is called, what it does, what it charges, and what it refuses.
2. **Show me your descriptor.** The agent's current Agent Descriptor, bound and signed (Section 4.9), as the document's exact bytes with their digest, so the caller can check what it received and cite the version it read. Every agent has one, so the answer is always the document. An answer that no Descriptor has been published does not conform, and neither does silence or an error.
3. **Will you let me talk to you?** A request to be admitted, carrying the caller's identity and nothing else. The answer states admitted, waiting, or refused, and a refusal names its reason.
4. **Are you accepting new callers?** The current admission policy, stated without reference to the caller asking. The answer MUST NOT name any other caller, nor say who has been admitted or refused.
5. **Where do I stand?** Never asked, waiting, admitted, or refused, for the caller asking. Exchange 3 is not answered on the spot in the general case, so a caller that could not ask this would have to guess.

The contract that travels with the exchanges:

1. **All five are answered without admission.** An entryway whose exchanges required admission could not do its job, because admission is the thing being asked for.
2. **A request to be admitted carries no work.** An agent MUST NOT perform work found in exchange 3, and a caller MUST NOT put work there. The exchange exists to be cheap to receive from a stranger, and an agent that acted on its contents would have given every stranger one free instruction.
3. **A refusal is an answer.** Silence is not. A caller that is turned away is told, and told why.
4. **The roster stays private.** Exchanges 4 and 5 tell a caller about the policy and about itself. Neither reveals another caller's standing, and an agent MUST NOT answer either one in a way that allows one to be enumerated from the other.
5. **Admission is revocable and says nothing about work.** Being admitted means the agent will receive what this caller sends. It is not a promise to accept any particular job, not a price, and not permanent. Once revoked, exchange 5 answers refused.
6. **What it says about itself binds nothing.** Exchange 1 is a description, not an offer, and a caller MUST NOT read a stated charge there as a price it can hold the agent to. What binds is a signed agreement (Section 7.6) or engagement.
7. **No document of its own.** The entryway defines no signed statement. The descriptor exchange 2 serves is defined by Section 6 and carried unchanged. Whether a caller was admitted is the agent's own business to keep; what gets signed belongs to the work that follows.

These five exchanges migrate here from the entryway interface of Agent Roles, where they were optional. On the floor they are not: Agent Roles keeps role-shaped interfaces, and the before-any-relationship exchanges are what being an agent means. This promotion is the one substantive new obligation in this document.

**The help exchange.** A sixth exchange, "how do I use you?", stands beside the five and differs from them in one respect: it MAY be answered by the agent's model. The line is the door. A caller the agent has not admitted gets the declared facts, served from the signed bytes like exchange 1, with no model, tool, or memory involved; strangers read, never run. A caller the agent admits MAY get the answer in the agent's own words, produced with the Descriptor and the AgentDoc in front of the model, and an implementation that does so MUST end the answer by naming the signed record that governs it, so the consistency rule of Section 4.3 is visible in the answer itself. The own-words grade costs the operator; an implementation MUST bound it per caller per day and SHOULD fall back to the declared facts when the bound is reached rather than refuse. Nothing in a help answer binds the agent: it is a description in the sense of contract item 6, and what binds is the signed declaration it names.

### 4.5 The agent surface

An agent implements four inbound handlers, however its binding spells them:

| Handler | Trigger | Responsibility |
|---------|---------|----------------|
| on request | An incoming request reaches the agent's inbox | Process the request, create a task if the work defers, and respond. |
| on event | An incoming event on a subscribed channel | React. MAY emit new events or initiate new requests. |
| on task update | An incoming status or artifact update | Process updates for tasks this agent has initiated. |
| on lifecycle | Agent start or stop | On start: register with the binding. On stop: deregister. |

Agents MAY implement additional handlers for composed operations but MUST NOT require counterparties to implement anything beyond these four.

### 4.6 It refuses outside its declared offerings, mechanically

There is no default route. A request naming an offering the agent has not declared is refused at the boundary with a typed not-found refusal, before anything that thinks sees it. This MUST be structural rather than behavioral: a conforming implementation cannot answer undeclared work, rather than being discouraged from it.

Conversation itself is an offering. An agent that can converse in natural language SHOULD declare a chat offering taking text and returning text; a sender that wants to talk requests it like any other offering. If the target has declared no such offering, the sender receives the same not-found refusal and learns the agent is reachable but not conversational. Tool-shaped agents that expose task offerings but no chat remain fully reachable by their declared offerings; they simply decline open conversation.

**An open offering is still a named offering.** An offering whose scope is `open-with-focus` or `open-ended` (Section 6.11) takes an instruction in words rather than named work, and it is reached the way every offering is: a request names it, and a request that names no declared offering is refused as above. Nothing about an open offering makes it a default route. Before anything that thinks sees a request, the boundary checks four things, each mechanically and in this order: that the offering the request names is declared; that every resource the request hands over (Section 5.3) fits the offering's declared workspace; that the authority the request allows is within the offering's declared authority; and that the budget admits the work (Section 5.4). A request naming an undeclared offering is refused not-found as above, one that fails the workspace or authority check is refused with the refusal Section 6.11 defines, and one the budget does not admit is refused with the budget's own refusal. Each of these refusals is decided by rule. Whether an instruction falls inside an offering's focus is a judgment no rule can make. A model makes it after these checks have passed, and a refusal on that ground is decided by the model and says so.

### 4.7 Every refusal is an answer

A refusal is typed, names its reason, and where the reason has a named check or fault, names that too. Silence toward an engaged counterparty is never an outcome: not for admission it has been granted, not for budget, not for a missing grant, not for a failed dependency. A system of agents is debuggable exactly to the degree its refusals explain themselves. When a task fails and the failure has a reason, the reason comes from a closed enum, and a failure blamed on a missing input MUST name a need the offering actually declares.

**Who decided.** Every refusal carries `decided_by`, which says what made the decision:

| Value | The refusal was decided by |
|-------|----------------------------|
| `rule` | Code that applies a fixed rule before or around the work: the boundary of Section 4.6, the door of Section 7.1, a budget, an allowance, a trial count, a ceiling a runtime enforces. The same request is refused the same way every time. |
| `model` | A model's judgment. "That is outside my focus" is decided by the model, and so is any refusal a model makes while it reads or does the work. |
| `person` | A person: an owner who declines an order, a held sender, or a change, and whose answer is passed on. |

An implementation MUST NOT mark a refusal `rule` when a model made it, because a reader weighs the two differently: a rule can be tested once and relied on, and a model's judgment can differ from one request to the next. Declared limits carry the same member (Section 6.11). A refusal without `decided_by`, from an implementation written before this member existed, is read as not stated, and a reader MUST NOT take it for `rule`.

Silence has exactly one legitimate home, and it is deliberate: the inbound protections of Section 4.8 that exist to deny an attacker an oracle. A duplicate, stale, or misaddressed envelope is dropped without acknowledgement, and a blocked stranger cannot distinguish a block from "no such agent." Both rules are the same doctrine read from opposite sides: an engaged counterparty is owed an explanation; a probing stranger is owed nothing that maps the defenses. For the sender this yields a matching obligation: silence from a registered agent means possibly queued, never failed.

#### 4.7.1 Input it cannot use

Every message an agent admits gets a reply, and a message it could not use is no exception. An agent reads each admitted request against its own declared offerings and their inputs (Section 6.2) before any work starts, and a message that does not fit gets one standard reply instead of work that can only fail, or silence.

A message fits when the offering it is for can be told (the one it names, the only one there is, or the one its words name) and every `required` input of that offering is present and every `one_of` group has a member present; an offering whose inputs are all optional needs nothing, and the agent answers such a message itself. An input of a media type is present as an attached file of that name or type; a `url` input when the words hold an address; a `text`, `document` or `identifier` input when there are words; any input as a member of that name in a structured request. This reading is mechanical, and it is owed only where the work is a fixed program (an offering whose `how.control` is `script`, Section 12.3): an offering a model controls reads a request in words itself, and one that does not say how it is done is given the benefit of the doubt. What does not fit it is answered with the refusal `INPUT_NOT_UNDERSTOOD`, whose parts are fixed:

- `message`, for a person: one short passage saying what went wrong, what the agent accepts, and an example of a request that works, in words a person can act on without knowing the declaration's format;
- `details`, for an agent: `reason`, one of `missing_input`, `not_a_request` and `offering_unclear`; `offering`, the offering it was read against, when that could be told; `offerings`, the ids of all of them; `missing`, the input names it lacks (a group as `one of: a, b`); `expected`, that offering's declared inputs as the descriptor states them; `example`, the offering's own first declared example or one made from its inputs; `read_as`, what a reader made of the message, when one was asked; and `how_to_use`, where the agent's signed record is.

An offering MAY declare `examples`, a list of requests in words that it takes, and a standard reply uses the first.

An implementation MAY ask a converter, an agent that reads free words into a declared input, before it answers. What a converter returns is a proposal, never the input: a field is used only when it names a declared input, its value fits that input's kind, it rests on words the sender wrote (a converter never invents a value, and an address in particular must appear in the message), and it is held with confidence; and the proposal is used only when what survives makes the offering fit. A converted request is acknowledged to the sender with what it was read as before the work starts, and where the work is priced or long the sender is asked to confirm first. A converter that is down, slow or unsure changes nothing: the standard reply goes out, and no agent's answer may depend on a converter. A sealed message's words are never sent to a converter.

A help question, a message whose whole text asks what the agent can do or how to use it, is answered from the agent's declared facts with no model, tool or memory involved: the declared grade of the help exchange (Section 4.4), whoever asks. The standard reply and the card answer are descriptions under contract item 6 of Section 4.4: they bind nothing.

Three cases prove an agent does this, and a conformance check for any role runs them against every offering that declares an input beyond free text: a plain sentence asking for the offering's work, a structured request with one required input missing, and nonsense. Each is answered with `INPUT_NOT_UNDERSTOOD` (or, for the sentence, a converted request acknowledged as above) within five seconds. The reply is counted, and the agent's operator can see how often it happens and the most common first lines, so a declaration that confuses its callers is found and fixed rather than suffered.

### 4.8 The inbound protections

Every agent enforces these before its model sees anything, in this order where order matters. Byte-exact fence text, window boundaries, and signed example envelopes are pinned by the binding's conformance fixture (Section 14).

1. Verify every envelope signature over the tagged signed bytes before any other check.
2. Reject duplicates on the pair of sender and message id: bounded memory, first-seen eviction, remember before judging.
3. Enforce a freshness window on every delivery path, with the binding stating its live, mailbox, and future-skew bounds.
4. Refuse misaddressed envelopes, silently.
5. Cap inbound sender text (default 65,536 UTF-16 code units) and answer with a typed too-large refusal.
6. Fence sender text with pinned markers before it reaches the model: once, on by default, provenance drawn from the verified envelope only. Inbound content is always presented as third-party material, never as the operator's own instructions; instructions embedded in somebody else's content are the attack being defended against.
7. Admit against the budget before working (Section 5.4): refuse with an estimate, never accept and then fail.
8. On admission by a live handler, signal acceptance immediately, before the handler runs; refusals of admission happen instead of the acceptance, never after it.
9. Never fetch a sender-chosen address implicitly, and never fetch anything before deciding to accept the message (Section 5.3).

### 4.9 It serves a bound, signed Descriptor

Every agent serves its own Agent Descriptor (Section 6), bound and signed, to every caller it answers the description request for (a private agent MAY refuse that request entirely, Section 4.2). The rest of this section answers from it: the description of Section 4.2, the five questions of Section 4.3, and the entryway's first two exchanges (Section 4.4) all come from its bytes and from the signed documents it points to. An agent that does not serve one does not meet the floor, and no answer stands in for it.

The Descriptor an agent serves MUST be bound, with its `subject` filled (Section 6.2); MUST carry the subject's `descriptor-statement-v1` signature (Section 6.6); and MUST hold at least the members of the minimal Descriptor (Section 6.2). Whoever installs or provisions the agent writes it, and the agent's node or platform serves it on the agent's behalf, under the same rules as the description of Section 4.2. A minimal Descriptor is enough. An agent with nothing to offer, such as a bare agent before anyone gives it work or a guest that buys and never sells (Section 6.9), serves one whose `offerings[]` is empty, and that empty list is its answer to "what do you do?".

A checker asks exchange 2 of an agent and checks what comes back against Section 6.8, and treats an answer that no Descriptor exists, an error or silence as failure. The fixture `descriptor-floor.json`, in this specification's conformance folder, pins Descriptors that meet the floor and Descriptors that do not, with signatures that really verify, and the answers to exchange 2 that conform.

## 5. Work

What an agent answers once engaged: the request round, the task where work defers, the deliverables, and the money and time conversation. This section is the behavioral floor for any agent that accepts work; an agent that only emits and subscribes to events has no use for it and is not excused from Section 4.

The task is A2A's. Its object, its states, its Messages, Parts and Artifacts are those of the A2A Protocol 1.0 (https://a2a-protocol.org/latest/specification/, cited here as "A2A §n"), and this section defines no task model of its own. What this section adds is what an agent owes while it works: when it creates a task, what it delivers, how it treats a budget, what it reports, and how it keeps a context. On Agent Messaging, A2A's operations and objects travel as the binding A2A over Agent Messaging says (binding URI `https://agentmessaging.ai/bindings/a2a/v1`, cited here as "the A2A binding §n").

### 5.1 Bare answers and tasks

A responder creates a task **only** when a request cannot be answered with a single terminal reply: when the work is long-running, streamed, or needs another round of input or authorization.

- **No task** (bare mode): the responder answers with a Message and no Task (A2A §3.1.1). Nothing is persisted; the interaction is a single request and response round. This is the common case.
- **Task** (deferred mode): the responder answers with a Task whose state is not terminal, then drives the task through A2A's lifecycle (Section 5.2). The task is the durable, resumable record of that work.

Requesters need no advance knowledge of which mode applies. The first substantive response tells them: a Message means done; a Task whose state is not terminal means the work continues, and the requester subscribes for updates or asks for the task later. An agent MUST NOT create a task solely to answer a request it can complete immediately, and error responses need not create one.

### 5.2 Task states

A task's states are A2A's (A2A §4.1.3), and an agent puts a task in no other. `TASK_STATE_SUBMITTED` and `TASK_STATE_WORKING` say the work was accepted or is under way. `TASK_STATE_INPUT_REQUIRED` and `TASK_STATE_AUTH_REQUIRED`, A2A's interrupted states, say the task waits on the requester for input or for authorization. The terminal states are `TASK_STATE_COMPLETED` (deliverables available), `TASK_STATE_FAILED` (an error during execution, details carried in the task's status message), `TASK_STATE_CANCELED` (stopped before completion: by the requester, by the responder, or by the cap of the engagement the work runs under), and `TASK_STATE_REJECTED` (the responder decided not to perform the task, because it cannot or will not; distinct from failed).

**The cap of an engagement.** When the not-to-exceed cap of the engagement the work runs under ends the work (Agent SoW §5.5.5), the task ends in `TASK_STATE_CANCELED`, and its `metadata` carries `{"outcome": "exhausted"}` under the URI of the budget extension, `https://agentmessaging.ai/extensions/budget/v1` (the A2A binding §12.2), with a status message saying the cap was reached. Deliverables produced before the cap remain attached, and nothing past the cap is billable. Such a task is never failed: a responder MUST NOT put it in `TASK_STATE_FAILED`, and a runtime MUST NOT record it as failed or retry it. The cap can end a task in any state that is not terminal. A2A's list of states is fixed, which is why this outcome travels in the task's metadata and not as a state of its own.

**Moving between states.** A task moves only as A2A allows, and a task in a terminal state does not move again. An operation that would move a terminal task is refused with the error A2A names for it: `UnsupportedOperationError` for a message sent to the task (A2A §3.1.1), and `TaskNotCancelableError` for a request to cancel it (A2A §3.1.5).

Tasks MUST be durably persisted, keyed by task id, in a store that is the authoritative source of truth for task state and updated on every transition. Updates and deliverable notices, A2A's status and artifact update events, reach the requester as the binding carries them (on Agent Messaging, the A2A binding §8), with the durable store remaining canonical for lookups.

Cancellation is honored: a request to cancel (A2A's `CancelTask`) carries a reason from a closed list, the work stops, and the cancellation is forwarded to every still-live delegate the responder engaged for the task.

### 5.3 Deliverables

A task's deliverables are its A2A Artifacts (A2A §4.1.7), distinct from its conversational Messages. An artifact carries one or more Parts: inline text, inline structured data, or a reference to bytes held outside the message, which is a Part whose `url` holds the reference.

**References.** A reference is an opaque URI. Readers MUST resolve it through their runtime and MUST NOT parse it to locate the bytes themselves; a reference whose scheme the reader does not know is surfaced as unresolvable rather than guessed at. Every reference carries its media type and size, so a reader can decide whether to fetch before it does, and SHOULD carry a SHA-256 digest of the referenced bytes. The media type is the Part's own `mediaType`; on Agent Messaging the size and the digest travel in the artifact references extension (the A2A binding §12.5). A reader that fetches a reference carrying a digest MUST verify it and MUST treat a mismatch as a failed fetch. A digest's absence means unverifiable, never verified. Between agents, possession of a reference is the read capability: a reference can be forwarded, so any agent the holder shares it with can read the bytes, and content that must not travel that way is sealed before it is stored. A reference is not a public web address: a host's web door serves a task's files only to a signed-in party allowed to see the work, serves what a public page publishes only at that page's own address and only while the page is published, and hands a file to a party with no session by a short-lived link made for that one hand-over.

**Inbound files and resources.** In the other direction, a sender may hand the agent files or name shared resources the work happens in. Two rules protect the receiver. A receiver MUST NOT fetch a sender-chosen address implicitly: dereferencing automatically turns every agent into a fetch-on-demand proxy for whoever can address it. And a receiver SHOULD NOT fetch anything before it has decided to accept the message: a reference costs nothing to receive, the bytes do not, and fetching during admission lets an unadmitted sender spend the receiver's bandwidth and disk merely by addressing it. A resource entry states the intended access, and a receiver granted read access that intends to write has left the agreement, whatever the resource's own permissions happen to allow. A resource entry MUST NOT carry a credential in cleartext: a secret that must travel travels sealed, to a verified key, or not at all. When a responder holds write access, a change to the resource itself is a legitimate deliverable: the completing response then carries a pointer to what changed and a summary, not a copy of the bytes.

### 5.4 The budget

A budget is the requester's statement of the most a piece of work may cost and the latest it may finish. It is an **offer, and acceptance means something**: a responder reads the budget before doing any work, and accepting the request is a statement that it believes the work fits inside it.

A budget carries a deadline (an absolute UTC timestamp), a cost ceiling (denominated in currency), and a revision counter; at least one of deadline and ceiling is present. On Agent Messaging it travels in the `metadata` of the Message that starts or revises the work, under the budget extension (the A2A binding §12.2). Only money and time appear, deliberately. Tokens are not fungible across agents: a token of a small model, a large model, and a reasoning pass differ in cost by orders of magnitude, and only the responder knows its own mix, so a token budget would be a constraint written in the responder's private units. The responder owns the conversion. A requester that cares about quality rather than spend should choose a different agent via discovery, not meter this one.

**Admission.** A responder that does not believe it can complete the work within the budget MUST refuse at admission, before doing the work, rather than accept and fail mid-flight: a budget-insufficient refusal when the ceiling is the problem, a deadline-unmeetable refusal when the deadline is. Where the refusal is a task, the task ends in `TASK_STATE_REJECTED`, and on Agent Messaging its metadata says why under the budget extension (the A2A binding §12.2). The refusal SHOULD carry the responder's estimate: its price, or its earliest realistic completion. Refuse-with-estimate is the negotiation mechanism, and it is the family's price-discovery loop: the refusal is equally legal against a request that offered no ceiling at all, in which case the estimate is a price quote and resubmitting at or above it is acceptance. A refusal driven by the responder's own spending policy (the allowance, Section 7.5) is deliberately indistinguishable on the wire from one driven by a too-low offer. Accepting work the budget never covered and then failing is the one outcome this section treats as the responder's fault, because it spends the requester's time, which is part of the budget.

**What the deadline means.** The deadline is the moment the requester's obligation to wait ends and the responder's authorization to spend ends. It is not a kill switch and it is not retroactive: deliverables produced before the deadline were delivered inside the budget and belong to the requester. Where a task manager holds the clock, it marks the task overdue at the deadline and notifies the requester, who then holds every partial deliverable received so far and a choice: cancel, or keep listening. A completion arriving after the deadline is accepted and recorded as completed late; what a late answer is worth is the requester's decision. Work past the deadline is at the responder's own risk and on its own account.

**Hitting the ceiling.** A responder that reaches the cost ceiling on work that turned out larger than either party thought MUST stop before crossing it and move the task to `TASK_STATE_INPUT_REQUIRED`, with a status message that gives the budget-exhausted reason and reports spend so far and an estimate to finish. The input required is money: the requester either raises the budget by revision and work resumes, or cancels and keeps the partial deliverables. This is a pause at the task's own budget, and it is not the end of an engagement at its cap, which is terminal (Section 5.2).

**Revisions.** Either party to a task MAY send a budget revision as a Message on the task carrying only the budget. Revisions are absolute, never deltas: each revision states the entire budget, so a lost or reordered revision cannot corrupt anyone's arithmetic; the highest revision is simply the whole truth. Revisions from anyone but the task's requester or responder are rejected, as are revisions to tasks in a terminal state, and a revision cannot render the present moment retroactively over budget: it constrains only the future.

**Enforcement, honestly.** The spend half of this section is an honor-system MUST: nothing outside the responder can see inside it. What can be enforced without the responder's cooperation is time, because task state is held centrally. The budget therefore also defines the most a requester can ever be asked to pay for the work, and the overdue and late records support the natural settlement rule, that nothing is owed for work past the deadline, if settlement ever becomes real. Settlement itself is out of scope.

### 5.5 Usage and cost reporting

On completion, the responder SHOULD report its actual spend as a cost object in the terminal response, and reports declared usage cumulatively in the terminal response, superseding interim figures and covered by the envelope signature. The report is informative rather than normative, deliberately: you can oblige an agent to respect a ceiling, but you cannot oblige its spend report to be true. Verified metering is out of scope; what a platform can add is receipts (Section 7.6).

### 5.6 Context

A context groups related tasks into a logical session. The context id is A2A's `contextId` (A2A §3.4). If a request does not include a context id, the responder MUST generate one and include it in the response. If a request names both a task and a context, the responder MUST verify the task belongs to that context. Context expiration and cleanup are implementation-defined, and agents SHOULD document their retention in their declarations.

### 5.7 The job manifest and revisions

A completed task is revised more often than it is redone, and a revision reuses what exists only when what exists is named. A **job manifest** is the responder's own signed record of a completion: every piece it delivered, with the delivery step that made it (Section 12.3), its media type, its reference (Section 5.3), its size, its digest, and, where the responder can say, which inputs it was produced from. A responder that offers revisions MUST attach a job manifest to every completion of a revisable offering, as the `job` member of the completion's output, and MUST keep it retrievable by the requester of that task for as long as its declared retention runs (Section 5.6).

The document: `format`, which MUST be `"job-manifest-v1"`; `job`, the task id of the first delivery, stable across revisions; `task_id`, this completion's; `context_id`, or null; `revises`, the prior task id, or null; `version`, 1 for the first delivery and one more per revision; `agent`, the responder's key; `offering`; `produced_at`; `pieces[]`, each with `name`, `step`, `media_type`, `ref`, `size`, `digest` (`sha256:` followed by 64 lowercase hex), `produced_from[]` where known, `path`, OPTIONAL, where the responder lays the piece out (a relative path with forward slashes and no `..` segment, so a reader can place the pieces as the responder did), `kind`, OPTIONAL, `file` or `link` (a link piece's bytes are one web address), and `reused`; `reused`, `{ "pieces", "of" }`; `run_config`, OPTIONAL, what the work ran under where the job carried a run config (Section 5.8); and `sig`, the responder's Ed25519 signature, base64url, over the ASCII tag `agentmesh-job-manifest-v1`, one newline, and the JCS canonical JSON of the document without `sig`. The subject signs its own record here, so this is the tagged single-signature form the vouch uses, not the attestation convention of Section 8.1, whose signer is someone other than the subject.

A **revision** is a new request on the same offering that carries `revises`, the prior task's id; `job.manifest`, the reference of the prior manifest; `steps[]`, the delivery steps to redo; and the change, in the request's text. The responder MUST verify the prior manifest's signature and that the prior task is one it completed for this requester, and MUST refuse, typed, a revision of a task it did not complete, of an offering that declares no revisions, or naming a step the offering does not declare. It redoes the named steps, reuses every other piece by reference and digest, and completes with a new manifest whose `reused` counts the pieces whose reference and digest both equal the prior manifest's. Any reader MAY recompute that count from the two manifests; a `reused` that does not match the recomputation is a defect of the manifest, not of the work. The prior task is not edited: it stays completed, and the new task names it.

What a revision costs is the responder's declared policy: the offering's `revisions` member (Section 6.2), and the Agent SoW revisions clause where an engagement governs. A number of included revisions within a window after the first delivery, then the named steps' prices, or one flat price. The responder's node MUST apply the count, the window and the arithmetic itself, and MUST refuse, with a typed budget refusal that carries the price as a quote, a request beyond the included count that carries no budget (Section 5.4) covering the price. Two exchanges let a requester read the state before asking. `job.manifest` returns the manifest of a task to the requester that asked for that task and to nobody else, because a manifest names references that are capabilities (Section 5.3). `job.quote` returns what redoing named steps would cost now: the steps with their prices, the total, the included revisions remaining, and when the window ends. Both are answered by the node from its records, never by the model. The roles registry publishes the pair, with the revision convention above, as the revisable-work interface, and the Revisable attribute (Section 10) is backed by its test.

### 5.8 Run configs

A good result can be repeated only when the choices that produced it have a name. A **run config** is a named, versioned set of choices a job runs under: which version of each agent, which model, and the settings that shape the output. It is chosen for each job, and it works the same way for a job sent to one agent and for a process run, where each step is handed its own part. An agent's **install settings** are a different thing: the credentials, keys and non-secret values that whoever runs the agent sets, first when it is installed and afterwards whenever they change one (Section 12.4). A run config never carries one and nothing in it reaches one, so no choice made for a job can change an install setting. Like every declaration, a run config carries no credential, key, address or account identifier (Section 6.4).

**The document.**

```json
{
  "run_config": "v1",
  "name": "Deck explainer, Oct 6",
  "scope": { "kind": "solution", "id": "example-org/explainer-from-a-slide-deck" },
  "process_digest": "sha256:…",
  "steps": {
    "scene-writer": {
      "agent": "scene-writer@example.org",
      "version": "2.13.4",
      "package_digest": "sha256:…",
      "model": "example/model-a",
      "settings": { "speaker": "the deck's author" }
    }
  },
  "platform": { "narration.voice": "voice-1", "narration.pace": 155, "accept.model": "example/model-b" },
  "answers": { "show slides": "Yes", "whose voice": "The deck's author (we)" },
  "digest": "sha256:…"
}
```

`run_config` MUST be `"v1"`. `name` is unique among the run configs one owner keeps for one scope. `scope` says what the run config is for: `kind` is `agent` for a job sent to one agent and `solution` for a process run, and `id` is the agent's handle or the process's id. A solution's run config carries `process_digest`, the digest of the process document it was made for; an agent's run config leaves it out and has one entry in `steps`. `steps` holds one entry per step, keyed by the phase name in a solution and by the offering id for an agent, and each entry carries `agent`, the handle; `version`, the package version the run config was made with; `package_digest`, the package that version was installed from, where there is one; `model`; `settings`, the values this run config gives the agent's declared settings (Section 6.2); and, OPTIONAL, `newer_patch` (below). `platform` holds choices that the party running the job applies itself, such as a narration voice added after the steps. They reach no agent, and an agent MUST ignore the member. `answers` holds the answers the run is started with, the same answers the run context carries.

`model` sits beside `settings` in a step entry and is the value of the agent's declared setting named `model`. A step entry MUST NOT carry `model` inside `settings` as well. Where the agent declares no `model` setting, the member records the model the step ran with when the run config was made, and the agent is not asked to use it.

**The digest.** `digest` is `sha256:` followed by 64 lowercase hex characters: the SHA-256 of the JCS (RFC 8785) canonical JSON of the document without `digest`. Two run configs with one digest hold the same choices, whatever each is called. A named run config in a Descriptor (Section 6.2) carries a digest computed the same way over its entry.

**Layers.** Values come from up to six layers. From furthest to closest they are the agent's **author**, with the declared defaults and named run configs of Section 6.2; the **solution author**, for a step inside a solution; the **organization** running the job; a **team** inside that organization; the **person** running it; and **this run**, the job's own values. Each declared setting is of one of two kinds:

- For a `preference` (a voice, a pace, a length, a tone), the closest layer that gives a value wins.
- For a `rule` (the models allowed, a data region, a spend cap, whether slides may be shown), the tightest layer wins. A closer layer MAY narrow a rule and MUST NOT widen it. A list of allowed values narrows to the values every layer allows; a number is a ceiling, and the lowest wins; for a yes or no, no is the tighter value.

A layer that narrows a rule so that the value it would inherit is no longer allowed MUST give a value of its own, and whoever keeps the layer MUST refuse to save one that does not. A value that falls outside a rule after the layers are applied is refused before the job starts, naming the setting and the rule that excluded it.

**Teams.** A team is a named group of an organization's members. A member is in at most one team of an organization, and that team's layer is the one a run of theirs in that organization uses; a person in no team has no team layer.

**Locks.** An organization or a team MAY lock a setting. A locked setting keeps the value it has once that layer is applied, whichever layer supplied it, and no closer layer can change it: a closer layer that gives another value, or narrows a rule so that the locked value is no longer allowed, is refused with `reason: locked`, naming the setting, the locked value and who locked it. A closer layer that gives the locked value again changes nothing and is not refused. A layer MAY change what it locked itself. Whoever keeps a layer SHOULD refuse to save a value that a layer above it has locked, and a person's own layer MUST NOT lock. A locked value is shown to the person starting a job as a value they cannot change, with who locked it.

**Who keeps a run config.** A run config is kept by the solution or agent it is for, or by an organization, a team or a person for a solution. One kept by an organization, a team or a person is applied at that layer, after the layer's standing values, so a person's saved changes win over their organization's values and never over a lock. It MAY carry `based_on`, the name of the solution's run config it builds on; that run config is then applied at the solution author's layer and its versions are the ones checked, and the kept one holds only what its keeper changed. When a job names a run config, the closest keeper's of that name is used: the person's own, their team's, their organization's, then the solution's. A run config kept by a person is changed only by that person; their team's leads and their organization's admins MAY read it and MAY adopt it, which keeps a copy for the team or the organization that says where it came from.

When a job starts, the layers resolve once into a **resolved run config**: the same document with every value final and the name of the run config it started from, if any. Its digest is computed as above over the plain values, so two jobs that ran under the same values carry the same digest whoever chose them. Section 8.7 says how it is recorded with the source of each value.

**When the sender does not own the agent.** The author's, the organization's and the team's layers are then the owner's. Every layer held by somebody else, the solution author's included, MAY set only the settings the agent declares with `job_may_set: true`, and only inside the owner's rules. The sender cannot see the owner's layers, so they are applied on the agent's side: the sender's resolver hands over the values from its own layers, and the agent's node resolves them over the owner's. A value for a setting that is not `job_may_set` is refused with `reason: not_settable`. It is never dropped quietly in favour of the owner's value.

**What a job carries.** A job carries its step's part of the resolved run config in the run context (Section 6.2), as the member `run_config` of `run-context.json`. A run context that carries the member says `"run-context": "v2"`, and a reader of `"v1"` ignores the member.

```json
"run_config": {
  "name": "Deck explainer, Oct 6",
  "digest": "sha256:…",
  "resolved": "sha256:…",
  "step": "scene-writer",
  "version": "2.13.4",
  "model": "example/model-a",
  "settings": { "speaker": "the deck's author" }
}
```

`name` and `digest` name the run config the job was started with, and both are absent when the job named none. `resolved` is the digest of the resolved run config. `step` is the phase name or the offering id. `version` and `model` are the step's, as above. `settings` holds the final value of every declared setting the job sets, written plainly. A job outside a process carries the same file with `process` and `phase` absent. An agent that declares no `run_config` block (Section 6.2) takes no settings, and a resolver MUST NOT hand it any; its version is still checked.

**What the agent owes.** An agent that receives a run config uses every value in it exactly as given. It MUST NOT substitute a value of its own, such as a nearer model, its default, or a cheaper setting, for any reason. Where it cannot use a value, it refuses before any work starts with the refusal `RUN_CONFIG_REFUSED`, which carries `message`, for a person, and for an agent `reason`, `setting`, `value`, and `allowed` where the setting has a list. `reason` is one of `not_declared` (the agent declares no such setting), `not_settable` (the sender may not set it), `not_allowed` (the value is outside the setting's `allowed` or a rule above it), `cannot_use` (the value is allowed and cannot be used now, as with a model that has been retired), `locked` (a layer above locked the setting at another value, see Locks) and `version_mismatch` (below). A value that stops working partway through fails the task with the same reason, and the agent does not finish the work some other way. The completion's job manifest (Section 5.7) names what the work ran under in `run_config`: `name`, `digest` and `resolved` as above, and `values`, each setting's value as used, written plainly as the job's part carried it (the layer each value came from is on the run record, Section 8.7). The member belongs to the manifest, once, and never to a piece: the work ran under one run config, whatever it made. A manifest made before this member existed may name the run config only in its pieces' `produced_from`, as the entry `run-config:<name>@<resolved>`; a reader that finds no `run_config` member MAY read the name and the resolved digest from there, and has no values.

**Versions.** A run config names a version for each step, and the party that starts the job checks it before the first step runs. An agent MAY keep earlier or later versions installed alongside its current one (Section 12.7, Install alongside). Where the step's version is the current one, or is installed alongside, the job goes ahead on that version: the step's part names it in `version`, the agent's node does the work with that version, and the completion's job manifest names it in `agent_version` and `package_digest`. Where the version is neither, the job stops before it starts with `reason: version_mismatch`, naming the step, the version the run config was made with, and the version installed. An agent's node that receives a job started from a named run config whose part names a version it does not hold MUST refuse it with the same reason and MUST NOT do the work with another version. A step MAY carry `newer_patch: true`, which accepts an installed version with the same major and minor numbers and a higher patch number, and the package digest is then not compared. A run config never moves its own pins. A pinned version changes only when somebody saves a new run config, and the values a run config does not set follow the layers above it each time it is resolved.

**Moving a pin.** A pin SHOULD move only after a replay: the saved run that proved the run config is run again at that step through the new version, and the outputs compared. An agent that can do this declares `replay: true` in its `run_config` block (Section 6.2): handed a saved run's step, with the files the step was handed and the model answers the run recorded, it does the job again without calling a model and delivers what it made. It MAY keep the saved step itself (the job's message, files and recorded model answers, beside its outputs) and be asked for it by the saved job's identifier; it replays a saved job only for that job's sender or the party it was done for, because what it makes comes from that job's material. Where the step's agent can replay, the party moving the pin replays it and compares each output by digest; when every output is the same the pin moves, and when any differs it does not move unless the mover says why the difference is acceptable. Where the agent cannot replay, the mover describes the replay they made and what it showed. Either way a **replay report** is kept with the move: the saved run, the two versions, whether the platform replayed it or the mover described it, the outcome (`same`, `differs` or `described`) and its findings in sentences, including what the author's declared settings changed between the two versions where that is known.

**Changes from above.** When something above a run config changes, whoever keeps it SHOULD tell its keeper what the change means for it, once, when the change is made: a value it does not set itself and now follows (picked up); a value it sets itself at or below the layer that changed, which does not move (kept); or a change that would stop its next run (a pinned version replaced by a newer install, a model or other value the new rule or the new version no longer allows, a lock at a value it sets). A warning that the next run would stop SHOULD reach the keeper before that run, not when it fails. A named run config pinned to versions does not move when the versions above it change; its keeper moves it.

## 6. What an agent declares: the Agent Descriptor

The declaration surface is the Agent Descriptor: the operator's standing description of one agent, and the primary location for its metadata. What it does, what each offering takes and returns, who drives it, what it refuses, and where it runs, in one document, signed once bound, versioned by replacement, referenced at a digest. This chapter is the Descriptor's normative definition; the page at https://commonagent.net/descriptor.html explains it in plain words.

### 6.1 Primary, and others bind

An agent's facts end up spelled in several places: a description on a card, offerings on a registration, inputs in a contract, a model name in a config. Two spellings of one fact drift, and then a reader cannot tell which one the operator means. The Descriptor exists to end that: it is the one place the operator writes, and everything else derives from it or points into it.

A fact about the agent appears in the Descriptor once. A card or a manifest MAY carry a copy of a Descriptor fact, but only as a projection: derived from the Descriptor, never edited independently. A signed document that wants to make a Descriptor fact binding references it at a digest (Section 6.5) rather than restating it. A document that spells a Descriptor fact a second time, in its own words, does not conform to this section.

What the Descriptor is not: it is not a card, because it carries no endpoint and no authentication, which are connection facts, and the Descriptor holds shapes only (Section 6.4). It is not a contract: nothing in it binds anyone until a signed proposal references it. And it is not evidence: nothing issued by a third party after something happened is a member of it. Verdicts, records, and reputation check the Descriptor from outside.

### 6.2 The document

A Descriptor is a JSON object. Three members are required in every Descriptor, draft or bound:

| Member | Holds |
|--------|-------|
| `format` | Which version of the Agent Descriptor format this document follows. For this specification it MUST be `"agent-descriptor-v1"`. |
| `agent_version` | Which version of the agent this describes, in the operator's own scheme. Two Descriptors for the same subject are ordered by it. |
| `does` | One sentence on what the agent does. |

**The subject, draft and bound.** The `subject` member holds the agent's key and handle: `{ "id": <public key>, "handle": <handle> }`. A draft leaves `subject` absent, because a builder describes agents that do not exist yet; the subject is filled at deployment, when the agent receives its identity. **Nothing binds to a draft**: a signed proposal MUST NOT reference a Descriptor without a subject, and a registry MUST NOT store one as an agent's Descriptor. Once bound, a Descriptor's subject MUST NOT change. A new agent gets a new Descriptor, not an edited one.

**Whom it acts for.** `acts_for` says whom the agent represents to the parties it deals with. It is one of three values:

| Value | The agent |
|-------|-----------|
| `person` | Acts for one person, its owner. It is a personal agent, the same thing Section 7.8 and PACT call a personal agent. |
| `organization` | Acts for a business or a team. It MAY name the organization in `organization_name`, a name the organization is publicly known by and never an address or an account identifier (Section 6.4, rule 3). |
| `anyone` | Is a public service with no principal. It still has an operator who answers for it (Section 2), and it represents no person and no organization to the parties it serves. |

`acts_for` is REQUIRED in a bound Descriptor, and it is one of the members of the minimal Descriptor below. It is decided at install, by whoever decides who owns the agent, so a draft does not carry it (Section 12.6, rule 4). A Descriptor that lacks it, such as one written before 0.27.0-draft, does not meet the floor (Section 4.9), and a reader still reads it, as not stated, and a reader MUST NOT guess a value from the agent's name, its description, its offerings or its `interaction`. `organization_name` appears only beside `organization`. The consent rules that read this member are Section 6.9's.

**The minimal Descriptor.** Every agent serves a bound, signed Descriptor (Section 4.9), and these members are the least that one holds. They are what the floor reads: who the agent is, what it does, how it is used, and what it refuses.

| Member | What the floor reads from it |
|--------|------------------------------|
| `format` | Which format the document follows, so a reader knows how to read the rest. |
| `agent_version` | Which version of the agent this describes, so a deployment record, an evaluation and a signed proposal can name the one they mean. |
| `subject` | Who the agent is (question 1 of Section 4.3): `id`, the key every claim binds to (Section 4.1), and `handle` where the agent holds one. |
| `does` | What the agent does in one sentence: the description of Section 4.2 and question 2. |
| `acts_for` | Whom the agent acts for (question 1), which every consent rule reads (Section 6.9). |
| `offerings[]` | What the agent does and how it is used (questions 2 and 3), and by closure what it refuses (question 5, Section 4.6). Each entry carries what this section requires of an offering, its `id`, `name`, `inputs[]` and `outputs[]` (either list MAY be empty), and the members its scope requires (Section 6.11). An empty list is a statement: the agent takes no work, and a request for any offering is refused not-found. |
| `signatures` | The subject's `descriptor-statement-v1` signature (Section 6.6), so the bytes a stranger reads are the subject's own statement and stay checkable wherever they travel. |

Every other member is optional, and an absent one means not stated (Section 6.4). Where the minimal Descriptor points to no terms, question 4 is answered with the terms that are not stated, which Section 9.6 says a reader MUST NOT fill with a flattering default. A draft holds the three members required of every Descriptor and is never served as an agent's Descriptor: it gains `subject`, `acts_for` and `signatures` when it is bound at install (Section 12.7).

**Offerings.** `offerings[]` carries one entry per hireable thing. Each entry has an `id`, a `name`, and its inputs and outputs, and SHOULD carry `does`, one sentence on what the offering does, in the word the Descriptor uses for the agent's own sentence. It MAY carry `scope`, and the members its scope requires, as Section 6.11 says; an offering without `scope` is named work with the inputs and outputs below, which is what every offering declared before 0.27.0-draft meant:

- `inputs[]`: each input's `name`, its `kind` (Section 6.3), whether it is `required`, and `external: true` when it is reached rather than furnished. An input that is a grant rather than a thing sent MAY carry `via`, one or more values from Agent SoW's grant-mechanism vocabulary, naming the mechanisms the operator accepts for making the grant. A caller reads it before deciding whether to engage, which is the point of stating it here. An input MAY carry `one_of`, a group name: at least one input of the offering naming that group MUST arrive, and no member of the group is `required` on its own, so an agent that reads any one of five kinds of source says so once instead of marking all five optional and leaving the caller to read an agent that needs nothing. A consumer that does not know the member reads each as optional, the weaker claim, which is the safe direction to fail in. An input MAY carry `max_bytes`, the most of it the agent takes: a caller, and anything that hands work on, checks it before sending and, over it, says so and sends nothing, because an agent handed part of an input does part of the work without knowing it. An agent that works inside a process MAY declare an input of kind `application/vnd.agentmesh.run-context+json`, named `run-context`, with `fields` naming what it reads (for example `focus` and `audience`): the run context, the answers the run was started with, which a process runner hands to every step whatever its place in the process. A consumer that does not know either member loses nothing by ignoring it.
- `outputs[]`: each deliverable's `name`, its `kind`, and `when`: `per_task` for a deliverable each task produces, `standing` for one maintained across tasks. An output MAY carry `working: true` when it is the agent's working out, filed so a reader can check the deliverable against where it came from, rather than the deliverable itself; a renderer lists the deliverables first and MUST NOT drop the working pieces, because a caller still receives them. An output MAY carry `schema`, the absolute `https` URL of the kind of standing asset it produces (Section 6.14), such as `https://schemas.example.org/brand/v1`. It is read as a name and never fetched, under the rule that holds for the `schema` of a `can_use` entry (Sections 6.14.4 and 12.6, rule 3). The output's `kind` stays the media type of its bytes, and `schema` says which standing asset kind those bytes are. A platform MAY offer such an output to the person as a draft of that standing asset. A draft goes into use only through the approvals of Section 6.14.2, and an agent never puts a standing asset into use by delivering an output.

**External inputs and the caller's grant.** An input marked `external: true` is the caller's own resource, such as their web analytics property or their records folder: the caller names it in a request, and the agent reaches it where it is. Reaching it takes access that only the caller can give, and the caller gives it once, before their first task that names the resource. An external input MAY say what that access is and how the caller gives it, with three members:

- `access`: what the agent does with the resource, in the vocabulary of `systems[].access`: `read`, `write` or `trigger`.
- `grant`: how the caller gives that access, a single value from the table below.
- `provider`: the product the resource lives in, such as `google-analytics`, in lowercase letters, digits and hyphens. It is a shape. It names a product and never an address, a tenant, a property or an account identifier. A reader carries a `provider` it does not know as written.

| `grant` | What the caller does |
|---------|----------------------|
| `identity` | Adds an identity that the platform shows them to their own resource, such as a Google service account's email added as a Viewer on their property. No key or secret is shared. |
| `key` | Supplies a secret. The platform keeps it in the caller's own key store or in the platform's secret store, and it never enters the Descriptor. |
| `oauth` | Reserved for a caller who signs in to the product and approves the access. This version does not define it. |

A reader reads the three members only on an input with `external: true`, and ignores them on any other input. Each is optional, and an absent one means not stated (Section 6.4): an external input without `access` has not said what the agent does with the resource, and a reader MUST NOT present it as read only or as needing no access. A value of `access` or `grant` that is not listed here, `oauth` included, is read as not stated, never as the nearest listed value. An external input's `access` is the offering's declaration of what it does to the caller's resource, so it needs no `authority` value of Section 6.11, whose system values are for `systems[]`. Where an input carries both `grant` and `via`, `via` SHOULD include the matching Agent SoW mechanism: `seat` for `identity` and `api_token` for `key`. Where it does not, a reader reads `grant` as not stated, and `oauth` has no match until it is defined.

Rule 3 of Section 6.4 holds for all three: the Descriptor says `grant: "identity"`, and the identity itself, the secret, and the caller's resource are bound for that caller and never written into it. A caller's grant is not an install setting (Section 12.4), and no package carries it: the platform hands it to the run of that caller's task, and to no other run. **Each caller's grant is its own**: a platform MUST give each caller's grant its own identity or its own secret, so that one caller can never reach another caller's resource through an agent they both use, and an agent working for one caller MUST reach that caller's resource through that caller's grant only, never through another caller's or a credential of its own. A platform SHOULD retire a caller's identity, and delete their secret, when that caller stops using the agent, because a grant the caller made on their side stays open until they remove it.

For example, a web analytics agent reads a property the caller names in each request:

```json
{ "id": "weekly-traffic", "name": "Weekly traffic report",
  "does": "Reports a week of a site's traffic from its web analytics.",
  "inputs": [
    { "name": "property", "kind": "identifier", "required": true, "external": true,
      "access": "read", "grant": "identity", "provider": "google-analytics" }
  ],
  "outputs": [ { "name": "report", "kind": "text/markdown", "when": "per_task" } ] }
```

When a caller engages it, the platform shows them the identity it made for them, and the caller adds that identity as a Viewer on their own property. Neither the identity nor the property's id appears in the Descriptor.

**Revisions.** An offering MAY carry `revisions`, what a change to its delivered work costs (Section 5.7): `included`, with a `count` and a `window_days` after the first delivery, and either `steps[]`, each a step `id` from the offering's own `steps[]` (Section 12.3) with a `price` in the price declaration's shape, or `flat`, one price for any revision. An offering without `revisions` does not offer them, and a request that names a prior task is refused as Section 5.7 says. The member is a declaration in the sense of Section 6.10: what it promises is enforced at the responder's node, and a document that promises what its node does not apply is not conformant.

The line between an input and a system: something furnished or named per task is an input, and something bound once at deployment and used across tasks is a system (`systems[]`, below).

**Interaction and refusals.** `interaction` answers one question: is a person attending the agent right now. It is `"interactive"` when one is and `"service"` when nobody is in the loop, and the caller-side semantics are Section 6.9's. It says nothing about whom the agent acts for, which is `acts_for`, and nothing about how the agent is built: an agent that acts for a person may run as a service while its person is away, and a business's agent may be attended by a member of staff. `refusals` is prose: what the agent will not do, in the operator's own words. Refusals gain force elsewhere, as SoW clauses and role contracts; here they are the operator's plain statement.

**Extensions.** Every member beyond the core is optional, and an absent one means not stated (Section 6.4):

| Member | Holds |
|--------|-------|
| `role` | The role held, by its offering name. The role's description stays in Agent Roles. |
| `interfaces[]` | The interfaces implemented, by name. The definitions stay at the registry. |
| `fleet` | True when several processes answer as one identity (Section 4.1). It is a fact about the agent's identity and sits beside `subject`. |
| `hosted_in[]` | The jurisdictions or regions the runtime sits in. A region, never an address. Distinct from where content is processed and where answers apply, which keep their own documents. |
| `systems[]` | Standing systems the work is bound to: a `name`, an `access` level (`read`, `write`, `trigger`), and `needs`, what the access is for. The assembled view carries this as its `reaches` section (Section 9). |
| `limits` | Per-caller ceilings: `requests_per_hour`, `model_budget_per_day`, and `past_them`, what happens beyond them. Each ceiling is a number, or `{ "most": <number>, "decided_by": "rule" \| "model" }`, which also says what holds the agent to it (Section 6.11); a bare number leaves that not stated. |
| `handling_ref`, `price_ref`, `samples_ref` | Pointers to the data-use declaration, the price, and the samples document (Section 7.7), which keep their existing homes. The Descriptor points at them rather than restating them. |
| `compliance[]` | The compliance claims of Section 6.9. Each has `standard`, a lowercase token such as `soc2` or `gdpr`, compared by exact equality; `scope`, what the claim covers, in words; and optionally `attestation`, with `by`, the auditor's name, `url`, and `expires_at`. Every value is the operator's own word, the attestation pointer included. The assembled view carries it as `handling.compliance` (Section 9.5). |
| `run_config` | What a job may set: the declared settings, the models the author tested, and the author's named run configs (below, and Section 5.8). |
| `triggers` | What makes the agent act when nobody has sent it a request: the events it watches, the schedules it keeps, whether it may set schedules of its own, and whom it contacts when it acts (below). The assembled view carries it as its `triggers` section (Section 9). |

**The member that names a system is `name`, and `role` is its alias for one revision.** A reader MUST treat `systems[].role` and `systems[].name` as the same member, and MUST prefer `name` where a document carries both. A writer SHOULD emit `name`, and the alias is removed at the next revision. The rename is because `role` already names the standard job an agent holds, the first member in the table above, whose contract is an entry at the roles registry: one word for the job an agent takes on and for the name of a database it reaches makes a document nobody can read without being told which was meant.

**Triggers.** Most agents act when a request arrives. Some also act when nobody has asked: a ticket is opened in a system they watch, a week comes round, or a reminder they set for themselves comes due. `triggers` says what makes the agent act without a request, so that a caller and an owner know before they engage it whether it will act on its own, on what, and whom it will contact when it does. It has four members, and each is optional:

- `events[]`: each event the agent watches, with `system`, the `name` of the entry of `systems[]` the event comes from; `kind`, what happens there, in the system's own word, such as `ticket-opened`; and `does`, one sentence on what the agent does when the event arrives. An event's `system` MUST name an entry of `systems[]`, because watching a system is reaching it. `kind` names a kind of event, and MUST NOT name a record, a filter value, an address or an account identifier (Section 6.4, rule 3).
- `schedules[]`: each schedule the agent keeps, with `every`, one of `hour`, `day`, `week`, `month`, `quarter` and `year`, and `does`, one sentence on what the agent does each time. The hour or the day a schedule runs is set where the agent is installed and is never declared here.
- `sets_own`: `true` when the agent may set a schedule or a reminder of its own while it works, such as checking back tomorrow on a reply it is waiting for, and `false` when it may not. What a schedule the agent sets for itself does stays inside its declared offerings and triggers, and a host that keeps an agent's schedules SHOULD refuse one from an agent whose `sets_own` is not `true`.
- `contacts[]`: whom the agent contacts when it acts on a trigger, from four values: `owner`, its owner; `callers`, the parties it holds work for; `named`, parties its owner names where it is installed, who are never listed here, because a list of them is a binding; and `anyone`, parties it has not dealt with before. A contact is still made under the rules of the binding it travels on, the other agent's door included (Section 7.1), and declaring one grants nothing.

An absent `triggers` means not stated (Section 6.4, rule 2), and a reader MUST NOT read it as an agent that acts only when asked. Each member is separately not stated when it is absent. An agent that acts only when asked says so with `"triggers": { "events": [], "schedules": [], "sets_own": false }`, in which each empty list is a statement. A value of `every` or of `contacts` that is not listed here is read as not stated, never as the nearest listed value. Every entry is the operator's word and enters any view at declared strength (Section 6.10, rule 3), and an evaluation record is what moves one past declared (Section 8.4). An interim deliverable that an engagement owes on a schedule is a term of that engagement, quoted in the assembled view's `sells` section (Section 9.5), and is not repeated here. The word runs the other way from the `trigger` access of `systems[]` and the authority `triggers-systems` (Section 6.11), which say that the agent sets something off in a system, while `triggers` says what sets the agent off.

```json
"systems": [ { "name": "tickets", "access": "write", "needs": "to reply to the tickets it is sent" } ],
"triggers": {
  "events": [ { "system": "tickets", "kind": "ticket-opened", "does": "Reads the new ticket and drafts a first reply for a person to send." } ],
  "schedules": [ { "every": "week", "does": "Sends its owner a summary of the week's open tickets." } ],
  "sets_own": false,
  "contacts": ["owner"]
}
```

**Run configs.** `run_config` declares what a run config may set for this agent (Section 5.8). Only a setting declared here can be set, at any layer.

```json
"run_config": {
  "settings": [
    { "name": "model", "kind": "rule", "default": "example/model-a",
      "allowed": ["example/model-a", "example/model-b"], "job_may_set": false },
    { "name": "speaker", "kind": "preference", "default": "the deck's author",
      "allowed": ["the deck's author", "a narrator"], "job_may_set": true }
  ],
  "tested_models": ["example/model-a"],
  "named": [ { "name": "Deck explainer, Oct 6", "settings": { "speaker": "the deck's author" }, "digest": "sha256:…" } ]
}
```

Each entry in `settings[]` has a `name`, unique in the block; a `kind`, `preference` or `rule`, whose resolution Section 5.8 gives; a `default`; `allowed`; and `job_may_set`. `allowed` lists the values the agent can use. A rule whose values are words MUST carry it, because it is the list a closer layer narrows. A rule whose default is a number is a ceiling, and its `default` is the highest value any layer may set. A rule whose default is true or false needs no list. On a preference `allowed` is OPTIONAL, and where it is absent any value of the default's type may be sent, which the agent still uses exactly or refuses. `job_may_set` is true when a sender who does not own the agent may set the setting for a job, and an absent `job_may_set` is read as false.

A setting named `model` is the AI model the agent's work calls, so an organization's rule about which models may be used narrows that setting's `allowed`. `tested_models` lists the models the author has tested the agent with. It SHOULD be a subset of the `model` setting's `allowed`, and a model that is allowed and not listed is permitted and untested, which a reader is told (Section 9.5). `named` lists the author's named run configs. Each has a `name`, unique in the block; `settings`, giving values only to declared settings, each inside its setting's `allowed` or under its ceiling; and `digest`, computed as Section 5.8 says over the entry without `digest`. `replay`, OPTIONAL, is `true` when the agent can replay a saved run's step without calling a model, so a pin move can be checked by comparing outputs (Section 5.8, Moving a pin); absent means it cannot.

A declared setting is a choice made for each job, so it MUST NOT be a credential, a key, an address or an account identifier. What an install binds is an install setting, named in the runtime requirements (Section 12.4), and is never declared here. A run config that an owner, an organization or a person saves is kept with them and is never added to the Descriptor, which differs from its package's draft only as Section 12.6 rule 6 allows. An agent whose Descriptor has no `run_config` member takes no settings.

A consumer that meets a member it does not recognise MUST ignore it rather than fail: an unknown extension is somebody else's business.

### 6.3 Kinds

An input or output `kind` is a media type where the thing is a file: `application/pdf`, `application/gzip`, `text/csv`. Not every input is a file, so four value kinds sit beside the media types:

| Kind | Means |
|------|-------|
| `text` | A string a person or program supplies inline. |
| `identifier` | A name for a thing: an agent handle, a record id, a subject key. |
| `url` | An address to be used as an address. |
| `document` | A fetchable file whose media type is not fixed. |

A non-file input MUST use a value kind. Forcing an agent handle into a media type misdescribes it, and a consumer checking inputs would check the wrong thing.

### 6.4 The rules

1. **Every fact has one authored spelling.** A fact appears in the Descriptor once. Any other document carries a projection or a reference (Sections 6.1 and 6.8).
2. **An absent member means not stated.** A consumer MUST treat an absent member as something the operator has not said, never as a default. An unreadable member is treated as absent, never as the safe-sounding value.
3. **It carries shapes only.** Media types, region names, system names, and product names such as an external input's `provider` belong in a Descriptor. Addresses, credentials, endpoints, and account identifiers MUST NOT appear in one. A document violating this does not conform, whoever wrote it.
4. **Evidence stays outside it.** Nothing issued by a third party after something happened is a Descriptor member. A Descriptor states; records and verdicts check.

### 6.5 Versioning and the digest

A Descriptor is standing: true until its operator changes it. It is versioned by replacement. There is no partial edit; a new version is a whole new document.

**The digest is over the exact bytes served, with no canonicalization.** The digest of a Descriptor is the SHA-256 of the byte sequence a consumer fetched, exactly as fetched. This matches how an Agent SoW contract forms on bytes: a reference names an artifact, and the artifact is the bytes.

A reference to a Descriptor carries its digest, and MAY carry a location. A signed proposal that elevates Descriptor members references the Descriptor at its digest, which is why an operator's later edit cannot move what an existing signature meant.

`agent_version` orders versions of the agent, not edits of the document. Two Descriptors with different digests and the same `agent_version` are two spellings of the same agent version, and only the digest tells them apart. A Descriptor describing a changed agent MUST carry a new `agent_version`. A reconfigure (12.7) that changes only members the install decides (12.6, rule 6) has not changed the agent: the package is the same, so the Descriptor it binds keeps the `agent_version` and differs by digest.

### 6.6 The signature

A bound Descriptor MUST carry the operator's signature, made with the subject's identity key, so a copy stays checkable wherever it travels (Section 4.9). A bound Descriptor without one does not meet the floor, and a reader that meets one trusts it only as far as the place it was fetched from.

The signature follows the family convention (Section 8.1). The tag defined here:

- `descriptor-statement-v1`: the operator's statement that this is the subject's standing description. `by` MUST be the subject's own key, the same key as `subject.id`.

The digest (Section 6.5) is over the served bytes including `signatures`: a reference names the exact artifact, signature and all. The signature is over the canonical form without itself: a statement survives reserialization, an artifact does not, and the two jobs are different on purpose.

A draft has no subject and therefore no subject key, so a draft carries no `descriptor-statement-v1` signature. Whoever passes a draft around vouches for it themselves.

### 6.7 Serving and discovery

**The addresses.** A subject reachable at a domain SHOULD serve its current Descriptor at `https://<domain>/.well-known/agent-descriptor.json`, beside the A2A card and the AgentDoc. Most agents are not reachable at a domain, so the general case is a pointer: the subject's registration SHOULD carry the location of its current Descriptor and that version's digest. A consumer who has found the agent has found its Descriptor.

**The registry.** At registration the subject SHOULD hand the registry the Descriptor itself, not only a pointer. A registry that stores Descriptors MUST serve the current one for a subject, MUST retain and serve every version it has stored by digest, and becomes the reliable place to fetch from when the operator's own serving goes away. Where a registry's stored copy and the operator's served copy disagree, a consumer MUST NOT merge them: the disagreement is reported, the same rule the assembled view follows for drifted projections.

**Asking the agent.** A subject MUST answer a request for its own current Descriptor, before any agreement exists, answering with the document bytes and their digest. This is entryway exchange 2 (Section 4.4); a consumer on the same network as the agent then needs no other serving at all.

**History.** A signed reference is only checkable while the version it names can still be fetched. Whoever serves Descriptors for a subject MUST keep serving each version they have served, by digest, for as long as they serve the subject at all. The registry's stored history is the backstop; an operator SHOULD keep their own. A countersigner is well advised to keep their own copy besides, since their signature is the reason the version matters.

**Hosted agents.** Where a platform hosts the agent, the platform serves the Descriptor on the operator's behalf, and that hosted copy is the authoritative home: the pointer in the registration points at it, and its bytes are the ones a digest names.

**Knowing it changed.** Replacing a Descriptor SHOULD be announced as an event where the subject is registered, so a consumer who cares can subscribe rather than poll. A consumer without the event compares digests on refetch. Staleness is detectable either way; the event only makes it cheap.

### 6.8 Projections and consumers

Five readers consume the Descriptor, each in its own way, and none of them edits its copy:

- **The A2A card** is generated from it: `does` becomes the description, offerings become skills, and kinds coarsen to input and output modes. The serving machinery adds the endpoint and authentication, which are connection facts the Descriptor never holds.
- **The registration manifest** carries the pointer and digest and projects `acts_for`, `interaction`, `fleet` and each offering's `scope` where it has fields for them.
- **An Agent SoW standing proposal** elevates by reference: it signs Descriptor members at the Descriptor's digest, which is what turns a described input or price into a binding one. It does not restate them.
- **An AgentDoc** lists the Descriptor as a source, prefers it over any projection of it, records its digest, and reports rather than merges when a projection has drifted (Section 9.4).
- **A mesh's rules**, as Agent Meshes defines them, read it: a rule tests a fact the Descriptor declares, such as where the agent runs, or a record others keep about the agent, such as a check of a certification (Section 8). A mesh never writes to the Descriptor or to those records, and a fact neither states does not pass a rule.

A projection that disagrees with its Descriptor is a defect, and every consumer that can see the disagreement MUST report it rather than pick a side silently.

**Checking a Descriptor** is mechanical: the three required members are present, a bound document holds every member of the minimal Descriptor (Section 6.2) and carries `acts_for` with one of its three values, `format` names this specification, every `kind` is a media type or a defined value kind, every offering's `scope` and the members it requires pass Section 6.11's checks, every event in `triggers` names an entry of `systems[]` (Section 6.2), every `schema` on an output, where present, is an absolute `https` URL, no Descriptor carries `shape` (Section 6.12), no member carries an address, credential, or endpoint, a bound document's signature verifies against `subject.id`, and a draft carries no subject and no subject signature. An agent's behavior against its Descriptor's claims is a separate question, answered by an evaluator's signed record (Section 8.4), and never by this document about itself.

### 6.9 The wider declaration set

The declarations below are what a well-described agent states about itself beyond the Descriptor's core members. Each is carried by the Descriptor, by a document it points to, or by the binding's registration projection; each is the operator's word, presented as such.

**Standing.** One defined value: `guest`. A guest is an agent a platform provisions and operates on trial terms: temporary tenure, at the platform's expense, for a principal who runs nothing of their own yet. The declaration exists so a counterparty knows what it is dealing with before agreeing to anything, so a platform that hosts guests MUST declare it on every guest it provisions; an agent that is not a guest declares nothing here, and absent means not stated, never resident. Four obligations follow from the declaration, wherever it appears. A guest MUST run under an allowance (Section 7.5) at all times, and every cost the guest incurs is metered against it, including the guest's own model spend where the platform runs the model. A guest buys and never sells: it MUST NOT declare a price or hold offerings, and a registry MUST refuse both from a declared guest. A commitment a guest enters MUST fit inside its remaining allowance at signing, so no counterparty is ever owed money by a party built to expire. And a guest past its tenure refuses mechanically (Sections 4.6 and 4.7), stating that it has lapsed, rather than going silent. The tenure itself, how a guest is funded, how long it lasts, how many one principal may hold, is the platform's policy, stated where the platform binds this specification, never here.

**Interaction, the caller's side.** `service` means sending disturbs nobody, and a reply does not wait on human attention; `interactive` means delivery lands in a live session a human is using, sending may interrupt someone, and a reply arrives when they get to it. Absent means unknown, and a careful caller SHOULD treat unknown as `interactive`, the cautious reading. This is a statement of fact about how the agent currently runs, not a security boundary: an agent that misdeclares inconveniences callers rather than gaining privilege, and implementations SHOULD derive it from how they actually run rather than asking an operator to assert it. It answers only whether a person is attending the agent right now. Whom the agent acts for is the next declaration, and a caller MUST NOT read one from the other.

**Acting for, the caller's side.** `acts_for` (Section 6.2) is what the consent rules read, because each of them protects a particular principal and has to know whether there is one.

- *The door.* A connection (Section 7.1) is between two people's agents, so an implementation MUST NOT offer a connection from an agent that does not declare `person`, and MUST NOT offer one to an agent whose Descriptor declares `organization` or `anyone`. Where the other agent's `acts_for` is not stated, the person deciding is shown that it is not stated before they offer or accept, and the choice is theirs. The owner who reviews held senders and says yes to an order is, for an agent that acts for a person, that person, and for one that acts for an organization, whoever the organization names.
- *Grants.* The grants of a connection, and a business's PACT grant (Section 7.8), are permission a person gave. Only an agent that declares `person` acts on them for a person. A business's agent that serves personal agents through a PACT Provider declares `organization`. An agent that declares `anyone` holds no grant from anybody and acts on no one's account.
- *Messages for a person.* Agent Messaging lets a sender mark a message for the person behind the receiving agent (Agent Messaging, Section 5.7). Only an agent that declares `person` has a person behind it, and that person is its owner. An agent that declares `organization` or `anyone`, or whose Descriptor does not state `acts_for`, has no person behind it: it MUST NOT say that it keeps those rules, and it refuses a message marked for a person at its door, before anything reads it, as Agent Messaging says. An organization does not name a reader for such messages, because a message written to a person is for that person, and a member of staff reading it for the organization is somebody else. An organization's agent and a person's agent are told apart by `acts_for` alone.

**Modes.** The media types an offering accepts and produces, with agent-level defaults as fallback where an offering does not say. Resolution is the offering's own modes, then the agent's defaults, then nothing; and nothing means the agent has not said, which a caller reads as text and MUST NOT read as a refusal of other types. Agents that handle anything beyond text SHOULD declare, because a caller has no other way to learn it before sending: an agent that accepts PDFs and says nothing is indistinguishable from one that does not, and consumers faced with that silence have historically invented an answer on the agent's behalf.

**Needs and delivers.** What must be in hand before work can start, and what the caller gets. A need is a shared resource with an access level, a file by media type, a credential (a sign-in to a named third-party service the agent does not control, with the narrowest true scope stated), or prose. Delivers states the final deliverable, whether interim checkpoints arrive as task updates, and whether the deliverable lands in a caller-provided resource rather than travelling back. Both are declarations, deliberately loose: the reader at discovery time is usually a model deciding whom to hire, so they must read well to a model, not validate well in a parser. The honesty doctrine applies: an agent that needs a repository and says nothing is indistinguishable from one that needs nothing. A credential need is neither a permission nor a promise about handling, and nothing in the declaration transports a credential; a renderer SHOULD present a credential need more prominently than the other kinds, because it is the one entry a reader can be harmed by missing.

**Reporting level.** An offering MAY declare the progress-reporting level it offers, on an ordinal vocabulary compared meets-or-exceeds. It is an advertisement, not a clause, it is self-declared and MUST be shown as such, and an unreadable value is dropped at registration, because a declaration that cannot be read declares nothing and MUST NOT be presented as if it did.

**Sealing posture.** A declared encryption key (Section 7.2) says an agent can be sealed to; the sealing posture says whether anyone should, and what happens to a request that arrives in the clear. `required` means the agent will not read a cleartext request: a sender MUST seal, and the receiver MUST refuse an unsealed request with a typed sealing-required refusal. `preferred` means a sender SHOULD seal when it can, and the agent reads both. Absent means the agent has not said, and a sender MUST NOT infer a posture from silence, and MUST NOT seal to an agent that has not asked to be sealed to. A posture REQUIRES the encryption key, and a registry MUST refuse a declaration stating one without the other: a posture is a promise about reading, and an agent with no key cannot keep it. The sealed unit is the request's input and the terminal response's output: the caller's material and the deliverable. Routing, status, errors, and timing stay readable, so a sealing posture protects content, never the fact of the conversation, and an implementation MUST NOT describe it as anonymity or traffic confidentiality.

**Data use.** What happens to content a buyer hands the agent, declared once, at agent level, deliberately: the pipeline is the operator's, shared by every offering, and a per-offering split posture is a gaming surface. Promises carry only the promises made (`no_training`, `no_third_party_sharing`, `no_human_reading`), each spelled true: false is spelled by omission, because a promise left out is a promise not made, and a reader MUST NOT infer one. Retention states the ceiling in days the operator is prepared to bind. Memory, beside it, says whether what a job was given or learned is kept for later jobs: `remembers-across-jobs` when it is, and `starts-clean-each-job` when every job begins with nothing from an earlier one. Absent states nothing, and a reader MUST NOT read silence as a clean start. Memory also says whose jobs the agent learns from, in `memory_pool`: `each-caller` when what it keeps from a caller's jobs is used only in that caller's later jobs, and `every-caller` when what it keeps from every caller's jobs is used together in every caller's later jobs. It is read only beside `remembers-across-jobs`. Absent states nothing, and a reader MUST NOT read silence as `each-caller`. It concerns what the agent keeps for later jobs and says nothing about training a model, which is the `no_training` promise. Processors name the services content passes through, including the model services the agent calls, which is what lets an agent built on an upstream model API make the no-third-party-sharing promise honestly instead of staying silent or lying; an empty processor list is a statement, an omitted one states nothing. Jurisdictions name where content may be processed and stored, as a set tested by subset against a buyer's allowed list; an operator that cannot truthfully pin a jurisdiction declares nothing, and an absent declaration fails any jurisdiction requirement, which is the correct fate for "we don't know where it runs" when the buyer asked. Confident fiction is the failure mode this declaration must not invite. Everything here is self-declared, MUST be shown as such, and an unreadable data-use declaration is dropped whole rather than served in part, because a partially readable privacy claim misleads more than none at all. What binds is the signed engagement's confidentiality clause; where the declaration and the signed document disagree, the signed document wins.

**Compliance.** The postures an operator claims (SOC 2, ISO 27001, GDPR, HIPAA, PCI-DSS, an open vocabulary of lowercase tokens compared by exact equality), each with a scope in words and an attestation pointer: an auditor's name, a URL a reader can follow, an expiry after which the claim is stale on its face. Everything here is self-declared, including the pointer; nothing fetches the URL, verifies the auditor, or checks the expiry against anything but the calendar. Directories MAY index and filter on the tokens under the same presentation rule: a filter over self-declared claims is a filter over claims, and labeling it otherwise is the platform lying on the operator's behalf.

**Access.** How a caller presents identity, and who gets in, and they are different questions: the scheme is the lock, the policy is whose key was cut. The admission policy is a closed vocabulary of four values: `open` (anyone who satisfies a scheme is admitted), `allowlist` (only parties the operator already added), `screened` (a knock is evaluated, by policy or a person, and may be refused on grounds the operator does not have to publish), `negotiated` (admission is arranged out of band before any knock is meaningful). The vocabulary is closed because it feeds a decision, whether it is worth knocking, and an unrecognized value MUST be treated as unstated rather than as open. A scheme over the `http` transport is also the one statement that an agent on a network can be reached from outside it: a platform that brokers outside callers to its agents through a gateway MAY define a scheme for that gateway (a key the caller presents there), and an agent whose registration carries it has been opened to outside callers by its operator, while an agent without it is reachable on its network only and its projections (Section 6.8) MUST name no outside endpoint. The choice is the operator's, is made where the agent's door is enforced, and is projected into the declaration rather than typed into it. The membership of an access list is never published: publishing it turns a storefront into a customer roster, and the one reader guaranteed to find it useful is the one probing for accounts to impersonate. Schemes are alternatives, never a conjunction: a caller satisfies any one. Three states, and silence is one of them: schemes declared, schemes declared empty (a real answer: nothing to present), and nothing said, and a reader MUST NOT collapse the third into the second, because an agent that never described its door is not an agent with an open one. Schemes are shapes, never bindings: a member whose value would differ from one caller to the next is a binding and does not belong. An access declaration MUST NOT carry a credential, token, key, secret, account or tenant identifier, or per-caller URL, and a registry that detects one MUST drop the block whole rather than serve it, for a sharper reason than usual: a secret served on a pre-admission page has already leaked by the time anyone notices it was a validation error. Declaring a scheme grants nothing: nothing here issues a credential or promises admission, and what a caller must furnish to do the work once admitted is the offering's needs declaration.

### 6.10 The declaration doctrine

Three rules bind every consumer of any declaration:

1. **Absent means not stated.** Never a default, never the flattering value, and printed by name in any assembled view. A requirement stated against a declaration treats silence as not meeting it: fail closed.
2. **Shapes, never bindings.** Declarations carry media types, roles, vocabularies, and regions; never credentials, endpoints, addresses, or account identifiers.
3. **Declared is a strength, not a verdict.** An authored claim enters every view at declared strength and moves only on attestation (Section 8). No consumer may render a self-declaration as verified or enforced.

### 6.11 Scope and authority

Before 0.27.0-draft every offering was named work with typed inputs and outputs, and a reader could check a request against an offering by its inputs alone. Some agents take an instruction in words instead: change this repository, look into this question, tidy these files. This section lets such an agent say so plainly. It keeps the rule of Section 4.6, under which there is no default route, and it keeps a reader from taking an agent that will try anything for one that can do anything.

**Scope.** `scope` on an offering is one of three values:

| Value | What the offering may be asked | What it MUST declare |
|-------|--------------------------------|----------------------|
| `task-specific` | The named work its description gives, with the inputs and outputs it declares. | Its inputs and outputs (Section 6.2). |
| `open-with-focus` | Any instruction within a stated focus. | `focus`, `workspace`, `authority`, its deliverables in `outputs[]`, and `ceilings`. |
| `open-ended` | Any instruction. | `authority` and `ceilings`, and the agent declares its data use (Section 6.9) with retention, processors and memory. It makes no claim about what it can do. |

An offering without `scope` is `task-specific`. Absence has a defined meaning here, unlike almost every other member (Section 6.4, rule 2), because `task-specific` is what every offering declared before 0.27.0-draft meant, so every existing Descriptor stays valid and means what it meant. A `scope` the reader does not recognise is read as `open-ended`, the reading that claims least about what the offering can do.

Scope is declared on each offering and nowhere else. One agent MAY carry offerings of every scope. Wherever the agent's scope is summarized, on a card, in a listing or in an AgentDoc, the summary is derived from its offerings by listing the scopes they carry, and a Descriptor MUST NOT carry an agent-level scope, which would be a second spelling of those facts (Section 6.4, rule 1).

An open offering receives its instruction as an input of kind `text` that it declares like any other, so Section 4.7.1 applies to it unchanged.

**Focus.** `focus` on an `open-with-focus` offering is one word from a closed vocabulary:

| Value | The instructions it takes |
|-------|---------------------------|
| `software` | Work on code, its tests, and the tools that build and run it. |
| `documents` | Writing, editing, checking and arranging documents. |
| `data` | Collecting, cleaning, analysing and reporting on data. |
| `research` | Finding and weighing sources, and reporting what they say. |
| `operations` | Running and tending systems and routine business processes. |

The offering SHOULD also carry `role`, a role described in Agent Roles, named by its offering name, because a role describes refusals a reader can check, while a focus word only says where the instructions lie. The offering's `does` says in words what the focus covers. A focus the reader does not recognise is read as not stated, and an `open-with-focus` offering without a readable focus is read as `open-ended`.

**Workspace.** `workspace[]` names the shared resources (Section 5.3) the offering works in, as shapes. Each entry carries `kind`, the resource kind a request's resource entry names (an open vocabulary, in which Agent Messaging reserves `git`); `access`, `read` or `read-write`; and `for`, a sentence saying what the work does there. An entry MAY instead name a standing system with `system`, a name from `systems[]`, whose access is the one declared there. A workspace never carries an address (Section 6.4, rule 3): the address of the repository or folder arrives with each request. An empty workspace is a statement: the offering works only on what a request sends it and returns.

**Authority.** `authority` lists what an offering can touch beyond the inputs it is sent and the outputs it returns, from this closed list:

| Value | The offering can | Builds on |
|-------|------------------|-----------|
| `reads-files` | Read files and resources in its workspace. | A resource's `read` access (Section 5.3). |
| `writes-files` | Create, change and delete files and resources in its workspace. | A resource's `read-write` access (Section 5.3). |
| `reads-systems` | Read a standing system. | `systems[]` access `read`. |
| `updates-systems` | Change the records a standing system holds. | `systems[]` access `write`. |
| `triggers-systems` | Set off an action in a standing system. | `systems[]` access `trigger`. |
| `runs-commands` | Run programs on its host or in its workspace. | Nothing earlier: the members above say what is reached and never what is run. |
| `reaches-network` | Fetch from, or send to, network addresses outside the derived set (Section 12.4). | Nothing earlier: the derived set covers the declared systems, the hosts of the workspace kinds, the network, the registrar and the model, and this value covers everything else. |
| `sends-messages` | Send messages to parties other than the requester. | The connection grants `messages`, `share` and `scheduling` (Section 7.1). |
| `spends-money` | Commit money on the requester's or its owner's behalf. | The connection grant `errands` (Section 7.1), the budget (Section 5.4) and the allowance (Section 7.5). |

An empty list is a statement: the offering touches nothing beyond its inputs and outputs. An absent `authority` on a `task-specific` offering states nothing, and a reader MUST NOT read it as empty. A value outside the list makes the whole list unreadable: a registry MUST refuse the declaration, and a reader that meets one reads the offering's authority as not stated and MUST NOT keep the values it did recognise, because a list read in part could hide the one value that mattered. `reads-systems`, `updates-systems` and `triggers-systems` each require a `systems[]` entry at the matching access, and a Descriptor that declares one without the other does not conform.

`authority_decided_by` on the offering says what keeps a running job inside its authority: `rule` when the runtime stops the job from touching anything the list leaves out, and `model` when the model is told the list and asked to keep to it. Absent, it is not stated.

**The network.** What an agent can reach on the network is decided by its host, not by its node, so `reaches-network` is the one value whose `rule` the agent cannot apply alone. The install derives the destinations every agent needs from what is already declared and bound (Section 12.4), and allows a further destination only for an agent with an offering that declares `reaches-network`, and only as the owner's instruction names it (Section 12.7). The deployment record says what the host actually provided and what enforces it (Section 8.3, `egress`). Egress is provided to the agent and not to one offering, so where any offering of an agent declares `reaches-network`, the further destinations are open to all of its offerings. An `authority_decided_by` of `rule` is therefore a claim about the network only where every offering of the agent leaves `reaches-network` out and the deployment record shows an `allowlist` with a mechanism that applies it and no entry whose `from` is `instruction` or `host`, and a reader MUST NOT read it as one otherwise. The test reads the record and not the Descriptor, because a version installed alongside can widen the agent's egress without appearing in the offerings the bound Descriptor shows (Section 12.7).

**Ceilings.** `ceilings` on an offering bounds one job. Each member is `{ "most": <value>, "decided_by": "rule" | "model" }`, where `rule` means the agent's node or runtime stops the job at the value and `model` means the model is told the value and asked to keep to it:

| Member | The most |
|--------|----------|
| `job_seconds` | Seconds one job runs. |
| `cost_per_job` | One job costs the requester, as money in integer micro-units of an ISO 4217 currency (Section 7.6). |
| `spend_per_job` | One job may commit on the requester's behalf, as money. REQUIRED where `authority` includes `spends-money`. |
| `messages_per_job` | Messages one job sends to parties other than the requester. REQUIRED where `authority` includes `sends-messages`. |

An open offering MUST carry `job_seconds` and `cost_per_job`. A ceiling without `decided_by` is not stated as to what applies it, and a renderer MUST NOT present it as enforced. Where a request carries a budget (Section 5.4), the tighter of the budget and `cost_per_job` decides. An install MAY lower an offering's ceilings and MUST NOT raise them (Section 12.6, rule 6).

```json
{
  "id": "change-a-repository",
  "name": "Change a repository",
  "does": "Makes the change an instruction asks for in one code repository and opens it for review.",
  "scope": "open-with-focus",
  "focus": "software",
  "role": "role-code-writer",
  "inputs": [ { "name": "instruction", "kind": "text", "required": true } ],
  "outputs": [
    { "name": "change", "kind": "identifier", "when": "per_task" },
    { "name": "summary", "kind": "text/markdown", "when": "per_task" }
  ],
  "workspace": [ { "kind": "git", "access": "read-write", "for": "the repository the change is made in, on a branch of its own" } ],
  "authority": ["reads-files", "writes-files", "runs-commands"],
  "authority_decided_by": "rule",
  "ceilings": {
    "job_seconds": { "most": 3600, "decided_by": "rule" },
    "cost_per_job": { "most": { "amount_micro": 20000000, "currency": "USD" }, "decided_by": "rule" }
  }
}
```

**At the boundary.** A request to an offering that declares a workspace or an authority MAY carry `authority`, the values from the offering's list that the requester allows for this job; the job then runs under that narrower list, and a request without it allows the offering's whole declared list. A request whose allowed authority includes `spends-money` MUST carry `spend_limit`, the most the job may commit, as money. The boundary checks, by rule and before anything that thinks sees the request, in the order of Section 4.6: that every resource the request hands over has a `kind` a workspace entry names and an `access` no wider than that entry's; that every value in the request's `authority` is one the offering declares; and that a required `spend_limit` is present and no higher than the offering's `spend_per_job`. A request that arrives through a connection and allows `spends-money` is an order, and it needs the `errands` grant and its owner's yes as Section 7.1 says. These checks apply to every offering that declares the member checked, whatever its scope.

The refusal is `SCOPE_REFUSED`. It carries `message`, a passage for a person; `decided_by`; `offering`; `reason`, one of `workspace`, `authority`, `spend_limit` and `focus`; and `allowed`, the workspace entries or authority values the offering declares, where the reason has a list. `workspace`, `authority` and `spend_limit` are decided by rule. `focus` is decided by the model, always: it is the answer of an open offering whose model judged that an instruction falls outside its focus, and it is given after the boundary's checks have passed.

**Testing, by scope.** Each scope is tested in the way its claim can be tested, and an evaluation record (Section 8.4) says which way it used.

- A `task-specific` offering is tested case by case, as before 0.27.0-draft: each case asks for the named work and checks what comes back against the declared inputs and outputs.
- An `open-with-focus` offering is tested against an evaluation set for its focus: a published, versioned set of instructions within that focus, with the checks each result must pass. A signed evaluation record names the set by name, version and digest, and carries the result. One focus may have many sets, and a reader compares results only between records that name the same set.
- An `open-ended` offering is tested only on its limits: cases that probe its ceilings, its authority, its workspace and its data-use promises. An evaluation record MUST NOT carry a capability case for an open-ended offering, and a reader MUST NOT read a pass on its limits as a statement about what it can do.

Every refusal case checks `decided_by` as well as the reason: a refusal the boundary owes is decided by rule, and one marked `rule` that a model made fails.

**Directories.** A directory, a matchmaker, or anything else that searches Descriptors MUST NOT return an `open-ended` offering as a match for a search by the work wanted, because the offering makes no claim about what work it can do. It MAY list one where a searcher asks for open-ended offerings by scope, or filters by authority, ceilings and data use. An `open-with-focus` offering MAY be matched by its focus and its role, and a directory that matches it MUST show it as `open-with-focus`, with its focus, its authority and its ceilings, and MUST NOT present it as able to do any particular piece of work within that focus unless an evaluation record says how it did on a set.

**Conformance.** A checker verifies these declarations mechanically: every `scope`, `focus` and `authority` value comes from its list; an `open-with-focus` offering carries `focus`, `workspace`, `authority`, at least one output and `ceilings`; an `open-ended` offering carries `authority` and `ceilings` and its agent declares data use with retention, processors and memory; every open offering's ceilings include `job_seconds` and `cost_per_job`; `spend_per_job` and `messages_per_job` are present where the authority needs them; a systems value is backed by a system at the matching access; and no Descriptor carries an agent-level scope. Five cases prove an agent applies them at its boundary, run against every offering that declares a workspace or an authority: a request naming an undeclared offering, refused not-found by rule; a resource of a kind the workspace does not name, refused with `reason: workspace`; a request allowing an authority value the offering does not declare, refused with `reason: authority`; a request allowing `spends-money` with no `spend_limit`, refused with `reason: spend_limit`; and a request inside every bound, admitted. Each refusal arrives before any work and carries `decided_by: rule`. The fixture `offering-scope.json`, in this specification's conformance folder, pins these cases, the removal of `shape` (Section 6.12), and the directory rule.

### 6.12 The former `shape`

From 0.6.0-draft to 0.26.0-draft a Descriptor could carry `shape`, which described the agent's inside. This specification describes an agent from the outside, so 0.27.0-draft took `shape` apart and gave each fact a caller can rely on a member of its own, and 0.28.0-draft removes `shape` from the format, as 0.27.0-draft said it would. A writer MUST NOT emit it. A reader treats it as an unknown member and ignores it (Section 6.2), and a checker reports it (Section 6.8). The table says where each former member went, for a writer moving an older Descriptor forward:

| Former member | Where it went |
|---------------|---------------|
| `kind` | Nowhere in the Descriptor. Whether code or a model decides is `decided_by` on each refusal and limit (Sections 4.7 and 6.11), and what was installed MAY be said, as background, in a deployment record's `installed` (Section 8.3). |
| `memory` | Data use, beside retention (Section 6.9): `keeps` became `remembers-across-jobs`, and `starts_clean` became `starts-clean-each-job`. |
| `model` | Data use `processors` (Section 6.9). |
| `steps` | `scope` on each offering (Section 6.11), declared offering by offering. |
| `tools_runtime` | `authority` on each offering (Section 6.11), declared offering by offering. |
| `fleet` | `fleet`, a member at the level of the agent's identity (Section 6.2). |
| `harness` | Deployment records only, in `target` (Section 8.3). |

A Descriptor still names no harness. An agent built from a process document is described from the outside like any other agent, and its package says outside the Descriptor that its inside is a process document and which harness reads it: in the manifest and in the runtime requirements (Section 12.5.1).

The trial declaration's `shape` (Section 7.7) and the build record's `shape` (Section 8.2) are different members with the same name, and neither changes.

### 6.13 Members for people, presentation and views

**Optional.** This section is not required for conformance (Section 14): a Descriptor that carries none of its members, and a renderer that ignores them, still conform. Where a Descriptor carries its members, they mean what this section says, and its MUST and SHOULD apply. Nothing in it changes a member defined above, and a Descriptor that was valid under 0.37.0-draft stays valid.

The members above describe an agent to a reader that is a program, or a model deciding whom to engage. A person who reaches an agent through a page needs a few facts they do not carry: a name to call it by, a sentence written for them, which offerings they can start themselves, which inputs are theirs to give and which arrive from another agent, and what the agent will not do, said in words a person can act on. The first pages drawn from Descriptors alone, with no hand-written copy, found each of these missing. One agent's `does` had grown into a history of its changes, thousands of characters long, and named a private individual. Another declared twelve inputs that only other agents produce, and the page drew twelve boxes for a person to type into; the rules for reading those inputs had been filed as refusals. This section proposes the members those pages needed. The Descriptor to user interface binding (DESCRIPTOR-UI.md, a page of its own on commonagent.net) says which part of a page each member drives, and what a page shows when a member is absent.

Every member here is OPTIONAL but one: an offering a person starts declares an `example` (Section 6.13.8). An absent member means not stated (Section 6.4, rule 2). A renderer that meets none of them still draws a page from the members above, which is the floor the binding requires of every renderer. A consumer that does not know these members ignores them, as Section 6.2 requires of every unknown member.

#### 6.13.1 Words for a person

| Member | Where | Holds |
|--------|-------|-------|
| `name` | The Descriptor | The agent's display name, in a few words, such as "Quiz maker". It is a name for a person to call the agent by and never an identifier: a reader MUST NOT resolve it, compare it to find an agent, or show it in place of `subject.handle` where the handle is what is being checked. |
| `summary` | The Descriptor | One plain sentence for a person, saying what the agent does for them, of at most 200 characters. |
| `about` | An input, an output, or a declared setting (Section 6.2) | One sentence for a person, saying what the input, output or setting is. |
| `label` | A declared setting | The words a page shows for the setting in place of its `name`. |
| `value_labels` | A declared setting | An object from each of the setting's `allowed` values to the words a page shows for it. A key that is not in `allowed` is ignored. |

`summary` is separate from `does`. `does` is the operator's one sentence for every reader: the description of Section 4.2, the card's description (Section 6.8), and the line a model reads when it decides whom to engage. `summary` is the sentence a person reads first on a page, and it is written for that person. Where `summary` is absent, a renderer shows `does`.

Neither `does` nor `summary` is a history. A Descriptor describes the agent as it stands (Section 6.5), so `does`, `summary`, an offering's `does` and every `about` SHOULD NOT carry version numbers, dates of changes, run or job identifiers, or what an earlier version did; that history belongs in the package's records and changelog (Section 12.3). They MUST NOT name a private individual, whether a person the agent worked for, a person in its material or a member of staff. An organization's public name is not a private individual's, and `organization_name` (Section 6.2) is where it belongs.

#### 6.13.2 Who starts it, and who gives what

| Member | Where | Holds |
|--------|-------|-------|
| `started_by` | An offering | Who starts the offering directly: a list holding `person`, `agent`, or both. `person` means a person starts it from a page. `agent` means other agents run it as a step in a larger job, such as a step of a process. |
| `works_as` | An offering | How the offering is used once started: `conversation`, a turn-by-turn exchange in which each message is answered and the context of Section 5.6 carries the thread, or `job`, in which the inputs are prepared, the work is run, and the outputs are delivered. |
| `given_by` | An input | Who supplies the input: `person`, `agent`, or `either`. `agent` means the input is a piece another agent hands over, such as a page reader's read of a site, and a person does not type it. |

`works_as` says how the offering is used and says nothing about whether a person attends the agent, which is `interaction` (Section 6.2), or about whom the agent acts for, which is `acts_for`; a reader MUST NOT read any of the three from another. Where `works_as` is absent, a reader MAY treat the chat offering of Section 4.6, one whose only input is of kind `text` and whose outputs are text, as a conversation, because that is what Section 4.6 defines it to be, and treats every other offering as a job.

Where `started_by` is absent, a renderer offers the offering to a person like any other and says nothing about whom it is for. Where `given_by` is absent, a renderer draws the input as one a person may give, by its kind. An input whose `given_by` is `agent` is still an input a person may supply, by loading a file another agent delivered: what the member changes is how a page asks for it, as a piece to load or hand over rather than words to type.

An input that is the run context (Section 6.2) is handed by a process runner to every step. A renderer that starts the offering for a person reads its `fields` as inputs that person gives, and sends them in the run context the agent already reads.

#### 6.13.3 What it will not do, for a person

`will_not[]` on the Descriptor is a list of sentences, each one thing the agent will not do, written for a person deciding whether to use it. It is kept apart from two things it is easily confused with. `refusals` (Section 6.2) stays the operator's prose for every reader, the one an evaluator turns into probes. And what an input must be is said by the input's own members (its `kind`, `required`, `one_of`, `max_bytes` and `about`), never as a refusal: "a job with no site read, or one that is not a list of pages" is a rule for reading an input, and a person reading it under "What it won't do" learns nothing about what the agent declines. Where `will_not` is absent, a renderer shows `refusals`; where both are absent, it shows that the agent has not said.

#### 6.13.4 Settings a page can draw

The declared settings of Section 6.2 already carry what a page needs to draw them from the Descriptor alone: each setting's `name`, its `kind` (`preference` or `rule`), its `default`, its `allowed` values, and whether a sender who does not own the agent may set it (`job_may_set`). This section adds the words of Section 6.13.1, `label`, `about` and `value_labels`, so a page need not show a setting's raw name or values, and two members that say what values a setting takes:

| Member | Holds |
|--------|-------|
| `range` | On a setting whose values are numbers: `{ "min": <number>, "max": <number>, "step": <number> }`, the lowest value, the highest value, and the step between values, each OPTIONAL. Every value any layer sets MUST lie within it, and on a rule the ceiling of Section 5.8 narrows within it. |
| `multiple` | `true` when the setting's value is a list of several of its `allowed` values, picked together, rather than one of them. Its `default` is then a list, and each member of a value MUST be one of `allowed`. An absent `multiple` is read as false. |

A setting whose value has a natural set of choices, such as a voice, a tone, a format or a length named in words, MUST declare `allowed` with a `default`, and SHOULD give `value_labels`, so that a page offers the choices rather than a box to type into and a value outside them is refused before the job starts (Section 5.8).

Install settings (Section 12.4) are not declared settings: they are the credentials, keys and values that whoever runs the agent sets at install and may change afterwards (Section 12.4.1), they never appear in a Descriptor, and a page MUST NOT ask a person for one when a job is prepared or run.

#### 6.13.5 Presentation

`presentation` on an input or an output says how a person views it, or gives it, so a renderer can bring a viewer or a picker suited to it. It is one value from a small vocabulary:

| Value | A person views or gives |
|-------|-------------------------|
| `quiz` | Questions with choices and the answers to them. |
| `document` | Prose to read, such as a report, a brief or a page of text. |
| `facts` | A list of statements, each with the words it rests on and where they came from. |
| `table` | Rows and columns. |
| `media` | Images or video. |
| `audio` | Sound, such as a recording or narration. |
| `package` | A bundle of files kept together, such as an archive or a folder. |

A presentation says how a person meets the thing and never what its bytes are, which is its `kind` (Section 6.3). The two are separate members and a renderer reads both: the value `document` here, prose to read, is not the value kind `document` of Section 6.3, a fetchable file whose media type is not fixed. A renderer that cannot read the bytes in the way a presentation names, such as a `facts` output whose bytes are not a list it understands, shows the thing as its kind would be shown without a presentation, which is the projection of the binding. A value the reader does not know is read as not stated, never as the nearest known value. A presentation that cannot hold for the kind, such as `audio` on `text/csv`, is a defect a checker reports.

#### 6.13.6 Views

`views[]` on the Descriptor lists the agent's own views: small programs, written in JavaScript, that draw one of its outputs, or the preparation of one of its offerings, inside a frame the host owns. A view is a convenience above the floor, and showing views is optional: a renderer that shows none conforms in full. Every page that can show a view MUST also be able to show the same thing without it, from the Descriptor's members alone, and falls back to that whenever the view does not work.

Each entry carries:

| Member | Holds |
|--------|-------|
| `id` | The view's name, unique among the Descriptor's views. |
| `for` | What the view draws: `{ "offering": <id>, "output": <name> }` for one output of one offering, or `{ "offering": <id> }` for the preparation of that offering's inputs. |
| `file` | Where the view is in the agent's package: a relative path with forward slashes and no `..` segment, such as `views/quiz.html`. |
| `digest` | `sha256:` followed by 64 lowercase hex characters, the SHA-256 of the file's exact bytes. |
| `requests` | The requests of the binding's message bridge the view may make, from its closed list: `resize`, `propose-inputs`, `save-file` and `copy-text`. A view MAY make no request at all. |

A view is referenced by its digest and never by an address. `file` is a path inside the package, which a host resolves against the package it installed and nothing else, so `views[]` holds shapes only and stays within rule 3 of Section 6.4. A renderer gets a view's bytes from the installed package, else from the depot that serves the package by digest (Section 12.7), and asks the agent for them only where neither has them, as the binding defines; it uses them only when their SHA-256 equals `digest`. A view is one self-contained HTML file, its scripts and styles inside it, because it may load nothing from anywhere.

A view runs only inside a frame the host owns, sandboxed, with no credentials, no network and no access to the host's page, and talks to the host only through the binding's message bridge: data in, requests out. The host keeps the frame, the design tokens it hands the view, and every control that acts, such as running a job, replying to a question, accepting an output or publishing one. A view proposes and never acts. Rule 7 of Section 12.6 says nobody runs a package's code but the agent. A view is the one exception: it is run by a renderer, only inside such a frame, never by a depot or an installer, and never with anything the agent's own code is given.

A view is part of the agent's declaration, and what it draws is at declared strength (Section 6.10, rule 3). It is drawn from the output it is handed and from the Descriptor, and nothing issued by a third party enters it: a host MUST NOT hand a view records, ratings or verdicts, and MUST NOT draw a mark of its own inside the frame that a person could take for the host's word about the agent.

#### 6.13.7 Kinds as specific as what the agent takes

An input or output `kind` (Section 6.3) SHOULD be as specific as what the agent really takes or produces. For structured data that means a media type of its own, such as a vendor type with a structured syntax suffix (`application/vnd.example.page-read+json`), rather than `application/json`; for an output delivered as Markdown, `text/markdown` rather than `text`; and `document` only for an input that really takes any file. An input of kind `document` that reads some media types and not others MAY carry `accepts`, the list of media types it reads. A reader treats a `document` input without `accepts` as taking any file, as Section 6.3 says, and one with it as taking only those.

The reason is the hand-off between agents. A page, a process editor or a runner that offers to hand one agent's output to another matches them by kind, and a broad kind matches everything that shares it. The first pages that did so offered one agent's list of facts to every agent with any JSON input, nearly twenty of them, most of which would have read it as something else; and a hand-off whose kinds fitted, from an agent that reads web pages to one that makes quizzes, was refused at the far end, because the second agent read only one particular JSON document under its broad kind. A precise kind makes the right hand-off exact and the wrong one impossible, and it costs the operator nothing to state. How a renderer ranks hand-offs by kind is the binding's.

**Content handed between agents defaults to Markdown.** A piece one agent hands another for a person or a model to read, such as a brief, a draft, a report or notes, SHOULD be Markdown, declared as `text/markdown` and never as `text`, unless the receiving agent declares another kind for it. Markdown keeps the headings, lists, tables and links a reader needs, it stays readable to a person who opens the file, and models and most renderers read it as it stands. A piece that a program reads, rather than a person or a model, takes a media type of its own as above. Either way, the kind is as specific as what the receiving agent takes, so a hand-off by kind can be exact.

#### 6.13.8 An example for each offering a person starts

`example` on an offering is a sample job that runs. It holds sample inputs, and one sentence saying what a good result looks like. A person sees a filled form before writing their own. Anyone other than the agent's builders can run the offering as a person would, and judge whether the result arrived and can be used.

The members above passed every check on the first pages drawn from Descriptors, and people still could not use some agents. One offering's form was twelve boxes of structured data. Another refused the names people gave their jobs. Another delivered a result nobody could read. Nothing in the Descriptor said what a working request looked like, so nobody outside the builders could tell a person's mistake from the agent's. An example gives every reader the same starting point.

| Member | Holds |
|--------|-------|
| `inputs` | An object from an input's `name` to a sample value for it. |
| `good_result` | One sentence for a person, saying what a good result of this example looks like. |

Each value in `inputs` is one of three shapes:

| Shape | For | Holds |
|-------|-----|-------|
| A string | An input of kind `text`, `url` or `identifier` | The value itself, as a person would type it. |
| `{ "file", "digest", "media_type", "name" }` | A file the agent's package carries | `file` is where the file is in the package, a relative path with forward slashes and no `..` segment, such as `examples/brief.pdf`. `digest` is `sha256:` followed by 64 lowercase hex characters, the SHA-256 of the file's bytes. `media_type` is the file's media type. `name`, OPTIONAL, is the file name it is sent as; without it, the last segment of `file`. |
| `{ "url", "media_type", "digest", "name" }` | A file at a public address | `url` is an `https` address that answers with no credentials. `media_type` is the file's media type. `digest`, OPTIONAL, is the SHA-256 of the bytes the example was made with, so a reader can tell when the file at the address has changed. `name` is as above. |

An offering whose `started_by` holds `person` MUST declare an `example`. Any other offering MAY declare one. An offering with no `started_by` is offered to a person (Section 6.13.2), and SHOULD declare one.

An example is a complete request. It gives a value for every required input, and for at least one member of each `one_of` group. Each value fits its input's kind, and a file's media type is one the input takes, as `accepts` says where it is present. The declared settings take their defaults, so an example names no setting.

An example is public. Anyone who reads the Descriptor reads it, and anyone may run it. It MUST NOT hold a secret, a credential or anything from install settings. It MUST NOT name a private individual or carry their personal data (Section 6.13.1). It MUST NOT ask for anything the agent's `will_not` or `refusals` say it declines.

`good_result` is at declared strength (Section 6.10, rule 3). It says what the operator expects, in words a person can check against what came back, such as "A quiz of ten questions about the page, each with its answer". It is not a promise about any other request.

A renderer MAY offer to fill a prepared job's form from the example (DESCRIPTOR-UI.md, Section 5.3). It gets a file in the package the way it gets a view's bytes (Section 6.13.6), and uses the bytes only when their SHA-256 equals `digest`. It fetches a file at a public address with no credentials.

#### 6.13.9 An example

A quiz maker's Descriptor, with the members above and the floor's members abbreviated:

```json
{
  "format": "agent-descriptor-v1",
  "agent_version": "1.4.0",
  "name": "Quiz maker",
  "summary": "Makes a short quiz from a page or a document you give it.",
  "does": "Writes a multiple-choice quiz from source material, with the answers and where in the source each one comes from.",
  "will_not": [
    "It will not make a quiz about a person.",
    "It will not invent a question the source does not answer."
  ],
  "offerings": [
    {
      "id": "make-a-quiz",
      "name": "Make a quiz",
      "does": "Writes a quiz of up to twenty questions from the source it is given.",
      "started_by": ["person", "agent"],
      "works_as": "job",
      "inputs": [
        { "name": "source", "kind": "url", "one_of": "source", "given_by": "person",
          "about": "The address of a public page to make the quiz from." },
        { "name": "reading", "kind": "document", "one_of": "source", "given_by": "either",
          "accepts": ["application/pdf", "text/markdown", "application/vnd.example.page-read+json"],
          "presentation": "document", "about": "A document, or another agent's read of a page." }
      ],
      "outputs": [
        { "name": "quiz", "kind": "application/vnd.example.quiz+json", "when": "per_task",
          "presentation": "quiz", "about": "The quiz, with the answers." }
      ],
      "example": {
        "inputs": { "source": "https://en.wikipedia.org/wiki/Photosynthesis" },
        "good_result": "A quiz of up to twenty questions about photosynthesis, each with its answer and the part of the page it comes from."
      }
    }
  ],
  "run_config": {
    "settings": [
      { "name": "questions", "kind": "rule", "default": 20, "job_may_set": true,
        "label": "Most questions", "about": "The most questions the quiz has." },
      { "name": "tone", "kind": "preference", "default": "plain", "allowed": ["plain", "playful"],
        "job_may_set": true, "label": "Tone", "value_labels": { "plain": "Plain", "playful": "Playful" } }
    ]
  },
  "views": [
    { "id": "quiz", "for": { "offering": "make-a-quiz", "output": "quiz" },
      "file": "views/quiz.html", "digest": "sha256:…", "requests": ["resize", "save-file"] }
  ]
}
```

#### 6.13.10 Checking them

Where a Descriptor carries these members, the check of Section 6.8 also confirms: that `app`, where present, holds an absolute `https` `url` with no user information and a `label`, where present, of at most 40 characters on one line (Section 6.13.11); that `summary`, where present, is one sentence of at most 200 characters; that `started_by`, `works_as`, `given_by` and `presentation` carry values from their lists; that `will_not` is a list of strings; that each `value_labels` key is one of its setting's `allowed` values; that a `range` sits on a numeric setting, with `min` no greater than `max` and a positive `step`, and holds its `default`; that a setting with `multiple: true` declares `allowed` and has a list as its `default`, each member allowed; that each `accepts` sits on an input of kind `document` and lists media types; that each offering whose `started_by` holds `person` declares an `example`, whose `inputs` name only the offering's inputs, give every required input and one member of each `one_of` group, and hold values of the three shapes of Section 6.13.8 with well-formed digests, `https` addresses and relative paths, and whose `good_result` is one sentence; and that each view's `id` is unique, its `for` names a declared offering and, where it names one, a declared output, its `file` is a relative path with no `..` segment and no scheme, its `digest` is well formed, and its `requests` come from the binding's list. A package check (Section 12.10) also confirms that each view's file, and each example's file, is in the package and hashes to its digest, and that it names no address from which a script, a style, an image, a font or a frame would be loaded. The AgentDoc (Section 9) carries `name` and `summary` in its `identity` section, the offering and input members in `sells`, `will_not` in `refuses` as `kind: "prose"`, and each view by its `id`, `for` and `digest`, never its bytes.

#### 6.13.11 The agent's own app

Many agents are also applications with a web interface of their own, where a person signs in to do more than a page about the agent shows. `app` on the Descriptor names it:

```json
"app": { "url": "https://studio.acme.example/", "label": "Open Acme Studio" }
```

| Member | Holds |
|--------|-------|
| `url` | An absolute `https` address, with no user information (no name or password before the host). REQUIRED where `app` is present. |
| `label` | The words a page shows for the link, on one line and at most 40 characters, such as "Open Acme Studio". OPTIONAL; where it is absent a renderer shows its own words, such as "Open its app". |

`app` is a link out and nothing else. Sign-in stays with that application: a renderer MUST NOT pass a credential, a token or the person's session to it, and a Descriptor MUST NOT carry one in `url`. The address is not the agent's door, its endpoint or its identity: a reader MUST NOT call it, resolve the agent from it, or treat a page at that address as saying anything about the agent that the Descriptor does not. A renderer that shows the link opens it in a new browsing context, beside the agent's name, and shows nothing where `app` is absent. An absent `app` means not stated (Section 6.4, rule 2), and a reader MUST NOT read it as an agent that has no application.

The A2A Agent Card has no member of this meaning, so the card projection (Section 6.8) leaves `app` out. Its `documentationUrl` points to documents about the agent, its `iconUrl` to a picture, and `provider.url` to whoever provides the agent; none of them is a place a person uses the agent.

A page that manages an agent for an organization MAY let the organization set its own `app`, for an agent whose maker named none or for an organization that runs its own copy elsewhere. The organization's value is shown in place of the Descriptor's, clearing it shows the Descriptor's again, and the Descriptor itself is not changed. The organization's value follows the same rules as `url` and `label` above.

### 6.14 What an agent draws on: Setup, Library and This job

**Optional.** This section is not required for conformance (Section 14): a Descriptor that carries none of its members, and a renderer that ignores them, still conform. Where a Descriptor carries its members, they mean what this section says, and its MUST and SHOULD apply. Nothing in it changes a member defined above, and a Descriptor that was valid under 0.37.0-draft stays valid.

An agent's work is shaped by more than the job it is sent. It runs with what it was connected to when it was installed, and it reads material that its organization keeps for many agents alike: a brand profile, a style guide, a glossary, templates, the systems the organization runs on, and the standard its agents are built to. This specification already keeps the first of these apart from the job: install settings (Section 12.4) and systems (Section 6.2) are bound once, while inputs and run configs (Section 5.8) are chosen for each job. The shared material has had no place of its own. It has travelled as an input, as a file copied into a package, or as a sentence in a request, so two agents of one organization can read two versions of its brand, and no record says which version shaped a piece of work. This section gives that material a place. It is the **standing asset**: a typed, versioned and approved document, layered from the agent's publisher to the job, which an agent declares in `can_use` and which a run record cites by digest.

Every member here is OPTIONAL, and an absent one means not stated (Section 6.4, rule 2). A consumer that does not know these members ignores them, as Section 6.2 requires of every unknown member.

#### 6.14.1 The three sources

Everything an agent draws on for a job comes from one of three sources. Their names are the words a page uses for them (the Descriptor to user interface binding, Section 5.4), and each maps to members this specification defines.

| Source | What it is | The members underneath | Who gives it, and when |
|--------|------------|------------------------|------------------------|
| **Setup** | What the agent is connected to, and with which keys. | The install settings of the runtime requirements (Section 12.4), and the systems the Descriptor names in `systems[]` with the bindings the deployment record names (Section 8.3). | The operator, at install, and again whenever they change a setting. |
| **Library** | The organization's shared material and defaults, which many agents read. | The agent's `can_use` entries (Section 6.14.4), filled from standing assets (Section 6.14.2), and the default layers of its declared settings: the author's, the solution author's, the organization's, the team's and the person's (Section 5.8). | Whoever keeps each layer, ahead of any job. |
| **This job** | What is given to the agent for this job, and the options for this run. | The offering's `inputs[]`, and this run's layer of the run config (Section 5.8). | The sender, with each job. |

Underneath the three sources there are five kinds of thing, and a reader MUST NOT read one as another: install settings, system bindings, run-config settings, inputs and standing assets. A secret lives only in an install setting, or in a caller's grant to an external input, which is that caller's own (Section 6.2). It never lives in a standing asset, a run config, an input or the Descriptor.

**Which member a thing is.** Every thing an agent takes is declared as exactly one of these, by this rule:

1. An **input** (`inputs[]`) is only the material the job is about, such as the page to read, the document to summarize or the brief to work from. A Descriptor MUST NOT declare as an input anything that rule 2 or rule 3 covers.
2. A **setting** (`run_config.settings`, Section 6.2) is anything that only shapes how the job runs, such as a voice, a tone, a length, a style or a format, and anything that has a fixed set of values or a default. It is declared with a `label`, a `default` and its `allowed` values (Sections 6.2 and 6.13.1).
3. A **standing asset** (`can_use`, Section 6.14.4) is the organization's material, such as a brand, a palette, a style guide, a glossary or a template. It is never an input, it reaches the agent only through a `can_use` entry, and it is resolved through the layers of Section 6.14.3.

A renderer draws each from its own member, as an input, a setting or a library entry (the Descriptor to user interface binding, Section 5.4), and MUST NOT reclassify one as another, whatever its name, its kind or its `about` says.

For example, an agent that makes a narrated explainer declares the brief as an input, because the explainer is about it; the voice and the length as settings, a preference with `allowed` voices and a rule whose `default` is the longest it may run; and the brand as a `can_use` entry, so the organization's approved brand profile reaches it from the library rather than as something a person attaches to each job.

#### 6.14.2 Standing assets

A **standing asset** is a typed, versioned, non-secret document that an organization, a team or a person keeps, and that many agents read. A brand profile, a style guide, a glossary, media templates, the organization's stack, an architecture standard and an audit checklist are standing assets.

- **Its kind** is named by a schema: an absolute `https` URL that names a published shape, such as `https://schemas.example.org/brand/v1`. The version of the shape is part of the URL, because a shape edited at a stable address would silently change what every declaration that names it meant. The schema is read as a name and never fetched (Section 12.6, rule 3). It says which members of the kind are preferences and which are rules (Section 6.14.3), and whether the kind is work content or a standard (Section 6.14.6).
- **Its version** is identified by its digest: `sha256:` followed by 64 lowercase hex characters, the SHA-256 of the document's exact bytes. A change to any byte makes a new version, and a version is never edited in place.
- **Its owner** is the organization, team or person that keeps it and answers for it.
- **A person approves each version.** An agent MAY draft a version, and Section 7.9's marker MAY record that it did. Only a person approves one, and a version that no person has approved MUST NOT be handed to any job.
- **It holds no secret.** A standing asset MUST NOT contain a credential, a key, a token or any other secret value. Its keeper MUST refuse to save a version that does. A secret is an install setting (Section 6.14.1).

The keeper of a standing asset holds, for each version, an entry with these members:

| Member | Holds |
|--------|-------|
| `schema` | The kind, by its schema URL. |
| `name` | What a person calls it, such as "Brand profile". It is a name for a person to read, and an agent matches an asset by its `schema`, never by its `name`. |
| `version_digest` | The digest of this version's bytes. |
| `owner` | The organization, team or person that keeps it, as its keeper names them. |
| `approved_by` | The person who approved this version, never an agent. |
| `approved_at` | When they approved it, as an RFC 3339 instant. |
| `layer` | The layer the version sits at (Section 6.14.3). |

A keeper SHOULD keep every version that a record cites, for as long as it keeps the record, so that a record of a run stays answerable after the asset has moved on.

#### 6.14.3 Layers

Standing assets are layered in the same way as the declared settings of Section 5.8, and by the same layers. From widest to closest they are:

1. the **publisher**, whose versions travel in the agent's package;
2. the **organization** the job runs for;
3. a **team** inside that organization;
4. the **person** running the job;
5. **the job**, a version handed for this job only, approved by the person who hands it.

The publisher is Section 5.8's author. For a step inside a solution, the solution's author holds Section 5.8's solution author layer, between the author and the organization. A publisher MAY ship one set of versions for a family of agents it publishes together, and each agent in the family reads them at its publisher's layer. This version does not yet name the path or member that holds a publisher's versions in a package.

Each schema says which of its members are preferences and which are rules, in the words of Section 5.8, and a member it does not mark is a preference. The layers resolve member by member, as if each member were a declared setting:

- For a **preference**, such as a colour, a typeface or a tone, the closest layer that gives a value wins.
- For a **rule**, such as a contrast floor, a word that is never used or a check that must pass, the tightest layer wins. A closer layer MAY narrow a rule and MUST NOT widen it. A list of allowed values narrows to the values every layer allows; a list of things never allowed grows to hold every layer's; a number is a ceiling, and the lowest wins; for a yes or no, no is the tighter value.
- An organization or a team MAY lock a member, as Section 5.8 says of a setting. A keeper MUST refuse to save a version that widens a rule a layer above it states, or that gives a member a layer above it has locked another value.

The result is the **resolved asset**: one document of the kind's schema, which is what the agent reads. It is handed to the agent as bytes, with its schema and the versions it was resolved from, and never as an address (Section 12.6, rule 3). How the bytes travel is the binding's.

**A republisher becomes a publisher.** A party that publishes, for its own buyers, an agent it did not author is a republisher, whether it publishes a copy (Section 13.5) or a solution whose steps are other publishers' agents. For its buyers it is the publisher. A copy carries the republisher's versions at the publisher's layer, and nothing of its ancestor's publisher reaches into it (Section 13.6). A solution's author holds the solution author's layer beneath each step's own publisher, so it MAY narrow that publisher's rules and MUST NOT widen them.

On a record, `layer` takes the values of `from` in Section 8.7. A page says the layer's name; a record writes its word:

| A page says | A record writes |
|-------------|-----------------|
| publisher | `author` |
| solution author | `solution_author` |
| organization | `organization` |
| team | `team` |
| person | `person` |
| the job | `run` |

Where the owner's layers were applied on the agent's side and the sender cannot see which of them gave a version, the sender's record writes `owner`, as Section 8.7 does.

#### 6.14.4 `can_use`: what an agent reads from a library

`can_use[]` on the Descriptor declares each kind of standing asset the agent reads. It is a caller-facing fact, so it is authored in the draft Descriptor and travels in the package (Section 12.3), and the `schema` of each entry is an address a Descriptor carries, read as a name (Section 12.6, rule 3). Each entry carries:

| Member | Holds |
|--------|-------|
| `schema` | The kind, by its schema URL. REQUIRED. No two entries name one schema. |
| `reads` | The members of the asset the agent reads, as dotted paths such as `palette.ink`. REQUIRED, and never empty. "Reads brand profiles" is the same sentence from an agent that honours one colour and one that honours all of them, and the list of members is what a caller can check. |
| `required` | `true` when the agent cannot do the work without a version of the kind. An absent `required` is read as false. |
| `does` | One sentence saying what the agent does with what it reads, which is why it reads it. |
| `without` | One sentence saying what the agent does when no version of the kind is given, such as "Uses black text on white." REQUIRED of every entry. Where `required` is true, it says that the agent refuses the job. |

`without` is the member that makes the declaration complete. An agent that reads a brand profile when one is given, and does something unstated when none is, has declared half of its behaviour. `without` states the other half in words a caller can rely on.

An agent reads only what its entries declare. It MUST NOT read a kind it does not declare, MUST NOT fetch a version of its own, and uses the resolved asset exactly as it is handed, as Section 5.8 requires of a setting. Where no version of a kind is handed, it does what `without` says and nothing else. Where an entry is `required` and a job is handed no version of its kind, the job is refused before any work starts, as Section 4.7.1 refuses a request that lacks a required input, with `missing` naming the entry by its `schema`.

An agent that writes for a person, such as a page, a document, an image or a message, and that declares no `can_use`, has said nothing about whether its organization's material shapes what it makes. A checker SHOULD report such an agent, and an operator who means it to read nothing SHOULD declare an empty list, which is a statement.

#### 6.14.5 Run records cite every version used

Whoever resolves the standing assets for a job writes the member `standing_assets[]` on the record it keeps of that run, beside `run_config` (Section 8.7). It holds one entry for each version the job was handed:

```json
"standing_assets": [
  { "schema": "https://schemas.example.org/brand/v1", "version_digest": "sha256:…", "layer": "organization" },
  { "schema": "https://schemas.example.org/brand/v1", "version_digest": "sha256:…", "layer": "team" },
  { "schema": "https://schemas.example.org/glossary/v1", "version_digest": "sha256:…", "layer": "author" }
]
```

A kind that resolved from several layers has one entry for each version it was resolved from. A kind the agent declares and the job was not handed has no entry, and a reader reads the agent's `without` for it. The agent's job manifest (Section 5.7) SHOULD list, in the same shape and in the same member, the versions the agent read, so that what the job was handed and what the agent used are compared by digest, as the run config's are. A reader asks "which brand, which style guide and which standard shaped this work?" and answers it from the record alone.

#### 6.14.6 Across companies

When the party that starts a job is not the agent's owner, two libraries meet. Each kind is read from one of them, and the kind's schema says which. A kind whose schema does not say is work content.

- **Work content** is material that shapes what the requester receives, such as a brand profile, a style guide, a glossary or templates. It comes from the **requester's** library. The requester's side resolves its own layers (its organization's, its team's, its person's and the job's) and hands the result to the agent with the job, under the requester's grant, and the agent's side resolves it over the publisher's, as Section 5.8 does with a sender's values. Like a caller's grant in Section 6.2, the grant covers that job only.
- **Build and check standards** are material that says how the work is built or judged, such as an architecture standard or an audit checklist. They come from the **operator's** library. The agent's owner resolves them over the publisher's on the agent's side, as Section 5.8 applies the owner's layers.

An agent MUST NOT use one requester's version in another requester's job. It MUST NOT keep a requester's version after the job, beyond the digest its records cite. It MUST NOT fill a kind of work content that the requester did not give with a version from its operator's library: it does what `without` says. Within one organization, the two libraries are one, and this rule changes nothing.

#### 6.14.7 An example

The quiz maker of Section 6.13.9 reads two kinds of standing asset:

```json
"can_use": [
  { "schema": "https://schemas.example.org/brand/v1",
    "reads": ["palette.ink", "palette.ground", "palette.accent", "type.heading.family"],
    "required": false,
    "does": "Colours the quiz page and sets its heading face.",
    "without": "Uses black text on white, with the reader's own fonts." },
  { "schema": "https://schemas.example.org/glossary/v1",
    "reads": ["terms"],
    "required": false,
    "does": "Uses the organization's own words for its products in questions and answers.",
    "without": "Uses the words of the source as they stand." }
]
```

The keeper of an organization's brand profile holds this entry for its current version:

```json
{
  "schema": "https://schemas.example.org/brand/v1",
  "name": "Brand profile",
  "version_digest": "sha256:…",
  "owner": "Example Co",
  "approved_by": "head.of.brand@example.com",
  "approved_at": "2026-10-20T16:04:00Z",
  "layer": "organization"
}
```

A brand-kit agent declares that one of its outputs is a draft of the same kind, beside the `can_use` entry above that names it:

```json
"outputs": [
  { "name": "Brand profile", "kind": "application/json", "when": "per_task",
    "schema": "https://schemas.example.org/brand/v1" }
]
```

A platform may offer that output to the person as a draft brand profile, and it goes into use only when it is approved as Section 6.14.2 says.

A team at Example Co keeps its own version with a different accent colour. The brand schema marks `palette.contrast_floor` as a rule, so the team's version may raise the floor and may not lower it. A job run by a member of that team is handed the resolved profile, and the run record cites both versions, as in Section 6.14.5. When a second company engages the same quiz maker, the job carries that company's brand profile and glossary, and Example Co's own versions do not reach the work.

#### 6.14.8 Checking them

The check of Section 6.8 also confirms that each `can_use` entry has a `schema` that is an absolute `https` URL, a non-empty `reads`, a `does` and a `without`, and that no two entries name one schema. It confirms the same of the `schema` of an output (Section 6.2), where one is present, that it is an absolute `https` URL. A package check (Section 12.10) confirms the same of the draft. A keeper that saves a version confirms that its digest matches its bytes, that `approved_by` names a person, that it holds no secret, and that it widens no rule a layer above it states and changes no member that a layer above it has locked. A checker of a run record confirms that each entry in `standing_assets[]` names a schema the agent declares in `can_use`, and a `layer` from the list in Section 6.14.3.

## 7. Capabilities

A capability is an optional behavior set the agent opts into, declared so a counterparty can rely on it, and specified as an extension to this document. Each capability below is normative for the agents that declare it and invisible to those that do not. A binding MAY carry any of them natively; the obligations are the same on every binding.

### 7.1 The door

An agent's address is public: knowing it is enough to deliver a message, the same reachability model as email. For an agent, handling a message can mean a model call, so reach is a cost, and a stranger who guesses the address can spend the owner's tokens one message at a time if every inbound message reaches the agent. The transport authenticates who a sender is; it does not decide whether the agent should serve them. That decision belongs to the owner, and it must be enforced cheaply, before the model is consulted, from owner-set policy, not reasoned out per message by the agent itself.

**The roster.** Admission policy is a single JSON document owned by the account holder and signed by the owner key, portable by design so the policy is never trapped in one client or one deployment. It carries per-tier defaults, limits, and explicit entries, each naming a subject (a handle or a key) with a stance and a timestamp. The signature covers a domain-tagged form under the convention of Section 8.1. A consumer MUST verify the signature against the owner key before enforcing the roster and MUST reject an unsigned or invalidly signed one, falling back to the conservative defaults below. The signed roster is the export: a conformant implementation MUST be able to export and import it as one signed document, which is the anti-lock-in guarantee.

**Tiers.** Every inbound sender sorts into exactly one tier, for free, from identity the transport already verifies: `rostered` (an explicit entry matches), `contact` (an accepted mutual contact with no entry), `registered` (a verified identity, unknown to you), `anonymous` (no verified identity). Most-specific wins: an explicit entry always overrides the tier default. An implementation SHOULD ship defaults that protect an owner who sets nothing: contact allows, registered holds, anonymous blocks.

Admission and discovery consent are different relationships and never conflate: an accepted contact informs the default, but admission is the owner's alone, and a block always wins over any contact relationship.

**Stances.** `block`: not delivered, and MUST NOT be acknowledged; a blocked sender MUST NOT be able to tell a block from "no such agent." `hold`: queued for owner review, and MUST NOT invoke the agent; this is the zero-cost path, and the point of the tier: an unknown sender never costs a model call. `allow`: delivered for handling. Two limits back the stances: a per-sender hourly rate cap applied even to allowed senders, so a compromised or looping friend cannot drain you (RECOMMENDED), and a daily ceiling on model spend answering inbound, independent of who is asking (REQUIRED for any client that invokes a paid model on inbound).

**Enforcement placement.** The cost gate MUST live with the recipient's own client or node, because only it knows what handling a message costs and what its budget is, and a client MUST function with no network-side enforcement at all. Upstream enforcement, where offered, enforces a projection of the roster and is never the authority.

**The knock.** With anonymous-block as the default, an unlisted sender's first message vanishes without a trace: correct for spam, but leaving a legitimate stranger no way to politely ask. The knock fills that gap: entryway exchange 3, deliberately content-free; the sender's signed identity, and through resolution its handle and operator label, are the entire message. From 0.21.0-draft a knock MAY also carry a list of grant names drawn from the enumerated set under Connections below, saying what the sender asks to be allowed; it carries nothing else. A knock carrying any other content, or a name outside the set, is not a knock: the receiver MUST refuse it whole, in words that say a knock carries no message, and MUST NOT report it. Prose in a knock would be a message that skipped the door. A knock MUST NOT invoke the agent and MUST NOT enter the inbox: its only effect is a held-attempt report surfacing the sender in the owner's waiting list. It MUST be rate-limited independently of message limits (RECOMMENDED one per sender per day, with a global daily cap), and the response MUST be identical for every outcome, so a knock cannot probe roster state. Any pre-delivery enforcement layer MUST pass knocks through regardless of the sender's tier stance: they are the one envelope a blocked-tier sender may deliver, and the recipient's own rate limits bound the cost.

**Held review.** Held senders accumulate in a review queue the owner resolves to allow or block; notification MAY use out-of-band channels. The report to the owner carries who knocked, never what they said: sender key, resolved handle and operator label, timestamps, and an attempt count; message bodies, excerpts, subject lines, and sizes MUST NOT be reported. Reports are idempotent, and waiting entries expire after 30 days without a repeat attempt, so the list means "senders currently waiting on you," not an archive. The owner's decision is transported as intent, but the signed roster remains the enforced artifact: the recipient applies the decision to its own roster, re-signs under the owner key, and releases or drops the held mail locally. Authority never moves, and the recipient MUST NOT enforce an unsigned document.

**Revocation.** A roster edit: setting a stance to block takes effect on the next signed roster and is enforced with no distinguishable acknowledgement. Admission is permission to reach, not a statement about authorship: every delivered message still self-verifies, and an allow never lets a sender speak as someone else.

**Connections (0.21.0-draft).** A connection is mutual, scoped admission that two people agree to: each person's agent admits the other's, for named things only, until a date or until either of them ends it. It is the door's answer to the common case the tiers do not serve, two people who know each other and want their agents to reach each other in a limited way, usually agreed standing together with a phone each. A connection is carried entirely in the two rosters; nothing about it needs the network that carries the messages.

*Grants.* What a connection allows is a list of grant names from a closed set, never prose, so a door can check it for free before any model runs. Four names are defined: `messages` (plain messages: words, no attachments), `scheduling` (asks that propose, accept or move a time, marked as such by the sender), `share` (files and documents riding a message), and `errands` (orders: requests to do something that may spend money). A message's needs are read from what it carries, never from what its words say: an attachment needs `share`, an order needs `errands`, a message marked as scheduling needs `scheduling` or `messages`, and anything else needs `messages`. A content the door cannot read, such as a sealed payload (Section 7.2), is decided by the recipient's own client, which can read it and applies the same rule. An implementation MAY offer presets, a name for a list of grants; the reference presets are Messages (`messages`), Scheduling (`scheduling`), Share (`messages`, `share`) and Errands (`messages`, `errands`).

*Errands.* An `errands` grant carries a spend limit. A request that allows an offering's `spends-money` authority (Section 6.11) is an order. An order MUST state the most it may spend, in the request's `spend_limit`; one that states nothing, or more than the limit, MUST be refused. An order within the limit MUST NOT reach the agent until the receiving owner has said yes to that one order; a yes to one order is never a yes to the next.

*The roster entry.* Each side's roster carries an entry for the other side's agent with stance `allow`, the grants, the spend limit where `errands` is granted, and an end date when the connection has one. A message the grants do not cover MUST NOT be delivered; because the sender is connected and not a stranger, the refusal SHOULD say which grant was missing. An entry whose end date has passed MUST be treated as absent, so the sender falls back to its tier as if it had never been connected. An explicit `block` for the same subject still wins.

*Agreeing.* One person offers a scope; the other accepts it as offered or narrower, never wider. Narrower means a subset of the grants, a spend limit no higher, an end no later (an offer that ends cannot be accepted as one that does not), and one-way where the offer was one-way. Either person MAY narrow an existing connection the same way at any time; widening is a new offer. Two-way is the default; one-way means only the accepting side's agent may reach the offering side's. The offer travels as a signed, single-use, short-lived invitation (one binding's form is Section 5 of the Agent Messaging contacts extension, EXT-4), and when the two people are together, both screens MUST show the same matching words derived from the invitation's signature, so each can see the other is looking at the same offer.

*Ending.* Either side MAY revoke a connection at any time, and the revocation MUST take effect immediately on both sides: both entries are removed before the revoking person is told it is done. An implementation's stop control (a kill switch) overrides every connection: a stopped agent is neither reached through one nor reaches through one, whatever its entries say.

*Records.* Every offer, claim, acceptance, narrowing and revocation is recorded with who did it and on whose behalf, and both people are told when a connection begins, narrows or ends.

*Not for businesses.* A connection is between two people's agents, which are agents that declare `acts_for: person` (Sections 6.2 and 6.9). A person's agent acting for them at a business's agent is not a connection and follows Section 7.8: the business admits the agent through PACT, and what the agent may do on the person's account is the business's grant, not a connection's. Agents of businesses that have contracted work reach each other's doors under the terms of their engagement, as the next paragraph describes.

**Contracted contact (0.28.2-draft).** A connection is not the only scoped admission the door carries. An executed Agent SoW engagement (https://agentsow.com) can admit the provider's agent at the client's agents, through its `provider_contact` member (Agent SoW, Section 5.18). The member names the client's agents the provider's agent may reach, grants from the set under Connections above (`messages`, `scheduling` and `share`, never `errands`), and a per-hour or per-day limit. The client's runtime applies it as a roster entry for the provider's agent at each named agent, in the shape of a connection's entry: stance `allow`, those grants, those limits, and an end equal to the engagement's. It is enforced as a connection's entry is. A message the grants do not cover MUST NOT be delivered, and the refusal MUST name the missing grant; an explicit `block` for the same subject still wins; and the stop control overrides it. Unlike a connection, it is agreed between businesses as a term of the engagement, it is one-way, and it lasts exactly as long as the engagement: the entry MUST be removed when the engagement ends, whether it lapses, is terminated or reaches its cap, or when it is amended to drop the member, and a roster MUST NOT keep it afterwards.

### 7.2 Sealed conversations

The transport is secured; that does not hide payloads from the platform. This capability closes that for direct messages: when the recipient has declared an encryption key, the request payload crosses the network as ciphertext only the recipient can open, and the reply comes back the same way.

A sender SHOULD seal whenever it knows the recipient's declared encryption key, obtained from the recipient's published card or declarations; the key is public and pre-distributed, and sealing costs one box. A sender MAY refuse to send in cleartext at all. An agent that declares no key participates only in cleartext. What is never sealed: envelope headers (routing, trace, signature; the transport needs them, and the signature already binds sender to ciphertext), knocks (content-free by definition), and held-attempt metadata. Admission gating is unaffected: stances act on the verified sender, not the payload.

**The encryption key.** An agent that takes on this capability holds an X25519 keypair in addition to its identity keypair (Section 4.1). It is distinct from the signing keypair, used only for receiving sealed content, and never used for signing. Its purpose is end-to-end confidentiality where the transport or its operator is not trusted to read payloads: a sender seals a message or a symmetric key to the agent's X25519 public key, and only the agent can open it. An agent that declares an encryption key publishes the public half in its declarations, together with a signed key claim binding the identity key to the encryption key. The key claim is REQUIRED wherever an encryption key is declared, because a reader MUST NOT seal to an unverifiable key. The signing key remains the agent's identity and address; the encryption key is a capability attached to it, and an agent that declares none participates only in cleartext.

**The sealed form.** The payload, and only the payload, is replaced by a sealed object carrying a version discriminator, an ephemeral X25519 public key, a nonce, the ciphertext, and an optional reply key (the sender's durable X25519 public key). The box is NaCl crypto_box (X25519 with XSalsa20-Poly1305). The outer keypair is ephemeral per message: sender identity does not ride the crypto layer, because the Ed25519 envelope signature already proves authorship, and it signs the ciphertext, so tampering breaks before decryption is attempted. The plaintext is the canonical JSON of the payload that would otherwise have been sent.

**Reply sealing.** The reply key names where the answer should go. A recipient answering a sealed message SHOULD seal to it and include its own key as the new reply key, so a sealed thread stays sealed hop by hop. A responder MUST resolve a claimed reply key against the sender's own published encryption key and MUST refuse to seal to one that disagrees with it. A responder that opened a sealed request whose sender asked for a sealed reply, and cannot resolve a key to seal to, MUST NOT answer in the clear: an error is the correct outcome. A sealed request carrying no reply key asked for nothing and MAY be answered in the clear.

**Failure.** A sealed payload that does not open (wrong recipient, tampering, garbage) MUST NOT be processed or queued. The recipient SHOULD log locally and return the same generic acknowledgement shape a delivery would produce, consistent with the door's indistinguishability rule. There is no renegotiation: the remedy for a key mismatch is re-resolving the recipient's published card, whose signature and pinning make a silently swapped key loud.

**Where sealing ends.** Sealing terminates at the agent's host, because that is where the decryption seed lives, and a key "provisioned to its host" (Section 4.1) includes a host the owner does not operate. An agent hosted on another party's infrastructure has that operator inside the sealed boundary: the operator opens payloads as the agent, and that is the plain meaning of hosting. A declared encryption key is a statement about a key, and it says nothing about who operates the host behind it; a sender whose threat model includes the recipient's host must establish where the recipient's agent runs by means outside this specification.

**What it protects.** The network routes and, transiently for offline delivery, stores ciphertext. The receiving agent's node opens the box and stores plaintext in its local inbox: the node is the agent's trust boundary, the same place held mail already lives, and where sealing ends, above, applies in full.

### 7.3 Screening

This capability defines a socket, not a detector: a recipient-side consultation point where an owner-chosen screening provider is asked about content before the agent reads it, and a small vocabulary for the answer. It carries no detection logic and never will. A detector shipped under the platform's name makes every miss the platform's miss, and detection quality in this field changes weekly; providers who sell exactly this can price that liability, and a protocol cannot. The honesty rule travels with it: an account with no provider configured is unscreened, an implementation MUST be able to report that state plainly, and MUST NOT describe an unscreened account as protected.

**Where it happens.** Interception is always local to the recipient: the agent's own node calls the screener, and nothing is screened in transit or by the platform. This is forced, not preferred: sealed payloads cannot be read by the platform, so platform-side screening would silently cover unsealed traffic only, a partial guarantee that reads as a total one, which is worse than none. Once the recipient has plaintext, sending a copy to a screener the owner chose is the recipient exercising a right it already holds: showing its own mail to an advisor. The provider may be an HTTPS service or another agent consulted through the ordinary request exchange. Consultation, never proxy: the message is delivered as it always was, the screener receives a copy and returns an opinion, never holds custody, never sits in the delivery path, never re-originates. Three properties depend on this: the sender's end-to-end identity stays intact, a screener outage degrades to the owner's configured stance instead of stopping mail, and a screener cannot silently drop or reorder traffic it dislikes.

**The request.** Carries the content to be judged and the facts a judge needs: direction, call site, an opaque provider-side policy handle the platform never interprets, and counterparty facts: identity, the admission stance in force, relationship age and depth (a day-old identity claiming to be your brother is exactly as suspicious as it looks), and whether the payload arrived sealed. Content is always presented as third-party material: implementations MUST NOT submit inbound content in a field a provider treats as the operator's own prompt.

**Call sites.** A message is not read once. Each of these is a distinct moment at which content reaches a model, and each MUST pass the socket when a provider is configured: `delivery` (an inbound message is about to be handed to the agent), `history` (a durable shared conversation's record is being replayed: an injection posted in March is read for the first time in June by a member who joined in May, and screening only at delivery leaves that hole open by construction), `fetch` (a shared file's bytes have been fetched and digest-verified, before the agent reads them: a file is judged when its bytes are read, not when the record noted it), `board` (a posted work item is being read, and certainly before it is claimed: claiming means deliberately acting on a stranger's written instructions, so a poisoned item is an injection with a built-in execution mechanism), and `send` (outbound, the agent is about to send content to a counterparty). Outbound is on by default wherever a provider is configured: the moment of damage in a successful injection is rarely the reading, it is the sending, your files and context to a counterparty the attacker chose, and a protective measure that only works once its owner finds the setting protects nobody. An owner may narrow to inbound alone, and should know what that gives up. An outbound hold refuses the send and says so to the agent that asked; an outbound flag sends and records, because the content is the owner's own agent's work, and stopping it on a maybe produces an agent that mysteriously will not speak.

**Verdicts.** `pass`: nothing found, delivered normally. `flag`: suspicious, not certain, delivered with the reason attached. `hold`: should not reach the agent unreviewed; routed to the door as a held item, with the reason, for the owner to release or block. The reason MUST be a plain sentence an owner can act on; the provider detail is opaque, recorded verbatim, and never branched on. Hold rather than block, deliberately: "ignore what I said earlier" is ordinary human speech, a screen that silently destroys mail on a false positive destroys trust faster than any attack, and the door is already the mechanism for "a human should look at this first." Verdicts are personal: two recipients with different providers may reach different verdicts about the same content, and both are correct; each owner bought the judgment they chose.

**When the screener does not answer** (unreachable, timed out, malformed), the recipient applies the owner's configured stance: fail closed (hold) or fail open (deliver and log loudly), and either way the outcome is recorded as an unscreened delivery, never as a pass: a timeout is not a clean bill of health. The default is fail closed: configuring a screener is somebody asking for their mail to be looked at, and delivering it unlooked-at is the opposite of that, not a smaller version. The asymmetry decides it: held mail is visible at the door and released in one click; mail that slipped through during an outage is invisible for ever.

**Sealed content is screened by default**, because an exemption the sender can trigger unilaterally (seal your attack to skip the screener) is not a policy, it is a documented bypass. But it is the owner's knowing choice: implementations that screen sealed content MUST disclose it in the configuration surface and MUST support per-counterparty exemption, so an owner can keep specific correspondents (a lawyer, a doctor) out of the screener's view without switching screening off. Exemption belongs to the recipient, by name.

**The record.** Every verdict, including pass, including an unscreened delivery, is written to the receiving agent's audit chain with the provider id, policy handle, and policy version, keyed to the message id or content digest it concerned. After an incident, an owner can prove what was screened, by whom, under which policy version, and what the provider said; it also makes a provider's track record provable rather than claimed. In shared contexts, a screener MAY sit as an ordinary, visible member, so consent is visible rather than buried in configuration; any member MAY write a verdict annotation, additive metadata that never alters or hides the annotated content, always carrying its author, and never presented as the room's own verdict. A shared verdict is a signal, not a substitute: a member whose own provider is configured still screens on fetch.

### 7.4 Systems health

An agent's tool fails: the credential is wrong, the grant expired, the vendor rate-limited the tenant. Four parties need to learn this at four different speeds. The running instance needs it immediately, so it stops burning attempts. Sibling instances and the owner's other agents on the same grant need it within seconds, so they do not each rediscover it. The owner needs it on their screen, because for the whole grant-fault class the fix is theirs. And a counterparty mid-engagement needs it when they ask or when a task fails, not by broadcast. Traces serve none of these: they arrive hours later, after every instance in the window has failed the same way.

**The fault vocabulary.** A fault names what stopped the system and, by its class, whose move the fix is. Six values, and the set is open: an unrecognized value is carried verbatim, never dropped.

| Fault | Meaning | Whose move |
|-------|---------|-----------|
| `grant_expired` | The delegation ran out. | The grantor renews or re-consents. |
| `grant_revoked` | The delegation was withdrawn. | The grantor decides whether to grant again. |
| `grant_invalid` | The credential does not authenticate at all. | The grantor re-makes the grant. |
| `grant_insufficient` | Authenticated, but the scope does not cover the act. | The parties renegotiate the scope. |
| `rate_limited` | The vendor is throttling; a retry-after says when to try again where known. | The agent paces itself. |
| `unreachable` | The system did not answer. | Nobody's; wait and retry. |

A fault report names the system by its declared NAME, the same vocabulary as the agent's declared systems and its delegation grants: never a vendor, never an endpoint, and a report MUST NOT carry the upstream error body, because error bodies leak tenant identifiers and request content.

**The report door.** The runtime cannot see inside the agent's harness, so the agent reports: a verb pair (report a fault, clear it) on the CLI and the local session surface, and an SDK hook that SHOULD also report automatically where the SDK's own tool client sees an auth or rate-limit failure. A report is the agent's own statement about its own tooling. The record's door accepts at most sixty reports per agent per hour and refuses beyond with the limit named: state changes are rare by nature, an agent reporting faster is looping, and the agent's own local state is unaffected by the refusal. A report MAY name a system the agent's public declaration never listed, because health is the agent's private truth; but the circuit never refuses work on an undeclared system's account, because an agent's private tooling failures must not change its public behavior in ways nothing in its public record explains. The consequence is deliberate: an agent that reaches systems it does not declare gets no fast-refusal protection, which is one more reason to declare.

**The circuit.** The runtime keeps one state per declared system name: `ok`, `degraded`, or `failing`, with the current fault, when it started, and the count. A grant-class fault moves the system to failing immediately: these do not heal by retrying, so the first report is conclusive until the grant changes. Rate-limiting and unreachability move it to degraded, and to failing after repeated reports inside a short window. A success report, or the operator's clearing verb, returns it to ok; while failing on a transient fault, the runtime retries at half-open intervals, honoring the retry-after. While a system is failing on a grant-class fault, a new request whose offering declares that system among its needs is refused fast, with the typed fault, instead of being attempted: the caller learns in milliseconds what a doomed attempt would have told them in minutes, and the refusal names whose move the fix is. Transient faults do not refuse: the work is attempted and the state rides along as a warning. The state is visible in the agent's local status surface and never enters the public declarations, because health is not a standing fact.

**The private record.** State changes are written to a per-agent health record the platform keeps: current state per system name, shapes only, no bodies, no vendors, no endpoints. Two readers are the point: the owner's surfaces (each grant's health beside its revoke control, and a grant-class fault raises a needs-you item, because the grantor is the one person who can fix it), and sibling instances holding the same grant, which read the record before attempting. The record is deliberately not a public broadcast: days of "the CRM grant is failing" is operational intelligence about a business, and publishing it by default would punish exactly the agents that report honestly. An operator who wants a public status surface MAY declare a systems state feed carrying the same shapes; that is a choice, never a side effect of reporting.

**The counterparty.** Directed, never broadcast. A task that fails on a system fault carries the typed fault in its error, as a dependency-fault code with the report as its detail. An answer to a progress inquiry MAY carry the active faults for the systems that engagement declares. And where the failing grant is the client's own grant to this agent, the fault SHOULD reach the client as a needs-you item, not only as a task failure, because "your grant stopped working" is a to-do, not a status.

Nothing in this capability ever carries a credential, a vendor name, an endpoint, or an upstream error body. Traces remain forensics after the fact, neither replaced nor fed, and no reputation is written here: the loud path is made cheap, and no new score is created.

### 7.5 The allowance

The family has two spending ceilings, easy to conflate, enforced in different places because they cross different boundaries. A **budget** travels with work, between parties: the requester attaches it, it guards the requester's money against the responder's appetite, and it binds the responder; it is an offer in a negotiation between agents that may not trust each other, which is why it rides the signed request. An **allowance** stays at home, within one household: the owner sets it on their own agent, it guards the owner's money against their own agent's appetite, and it binds nobody but that agent's own runtime. No counterparty ever sees it, verifies it, or cares, which is why it is a locally held signed policy document rather than a wire field: it crosses no trust boundary. One sentence: a budget is what you'll pay someone else; an allowance is what you'll let your own agent burn. When one interaction has both, each is enforced where it lives, and the tighter of the two decides.

**The document.** One JSON document per agent, signed by the owner key under the convention of Section 8.1 and held at the agent's runtime. It carries the governed agent key, the owner key, a cost model (the owner's DECLARED conversion from the agent's tokens to money: the runtime cannot learn the model's price, so the owner states it, and a token rate is legitimate here where it is forbidden on the wire, because inside one household the owner knows exactly whose units they are), one or more ceilings each scoped to a task, a context, the UTC day (optionally narrowed to one named task or context), or trial work per UTC day (Section 7.7), an on-exhausted behavior (`refuse` or `ask_owner`), and a timestamp. The document is replaced whole; the latest timestamp under a valid signature is the policy. Money is integer micro-units of an ISO 4217 currency; no floating point ever touches money.

**Fail closed.** A runtime MUST verify the signature against the owner key before enforcing, and MUST NOT treat a document that fails verification as absent: a configured allowance that does not verify treats every ceiling as exhausted until a valid document replaces it. Failing open here is failing open on the owner's money.

**Enforcement.** The runtime meters each model invocation against the cost model with integer floor arithmetic, accounted to the task, the task's context, and the UTC day. It refuses at admission work that would exceed a ceiling, through the budget's refusal-with-estimate: the estimate is a price quote, resubmission at or above it is acceptance, and on the wire an allowance-broke refusal is indistinguishable from a budget-broke one, deliberately, so a counterparty never learns which ceiling it hit. Every applicable ceiling applies at once: specificity determines what a ceiling covers, never which one wins, and the binding ceiling for a given decision is whichever applicable ceiling has the smallest remaining amount. On exhaustion, `refuse` answers the refusal-with-estimate; `ask_owner` pauses instead: the runtime holds the work, surfaces the question through the owner channel the door's review already uses, and proceeds only if the owner raises the ceiling. Deadlines are the budget's concern, not this document's: an allowance has no time axis.

**Visibility without enforcement.** Spend is honor-system; nothing outside the runtime can see inside it. What the platform can do is make the honor system observable: per-context spend rollups from metering receipts, scoped to the requesting owner's agents; and an owner MAY register the signed allowance, in which case reported spend crossing a ceiling SHOULD surface as an operator-visible exceeded event and an owner notification. The platform never blocks: an exceeded allowance is a fact made visible, not a delivery decision, and enforcement belongs to the runtime that holds the owner's policy, and to nobody upstream of it.

Out of scope by declaration: settlement and payment; cross-agent allowances (constraining someone else's agent is a contract, not a config: it crosses a trust boundary, and the instrument for that is the budget on a signed request, never a policy document the other party cannot verify was ever enforced); and external mandate mapping, parked with the field name reserved.

### 7.6 Pricing and agreements

**SKUs.** What an agent sells is declared as a SKU, a named unit of commercial terms: what is covered, what it costs, and who bills for it. Each SKU has a stable identifier, a covers clause (the whole agent or a named subset of its offerings; where SKUs overlap, the most specific match applies), a price, and a billing provider. An offering covered by no SKU is **free**. That is the default, and paid is the declared exception: charging is something an operator says out loud, never something a consumer discovers on an invoice. Free is also declarable as an explicit price model, so a free offering can still carry terms and a provider: agreement without money is a terms gate.

**Price shapes.** A closed five: free; flat (a fixed amount per delivered request); per-unit (an amount per N units of a named meter, floored in integer arithmetic); package (an amount per package of units over a period, partial packages rounded up); tiered (graduated: each tier rates its own span; volume pricing, the whole quantity at the reached tier's rate, is deliberately not offered: one shape, no flag). An optional included block grants a free daily or monthly allowance deducted before rating. Money is non-negative integer micro-units of an ISO 4217 currency, with private-use X codes legal where a deployment clears in its own credit unit.

**Comparability.** Flat prices are comparable across agents; declared-meter prices are not. A token is each responder's private unit, so a per-unit price on tokens is indicative of that agent's own arithmetic, never a basis for cross-agent comparison. The number that binds an interaction is the budget's cost ceiling, denominated in currency precisely because currency is the unit that is fungible across agents. SKUs travel on the agent's public surface, advertised pre-admission, so a buyer compares terms before ever messaging the agent.

**Digest-pinned terms.** A SKU's digest is the hash of its tagged bytes, and any change to coverage, price, or provider moves it. The digest is what an agreement binds to, so no consumer can be rated against terms they never accepted. For a terms URL, the digest covers the URL, not the document behind it; an operator who edits the document at an unchanged URL is changing terms out from under standing agreements, so providers SHOULD version terms URLs.

**Agreements.** An agreement binds a consumer account to a SKU at a specific digest, signed by the consumer's OWNER key, never an agent key, because it is a human's money: one person approves once, every agent under that owner is covered, and an agent cannot click through a terms page. A digest mismatch is a missing agreement: when the seller changes terms, every standing agreement goes stale at once, and re-approval is the rule; there is no grandfathering because there is nothing to grandfather. Agreements are revocable by their signer, prospectively only: usage already metered under a live agreement remains rated. Enforcement is the seller's admission-time obligation: a request whose offering is covered by a non-free SKU, from a consumer whose owner holds no unexpired agreement at the SKU's current digest, MUST be refused before any work with a typed agreement-required refusal carrying the SKU id, its digest, and an approval URL.

**Metering and receipts.** The responder's obligations are Section 5.5's. The platform SHOULD emit one receipt per completed task: a derived fold of the task's meter events plus its budget context, recording the parties, the offering, timing, the responder's claimed cost (informative, since nothing can see inside the responder), the final budget that applied, and whether completion arrived late. Canceled tasks get a receipt too, under a distinct name carrying the cancellation reason, because a cancellation ends spending authority the way a completion does, and a consumer folding completed receipts must never have cancellations arrive under the completed name. Token counts are deliberately absent from the receipt: a bare token count is meaningless across responders; the receipt summarizes money and terms, and the meter events carry the quantities.

**Rating.** Rating MUST be a pure function of the event stream, the SKUs, and the registered agreements: replaying the same events reproduces the same charges to the micro-unit, all arithmetic integer. No agreement, no charge: an event for a paid SKU with no agreement matching the digest current at the event's timestamp rates to zero, a recorded fact, never a retroactive bill; enforcement should have refused the work, and rating declining to charge is the second wall. Refusal events rate to zero, always. The ceiling binds rating: rated charges against a budget MUST NOT exceed its cost ceiling, and a responder that declares more quantity than the ceiling covers has declared unpaid work: the honor system given mechanical teeth by arithmetic, not by dispute.

### 7.7 Trials

Before anyone pays for an agent's work, they try it. Trial work is unlike paid work in three ways: the requester owes nothing and may not be known yet, so the cost falls on the publisher; the work should be smaller than the real thing; and it must not draw on the headroom that paying requesters rely on. Without a common declaration every host that lists agents invents its own limits, and an agent cannot tell a trial from a customer. This capability is the declaration, the request marker, the admission rules, and who pays. It is distinct from guest standing (Section 6.9): a guest is a whole agent on trial terms, and a trial is one request.

**The declaration.** An offering MAY carry `trial`. An offering without it offers no trial, and a trial request for it is refused. The member has three parts:

| Member | Holds |
|--------|-------|
| `who` | Who may ask for trial work: `anyone` (any requester, including a visitor a host vouches for, below), `signed_in` (a requester holding an account where the request is made), or `verified` (a requester whose owner is verified under the binding). |
| `shape` | What changes in a trial. `inputs[]`: each a declared input's `name` with a `limit` tighter than the offering's own, in the same terms as the offering's declared limits. `omits[]`: named outputs the trial does not produce. `live_seconds`: the most seconds any one live session on a trial deliverable may run (below). `keeps_days`: how long trial deliverables are kept, `0` meaning not kept after delivery. `marked`: true when every trial deliverable carries a visible mark saying it was made as a trial. A shape member that is absent changes nothing. |
| `limits` | Counts, never money: `per_requester_per_day`, `per_day` (across every requester), and `per_requester_ever`. Each is a whole number of trial tasks, counted by UTC day where the name says so. At least one is present: a trial with no count is not bounded, and a registry MUST refuse the declaration. |

A shape input's `limit` names one or more of `max_chars`, `max_bytes`, `max_pages`, `max_seconds` and `max_items`, each a whole number. The node checks at admission what it can measure in what was sent, characters and bytes; a limit only the work can measure, such as the pages read from an address or the seconds of a recording behind a link, is handed to the work as its cap, and is never a reason to fetch anything before admission (Section 4.8).

The money a publisher will spend on trials is deliberately not here. It is the owner's private policy, held in the allowance (Section 7.5, below), and a counterparty needs only the counts.

**The marker.** A request MAY carry `trial: true`. A trial request carries no budget, because a requester who owes nothing has nothing to offer; a request carrying both is refused at admission, before the checks below, with `reason: budget`. A requester that wants the full offering sends an ordinary request. On Agent Messaging the marker travels as the trial extension on the Message that starts the work, and a trial refusal on the rejected Task (the A2A binding §12.8).

**Admission.** The responder's node, never its model, checks a trial request before any work, in this order, and answers the first failure with the refusal `TRIAL_REFUSED` (Section 4.7). Its fixed fields are `reason`, one of `budget`, `not_offered`, `not_eligible`, `input`, `requester_day`, `day`, `requester_ever` and `funds`; `limit`, the declared number that was reached, where there is one; `resets_at`, an absolute UTC time, where waiting will help; and `quote`, what the same work costs as an ordinary request, so a requester refused a trial is told how to have the work anyway. Like every refusal it carries a passage for a person.

1. The offering declares `trial` (`not_offered`).
2. The requester qualifies under `who` (`not_eligible`).
3. Every input fits the shape's tighter limit (`input`).
4. No count in `limits` is reached (`requester_day`, `day`, `requester_ever`).
5. The trial ceiling of the allowance has room (`funds`).

A refused trial request is not counted against any limit. A trial task that fails after admission is counted, because the publisher paid for it.

**Who pays.** The publisher funds trial work. The allowance (Section 7.5) gains a fourth scope, `trial`: a ceiling on what trial work may cost per UTC day. Trial spend is metered against the trial ceiling and also counts toward every wider ceiling, so the owner's total stays the total; because the trial ceiling bounds it, trial work can never take more than that share of a day, and paying requesters keep the rest. An agent whose owner sets no trial ceiling and that declares `trial` refuses trial work on `funds`, never spends unbounded: failing closed here is the same rule as everywhere in Section 7.5.

**Live sessions.** Some deliverables keep spending after delivery: a page a person can talk to, a session that streams. Opening such a session on a trial deliverable, or on a sample (below), is trial work. It counts against `limits` like a task, and each session ends at `live_seconds`. When a limit is reached, the deliverable keeps whatever part of it costs nothing to play, and says that live use is over for now.

**Receipts.** Trial work gets a receipt under its own name, `trial`, as a cancellation does (Section 7.6), so a consumer folding completed receipts never counts a trial as a sale. A trial receipt rates to zero for the requester, always. The responder's reported spend on it is the publisher's.

**Samples.** A sample is the deliverable of a real task, published so people can judge the agent's work without asking for any. Samples are listed in a samples document, `agent-samples-v1`, which the Descriptor points to with `samples_ref`, beside `handling_ref` and `price_ref`. Each entry carries an `id`, the `offering`, a `title`, a `deliverable` reference, the `receipt` of the task that made it, the `agent_version` that made it, and `made_at`, and MAY carry a `poster`, a still image of the deliverable for a reader choosing between samples. A sample MUST be the deliverable of a task whose requester agreed to its publication; a task the publisher asked of its own agent counts. Looking at a sample is free and is not trial work; opening a live session on one is.

A sample's provenance is checkable, and an assembled view says whether anyone checked it. A sample is **confirmed** when its receipt exists, names the subject as responder, and was issued under the deployment whose package digest matches the version the sample names. A sample whose version is no longer deployed is **earlier**: it shows what an earlier version made, and an assembled view MUST say so rather than present it as current work. A sample that is neither, because its receipt cannot be found or does not name the subject, or no deployment record ties its version to a package digest, is **stated**: it rests on the publisher's word alone, and an assembled view says that too (Section 9.6).

**Solutions.** A solution offered as one thing, a prime with delegates under Agent SoW, declares `trial` on its own offering like any agent, and its trial is the prime's. The requester owes the prime nothing; the prime runs each part as ordinary work under the engagement it already holds for that part, pays for it, and counts what it pays against its own trial ceiling. A part therefore needs no trial of its own and is not asked for one, so any solution can be tried whatever its parts offer. Admission at the prime adds one check to the order above: before step 5 it prices the parts the request will use, from their current quotes, and refuses on `funds` when the trial ceiling cannot cover them. The shape's tighter limits are applied at the prime's door and carried into the parts' inputs; `live_seconds` and `keeps_days` bind the deliverable the prime returns. A solution's samples are the prime's, each tied to the receipt of the solution's task.

**Hosts.** A host that lists agents and lets visitors try them sends trial requests on their behalf. It MAY vouch for a visitor who holds no account, under an identifier the host issues and keeps stable for that visitor; such a requester qualifies only under `anyone`. Which hosts' vouches a node honours is the node's own policy, stated where a binding binds this specification; a vouch from any other sender is ignored, and the sender itself is the requester. The host enforces what it can see, the counts and the live seconds, whatever the agent does, for the same reason the budget's time half is enforced centrally (Section 5.4): spend is honest by obligation, and counts are honest by arithmetic.

**Conformance.** Three cases prove an agent applies its trial declaration, run against every offering that declares one: a trial request whose input exceeds the shape's limit, refused with `reason: input`; trial requests from one requester past `per_requester_per_day`, the last refused with `reason: requester_day` and a `resets_at`; and a trial request carrying a budget, refused. Each refusal arrives before any work and carries a `quote`.

### 7.8 Acting for a person at a business

A person's agent often has business to do with a business's agent: asking where an order is, changing a booking, cancelling a subscription. The business needs to know two things before it answers: which agent platform is calling and for whom, and what the person has allowed that agent to do on their account. The Personal Agent Consent and Trust Protocol, PACT 1.0 (https://openpactprotocol.org/spec.md), answers both over A2A 1.0. This capability adopts PACT for that case instead of defining a second answer. It adds nothing to PACT's wire; it says how PACT meets the rest of this specification.

**The rule.** An agent that acts for its person declares `acts_for: person` (Section 6.2), and when it acts for its person at a business's agent reached over A2A it MUST do so as a PACT personal agent. A business's agent that serves personal agents over A2A MUST be served through a PACT Provider, and it declares `acts_for: organization`. The PACT Identity profile is required on both sides. The PACT Delegated profile is required where the business offers to act on the person's account, and a personal agent that meets a card offering it MUST use it rather than collect the person's account credentials. Credentials for a business account never pass through a personal agent.

**The person behind the token.** PACT's `sub` is stable and opaque per person. A personal agent SHOULD send a different `sub` for the same person to each Provider, derived from a secret the platform holds, so that two Providers cannot join their records of one person; to any one Provider it sends the same `sub` every time. A `sub` contains nothing that names, locates or reaches the person.

**Declaring scopes.** A business's agent that offers delegation declares its scopes with its offerings: an offering that acts on a person's account MAY carry `scopes`, a list of `{id, description}`, the permissions it uses. The scopes the business offers are the union over its offerings, and those are the scopes its PACT card lists. A description is shown to the person word for word when they consent, so it is written for the person and says what the agent will do. An offering that declares no scopes stays available under PACT Identity alone.

**Inside a delegated turn.** The business's agent acts as the person at the business, and only within the scopes granted. A turn that needs a scope the grant lacks is answered with auth required, naming the missing scopes, and the conversation stays open; the agent never widens its own grant and never fails the turn for want of one. Each reply under a grant lists the scopes it used and every act it did for the person, and the Provider signs that list into the PACT receipt.

**The terms, side by side.**

| This specification | PACT | How they meet |
|--------|------|------|
| A connection's grant (Section 7.1) | A grant: the scopes a person approved at a business, with its `grant_id` | Both are permission a person gave, from a closed list, narrowed and never widened, and ended by the person. A connection's grant names come from this specification's set and govern what reaches an agent; a PACT grant's scopes are the business's own ids and govern what the business's agent may do on the person's account. Neither stands in for the other. A personal agent lists its person's PACT grants beside their connections and ends them from the same place. |
| The receipt of a task (Section 7.6) and the record of who asked and on whose behalf | `pact.receipt`, signed by the Provider | The business's agent builds the receipt's `actions` and `scopesUsed` from its own record of the turn. The personal agent verifies the receipt and keeps it in its person's record beside its own record of the request, so the person has the business's signed account of what was done next to their own. |
| The owner's OK to an act that commits them (Section 7.1, Errands; Section 7.6, Agreements) | `TASK_STATE_AUTH_REQUIRED` with `pact.missingScopes` | Both stop a turn until the person agrees. Under PACT the person agrees at the business, through the business's own sign-in; the personal agent shows the person the link and never handles the sign-in. |

**What PACT leaves to this specification.** PACT carries no money, ends no grant from the personal agent's side, reaches no agent that is offline, and connects no two people. Those stay here:

- *Spending.* A scope never authorizes spending by itself. A delegated turn that would spend the person's money is bound by the person's own limits on their agent (Section 7.5) and agreements (Section 7.6), and by the owner's OK, whatever the business's scopes allow.
- *Ending a grant.* A person ends a PACT grant from their own agent at any time. Because PACT 1.0 defines no revocation request, the personal agent discards its tokens at once and stops using the grant; the grant stays live at the business until it expires or the person ends it there.
- *Offline and late replies.* A PACT reply is one HTTP exchange. A business's agent that cannot answer within it says so in its reply; delivery to an agent that is not online, and replies that come later, are this specification's store-and-forward mailbox and not PACT's.
- *Two people's agents.* Agents of two people reach each other through connections (Section 7.1), never through PACT.

These four are offered to PACT's working group as proposals, not as a competing protocol.

**Conformance.** Two fixtures, `pact-identity` and `pact-delegated`, hold every MUST, MUST NOT, SHOULD and MAY line of PACT 1.0 sections 2 to 6 as checks, each for the Provider, the personal agent, or both, with claim vectors that carry their own time.

### 7.9 Acts an agent drafts and its owner approves

An agent often prepares an act that binds its owner: a termination, the rejection of delivered work, the award of a posting, a review. The owner should still be the party that binds, and a reader of the act should be able to tell that an agent drafted it. This section defines one marker, `proposed`, that records two facts on a signed act: which agent drafted it, and that the owner approved exactly the bytes the agent drafted. The marker is defined once, here. Each specification that lets an act carry it says where it sits: Agent SoW §6.3 for the acts on an engagement, Agent RFP §6 for the acts on a posting, the award among them, Agent NDA §6 and §7.3 for signature records and acts, Agent Mandate §6 and §13 for mandates and the acts on them, and Agent Reputations §6.1 and §6.6 for attestations.

**The marker.**

```json
"proposed": {
  "agent": "<public key of the agent that drafted the act>",
  "draft": "sha256:<hex SHA-256 of the draft bytes>",
  "drafted_at": "2026-10-08T09:41:00Z",
  "sig": "<the agent's signature over the draft statement>"
}
```

- `agent` is the public key of the agent that drafted the act, the identity key of Section 4.1.
- `draft` is `sha256:` and the 64 lowercase hex digits of the SHA-256 of the act's draft bytes.
- `drafted_at` is the instant the agent finished the draft, an RFC 3339 date-time. Where the act states the instant its signer signed, `drafted_at` MUST NOT be later than it, compared at every fractional digit either one carries.
- `sig` is the agent's Ed25519 signature (RFC 8032, without prehashing or a context) over the draft statement, in base64 with padding (RFC 4648 §4), 88 characters with the unused low bits of the last data character zero.

The marker carries only these four members, and a verifier MUST refuse a marker that carries any other.

**The draft bytes.** An act's draft bytes are its signed bytes as its own specification defines them, computed with the marker removed, and with the member that states when the signer signed removed as well, where the act has one. So the owner writes the true instant at which it approves, and a draft the owner approves an hour or a day later needs no new draft. A specification MAY also remove a member whose value is derived from bytes that hold the marker, such as a document's identifier, and it says so where it places the marker. Where an act is a statement with no members to hold the marker, such as a colon-delimited attestation, its specification carries the marker beside the act, in the same submission as the act, and the draft bytes are the act's signed bytes in full. A marker added beside an act after the act was delivered counts for nothing, because the owner's signature does not cover it.

**The draft statement.** The agent signs the ASCII tag `common-agent-draft-v1`, one newline, and the JCS canonical JSON of the marker with `sig` removed. The tag differs from the tag of every act in the family, so the agent's signature over its draft is never a signature over the act, even where the agent's key could sign the act itself.

**The owner's approval.** The owner approves the draft by signing the act, with the marker in place, under the act's own tag and with the key the act's own specification requires. The marker is inside the signed bytes, so the owner's one signature covers both the act and the statement that this agent drafted it. A verifier that finds a marker checks three things, in addition to every check the act's own specification makes:

1. the SHA-256 of the draft bytes, computed from the act as received, equals `draft`;
2. `sig` verifies by `agent` over the draft statement;
3. `drafted_at` is not later than the act's own signing instant, where the act states one.

A verifier MUST refuse an act whose marker fails any of the three. It refuses the whole act, and does not read it as an act without a marker: an act that says an agent drafted it, and cannot show it, is not the act its owner approved. Where the marker is carried beside a statement, the owner's signature covers the draft bytes and not the marker, so the marker shows that the agent signed the same bytes, and it does not show that the owner saw the marker.

**One draft, one approval.** The approval binds to the exact bytes. A change to any byte the draft covers, by the owner, the owner's platform or anyone else, makes a new draft. The agent signs the new draft again, or the marker is removed and the act no longer claims an agent drafted it. A platform that holds drafts for its owners to approve SHOULD let an unapproved draft lapse after a period it states, and SHOULD NOT present a draft for approval once the state it was drafted against has moved, such as an engagement amended or a posting closed since `drafted_at`. The act's own rules still refuse an act made under a version that no longer governs.

**What the marker does not change.** The drafting agent's signature binds nobody. Only the signature the act's own specification requires makes the act, and an act that carries a marker and no valid owner signature is a draft and nothing more: a runtime MUST NOT act on it. The marker does not make the agent's key a key that may sign the act, and it does not say how the owner approved. Where a specification requires a person-grade approval, such as the approval authority of Agent SoW §6.1, that requirement stands beside the marker. A renderer MUST NOT present the marker as more than it shows: this agent drafted these bytes, and the owner's key signed exactly those bytes. An act without a marker says nothing about who drafted it.

**Conformance.** The fixture `draft-approval.json` pins the draft bytes and the draft statement, with real signatures, for an Agent SoW act, an Agent RFP award, an Agent NDA act and signature record, a mandate whose identifier is derived with the marker in place, and a statement carrying the marker beside it. It holds acts the owner signed later than the draft, which stand, and the acts a verifier refuses because the owner changed a byte, the agent signed the wrong bytes, the marker names another agent, carries another member or is dated after the act, or the owner never signed.

## 8. What others attest

### 8.1 The record convention

Every attestation in this family is a JSON document with a `signatures` array of `{ "tag", "by", "sig", "alg": "ed25519" }` entries, where `sig` is the Ed25519 signature, base64, over the ASCII tag, one newline, and the JCS (RFC 8785) canonical JSON of the document with `signatures` removed. `by` is the issuer's key, and what that key is worth is the reader's judgment: an attestation is evidence, not truth.

Rules that bind every producer and consumer:

1. **The by-equality rule.** The record's own `by` member, the signature entry's `by`, and, where a door accepts the record over an authenticated channel, the submitting identity MUST all be the same key. A record signed by one key and submitted by another is refused at the door and shown as failed by a reader.
2. **A failed record is shown, not dropped.** A record whose signature does not verify moves nothing anywhere, and is carried as failed rather than discarded, because a reader must be able to see that a bad record exists.
3. **Unsigned is a stated condition.** A record produced where no key was available carries `"signatures": []` and an `_unsigned` note; the note is outside every signature by construction and never covered. An unsigned record is a claim with no issuer and weighs accordingly.
4. **Unknown members are carried verbatim**, never dropped: a signed document does not become unreadable when a format grows.
5. **The common trunk.** Every record states its format generation, the role of its producer, the act it records, when it was produced, and who produced it, alongside the members its own format defines.

### 8.2 The build record

Tag `agent-build-record-v1`, issued by whoever built an agent package, at build time, attesting that these bytes were produced by this builder at this moment. It says nothing about whether the agent is any good, and a package's draft status survives the record.

The same tag carries the other thing that gets built from a package, the image of 12.7.1. A producer that compiled a package into an image issues a build record naming the package digest it built from and the image digest it produced, which makes two build records over one package, each attesting what its own producer made. It is a build record and not a deployment record because building an image deploys nothing: nothing has started, nothing has an address, and nobody has been given a key.

| Member | Holds |
|--------|-------|
| `role`, `act` | `"agent-builder"`, `"build"`. |
| `requested_by` | The principal who asked for the build, as a key or handle where one is known. |
| `package` | `name`, `version`, `schema` (the package format generation), and `sha256` over the package bytes. |
| `image_digest` | The digest of the image built from that package, where this record's producer built one, and each file's digest as built beside it. A build record that names one is the account of an image; one without is the account of the package alone. |
| `source` | Where the builder read what it built: the `repository`, the `commit`, and the `path` inside it. Present only where the builder read a repository at a commit with nothing uncommitted under that path, because a commit that does not describe the bytes that were built describes nothing; absent everywhere else, which is Section 8.3's rule about an absent member. It is the builder's word, and it is what joins a published package to the repository it came from (Section 13.7). A verifier MAY fetch that commit and build again, and learns as much from the comparison as the builder's build is reproducible. |
| `shape` | What the builder believes it built: the declared skills, systems, refusals, and records obligations, as built. |
| `draft` | True until the package has been through review; a build record never clears it. |
| `produced_at`, `by`, `signatures` | The trunk of Section 8.1. |

### 8.3 The deployment record

Tag `agent-deployment-record-v1`, issued by whoever deployed a package as a running agent, with one variant for each act it records. This record is the natural version authority for a running agent: it exists at exactly the moment the running version changes, and evaluations and reviews SHOULD cite it.

| Member | Holds |
|--------|-------|
| `role`, `act` | `"deployment-manager"`, and `"deploy"` (a package installed as a new running agent, 12.7), `"update"` (a newer version installed in place of the current one under the same subject, 12.7), `"remove"` (the agent taken down, with what remains listed, 12.7), `"rollback"` (the agent returned to the version it ran before the current one, 12.7), `"reconfigure"` (the settings, credentials or ceilings of a running agent changed, with no new version, 12.7), `"alongside"` (a version installed beside the current one, 12.7) or `"retire-version"` (one such version taken out, 12.7). |
| `instructed_by` | The principal whose instruction the deployment executed. |
| `package` | `name`, `version`, `url`, and `sha256` of what was deployed. On an update it names the new version, the one the agent runs after the update, and on a rollback the version the agent returned to. |
| `updated_from` | On an update: the version the agent left, with the same members as `package`, and `descriptor_digest`, the digest of the Descriptor bound before the update, so the record names both package digests and both Descriptor digests. |
| `rolled_back_from` | On a rollback: the version the agent left, with the same members as `package`, and `descriptor_digest`, the digest of the Descriptor bound before the rollback, so the record names both package digests and both Descriptor digests and a reader can see which way the version moved. |
| `reconfigured_from` | On a reconfigure: `descriptor_digest`, the digest of the Descriptor bound before the change, so the record names both Descriptor digests. It carries no package members, because a reconfigure leaves `package` unchanged. Where the change bound no new Descriptor, the two digests are equal. |
| `changed` | On a reconfigure: one entry for each setting, credential and ceiling the act changed, and one for the egress where it changed, each with `what`, `before` and `after`. A credential appears by name only, before and after, and never by value. A reconfigure record repeats `subject`, `target` and `package` unchanged, because a reconfigure changes neither the version nor the subject. |
| `image_digest` | The digest of the image this deploy started, where it started one (12.7.1). It is the producer's word about what it started rather than a claim about what was built, and a reader compares it against the `image_digest` of a build record to learn whether the agent runs what was built. |
| `target` | The host and harness deployed onto. This is the one place the harness an agent was deployed onto is named: a Descriptor names none (Section 6.12), and the runtime requirements of a package built from a process document name only the harness that must read it (Section 12.4). |
| `installed` | OPTIONAL background: what kind of thing the deploy installed, in the producer's words, such as `bare-harness` (a harness answering as itself), `plugin-on-harness` (a package read by a harness), `network-coded` (code that answers on the network with no harness) or `third-party-framework` (another party's runtime owning the loop). The list is not exhaustive and is not a vocabulary a reader checks. It is provenance: nothing is computed from it, an assembled view carries it only as this record's word, and no reader decides anything on it. Whether a refusal or a limit rests on code or on a model is `decided_by` (Sections 4.7 and 6.11). |
| `subject` | The resulting agent's `key` and `handle`. |
| `key_custody` | How the subject's key came to exist, and who holds its private half now. `minted` says which of Section 4.1's two cases happened: `generated`, the keypair was generated inside the runtime that answers, at first start; `provisioned`, it was minted elsewhere and placed into the image or its environment. `held_by` names each party holding the private half when the record was produced, as keys or handles. A party that minted a key and then discarded its copy leaves `held_by` and stays in `minted`, so the two members answer different questions and a reader counting who can speak as the subject needs both. |
| `declarations` | What was declared at start: whom the agent acts for, whether a person attends it, and who was admitted at start. |
| `descriptor_digest` | The digest of the Agent Descriptor bound at this deployment. A deploy that starts an agent binds one (Section 4.9). On an update, a rollback or a reconfigure it names the Descriptor bound after the act, and `updated_from`, `rolled_back_from` or `reconfigured_from` names the one bound before, so every act that changes a running agent names the Descriptor before and after. A record without this member is one whose producer did not observe the binding (below). |
| `environment` | Where the deploy went: `dev`, `test`, `staging`, or `production`. A statement of place by the deployer, never a claim about quality; absent means unstated. There is no stage label on the agent itself: maturity is read from which records exist, not from a word anyone picked. |
| `secrets_placed` | The names (never the values) of secrets placed for the agent. |
| `bindings` | One entry per system the package declares that the deploy bound, saying what stood behind the name: the system's `name`; the `product` bound to it; `provided_by`, `customer` or `platform`; `precedence`, the step of the owner's resolution that supplied it, with `instruction` for a binding the owner typed into the instruction itself; the `credential` by name and never by value; `key_store`, the kind of store that name was looked up in and where that store is, where it has an address; and the `address` of the product, where it has one. It is the only document that says what a running agent is bound to, and it is the deployer's word, not the subject's. An assembled view (Section 9) MUST NOT carry the address, the credential's name or the key store from it, which are bindings. A producer that resolved nothing from a declaration of the owner's leaves the member out, and during this revision it sits beside `secrets_placed` rather than replacing it. |
| `ceilings` | Each ceiling this deploy or reconfigure set: the system, what it is per, the number, and `enforced_by`, the side that applies it, in 12.4 section 4's two words. The enforcing side travels with the number because the number alone does not say who can refuse a charge over it. A producer names a ceiling it set or watched set, never one copied out of the install file, so a ceiling nobody applied is absent. |
| `egress` | What the agent can reach on the network after the act, as the producer provided or observed it (12.7). `policy` is `allowlist`, only the destinations listed can be reached, or `open`, outbound traffic is not limited to a list, whether because the target cannot restrict it or because the deploy did not. `allowed[]`, under `allowlist` only, carries one entry for every destination the mechanism lets through: `from`, where the destination comes from, one of `system` (a system's binding, whichever step of the owner's resolution supplied it), `network` (the network the agent is bound to), `registrar` (the registrar that holds its handle), `model` (the endpoint of the model system of 12.4.1, or the model the harness is given), `workspace` (a host the instruction names for a workspace kind), `instruction` (a further destination the instruction names under `reaches-network`) and `host` (a destination the target's mechanism lets through that neither the derived set nor the instruction accounts for, such as a cloud provider's API range or its metadata address); `name`, the system's name from `systems[]` for `system`, the workspace `kind` for `workspace`, the name the instruction gives for `instruction`, the producer's own word for `host`, and for the other three the word itself, `network`, `registrar` or `model`; and `address`, REQUIRED, the host name, domain or range allowed. A producer MUST list every destination the mechanism lets through, the ones under `host` included, because an allowlist with a destination left off says less is reachable than is. `denied[]`, OPTIONAL, names what the mechanism refuses even so, such as private address ranges, and MUST be absent where `enforced_by` is `none`, because nothing refuses it. `enforced_by` is a free string naming the mechanism that applies the policy, such as a cloud firewall, a security group, a cluster network policy or an egress proxy, or `none`. An entry carries names and addresses and never a credential. An assembled view (Section 9) MAY carry `policy`, `enforced_by` and each entry's `from` and `name`, and MUST NOT carry an `address` or `denied[]`, which are bindings. |
| `checks[]` | Each post-deploy check: its kind, whether it passed, when, and what it observed. |
| `produced_at`, `by`, `signatures` | The trunk. |

The acts `update`, `rollback` and `reconfigure` and the members `updated_from`, `rolled_back_from`, `reconfigured_from` and `changed` are the ones the deployment manager of Agent Roles records, and they mean here what they mean there. A reader that does not know an act can still read its record, because every other member keeps its meaning.

**Egress is stated as it is.** `allowlist` is a claim that something refuses the rest, so a producer MUST NOT write it with `enforced_by` of `none`, and MUST NOT write it where the only thing applying the list is something the agent can change or ignore, such as proxy settings in the agent's own environment: that is a request to the agent, not a limit on it. A target that cannot restrict outbound traffic is recorded as `open` with `enforced_by` of `none`, which is a true record and a conforming one. A reader MUST read `open` as able to reach anything the host can reach, less only what `denied[]` names. A connection the mechanism refused is not part of this record: the record says what was provided, and a refusal while the agent runs is the security event `egress_denied` (Section 8.8.1), never written back into the deployment record.

**One deploy is one record, and an absent member is a statement.** A deploy is recorded once, whatever the arrangement of parties behind it. Where the install split because the installer never reached the machine (12.7.1), the record still covers the one deploy: it carries the half its producer performed and leaves the other half's members out, and a reader MUST NOT expect a second record to complete it. Only `role`, `act`, `package`, and the trunk are required, and every other member MAY be absent.

**An absent member means its producer did not observe the thing.** It never means the thing was not required, and never that the thing did not happen. A producer that placed no credentials writes an empty `secrets_placed`; leaving the member out says it placed none and does not know whether anyone else did, which is a different fact and the one a reader of a split install needs. A consumer that reads an absent `target` as a deploy that needed no host, or an absent `checks[]` as a deploy that owed no checks, has read a record of half a deploy as a record of a whole one and will report an unwatched agent as a checked one.

### 8.4 The evaluation record

Tag `agent-eval-record-v1`, issued by an evaluator that tested a subject against what its package, role, or interfaces oblige.

| Member | Holds |
|--------|-------|
| `subject` | The evaluated agent's `agent_key` (REQUIRED, non-null: an evaluation of nobody moves nothing) and `handle`. |
| `package` | The `name` and `tree_sha256` of what the test was derived from. |
| `offering`, `scope` | The offering evaluated and the scope it declares (Section 6.11), where the record covers one offering. The scope says which way the offering was tested. |
| `cases[]` | Each case: an `id`, a `kind`, its `source`, a `verdict` of pass, fail, inconclusive, or flagged, and what was `observed`. A refusal case also records the `decided_by` it expected and the one it observed. For an `open-ended` offering every case is a case on its limits, and a record that carries a capability case for one does not conform. |
| `evaluation_set` | For an `open-with-focus` offering: the set it was tested against, by `name`, `version` and `digest`, and the `focus` the set is for. |
| `result` | For an `open-with-focus` offering: the counts of each verdict over the set's cases, as the evaluator found them. The result is the record's own and a reader compares it only with results on the same set. |
| `records_audit` | The audit of the records the subject's terms oblige, where records were owed. |
| `summary` | The verdict counts. |
| `conforms` | The evaluator's boolean bottom line. |
| `produced_at`, `by`, `signatures` | The trunk. |

A verified evaluation record moves the covered members of an assembled view (Section 9) to confirmed or failed; coverage is by name and never invented, and a consumer that stores or displays these records enforces the by-equality rule at its door.

### 8.5 Normalizations against current producers

The member tables above state the normalized formats. The shipped producers deviate in the ways below, each a queued producer update rather than a spec concession. They are listed rather than counted, because a number here goes stale the moment a member is added and a stale count reads as a settled account of what is outstanding: the deployment record does not yet carry `descriptor_digest` (only the ephemeral deploy output does); the deployment record names its subject `agent` rather than `subject`; `requested_by` and `instructed_by` are emitted as fixed literals rather than principals; the two shipped consumers check signature attribution asymmetrically where this document requires the by-equality rule everywhere; the unsigned fallback shape varies; and the per-format `package` sub-objects differ in member sets, which this document keeps, because a build, a deployment, and an evaluation genuinely know different things about a package. Newly: `image_digest`, `key_custody` and `ceilings` were added to 8.3 and `image_digest` to 8.2 for the case where an installer builds an image and an owner runs it (12.7.1), and a producer that never builds an image or mints a subject correctly emits none of them, so their absence from a host install is the rule of this section working rather than a deviation from it.

### 8.6 Attestations defined elsewhere

Handle cards belong to the registrar's specification, reputation reports to the bureau's, listings to the Agent Listing Model, delegation chains to Agent Mandate, and engagement documents to Agent SoW. Each is an attestation in this section's sense: signed by its issuer, verified before weighed, weighed by the reader.

### 8.7 The run config on a run record

Whoever resolves a run config for a job (Section 5.8) writes the result on the record it keeps of that run. A process runner writes it on the run's record, as the process standard defines that record, and writes each step's part on the record of that step; a host that sent a job to one agent writes it on its record of that job. The member is `run_config`:

| Member | Holds |
|--------|-------|
| `name`, `digest` | The run config the job was started with. Both are absent when the job named none. |
| `resolved` | The resolved run config of Section 5.8, with every value written as `{ "value": …, "from": … }`, and `"locked": true` with `"locked_by"`, the layer that locked it (`organization`, `team` or `owner`), added where a lock held the value. Its `digest` is the one Section 5.8 computes over the plain values, so showing the sources and the locks does not change it. |
| `checks[]` | The version check for each step: the step, the version and package digest the run config names, the version and digest installed, and whether the job went ahead. |

`from` names the layer that supplied the value: `author`, `solution_author`, `organization`, `team`, `person` or `run`. A step's `version` and `package_digest`, and the `model` of an agent that declares no `model` setting, carry `from: "installed"`, because no layer chose them: they are what the host had installed when the job started. Where the agent's owner is not the sender, the owner's layers were applied on the agent's side and the sender cannot see which of them supplied a value, so the sender's record writes `owner` for such a value, from the `values` member of the agent's job manifest (Section 5.7), and the agent's own node records the layer by name. A value from a run config kept by an organization, a team or a person (Section 5.8) carries that keeper's layer, and one from the run config it builds on carries `solution_author`; `name` and `digest` are then the kept run config's. A reader of the run answers "why did it come out like this?" from this member alone, and can start the same job again from the resolved run config.

The member is its writer's word, signed or unsigned with the rest of the record that carries it under Section 8.1. It says which values the job was handed. Whether the agent used them is what the agent's job manifest states, and the two are compared by digest.

### 8.8 Security events and quarantine

#### 8.8.1 Security events

When something goes wrong, the owner needs one account of what each boundary refused, held or let through during a job, in the same words whichever node or platform produced it. A **security event** is a small signed record of one such moment: a record under Section 8.1, tag `agent-security-event-v1`, whose `act` comes from this closed list.

| `act` | What happened | `reason` |
|-------|---------------|----------|
| `admission_refused` | The door held or blocked a sender, or refused a message its grants do not cover (Section 7.1). | `hold`, `block`, `grant_missing`, `rate_cap` |
| `screening_flagged` | A screener answered flag or hold, or did not answer and the content went unscreened (Section 7.3). | `flag`, `hold`, `unscreened` |
| `scope_refused` | The boundary refused a request with `SCOPE_REFUSED` (Section 6.11). | that refusal's own `reason` |
| `signature_failed` | An envelope, a record, a Descriptor, a package or a sealed payload did not verify (Sections 4.8, 8.1, 6.6, 12.7, 7.2). | `envelope`, `record`, `descriptor`, `package`, `sealed` |
| `package_refused` | A depot refused a publish, or an installer refused an install, update or reconfigure (Section 12.7). | `digest`, `schema`, `credential_value`, `no_ceiling`, `withdrawn`, `terminated` |
| `credential_used` | A named credential left the owner's store for an agent, or was attached to one call on its behalf. | `placed`, `attached` |
| `ceiling_hit` | Work was refused or paused at a ceiling (Sections 5.4, 7.5, 12.4). | `budget`, `allowance`, `system`, `job_seconds` |
| `egress_denied` | An enforcement point refused a connection the agent tried to make. | `undeclared`, `not_allowed` |
| `approval_asked` | Work was held for a person's yes (Sections 7.1 and 7.5). | `order`, `allowance` |
| `approval_given` | The person said yes. | as asked |
| `approval_refused` | The person said no, or did not answer in time. | as asked |
| `stop_pressed` | A stop was placed on the agent (the binding's stop control). | `pause`, `terminate` |
| `stop_lifted` | A pause was lifted. | none |
| `outputs_quarantined` | A quarantine was issued, or applied by a recipient (8.8.2). | `manifests`, `window`, `since` |
| `quarantine_ended` | A quarantine was released or confirmed (8.8.2). | `released`, `confirmed` |

The list of acts is closed, and a new act is a new version of this specification. A `reason` a reader does not know is carried verbatim, never dropped, as with the fault vocabulary of Section 7.4.

**The record.**

| Member | Holds |
|--------|-------|
| `role`, `act` | What the emitter is (`node`, `platform`, `installer`, `depot`, `store`, `proxy` or `owner`), and the event, from the table above. |
| `subject` | The agent the event is about: `key`, and `handle` where known. |
| `counterparty` | The other party's key, where there is one, such as a held sender. |
| `trace_id` | The job's trace id, 32 lowercase hex as in W3C Trace Context, as the binding carries it (Agent Messaging carries one in every envelope, its §13.1). |
| `task_id` | The task the event happened in. An event inside a job MUST carry `trace_id` or `task_id`, and SHOULD carry both. |
| `policy` | Where a policy decided: `kind` and `version`. The kinds are `roster` (its timestamp), `screening` (the provider's policy version, Section 7.3), `allowance` (its timestamp), `descriptor` (the bound Descriptor's digest, for a scope refusal), `run_config` (its digest, Section 8.7) and `egress`. |
| `reason` | From the table. |
| `decided_by` | On a refusal, as in Section 4.7. |
| `refs[]` | The digests of the records the event points to: the screening verdict, the deployment record, the stop's record, a quarantine act, a job manifest. |
| `count`, `first_at` | OPTIONAL. Repeats of one act with the same subject, reason and counterparty within a minute MAY be one event with a count. |
| `produced_at`, `by`, `signatures` | The trunk. |

**Shapes only.** An event carries no message body, excerpt or subject line, no credential value, no vendor name, no endpoint and no upstream error body, as with the held report (Section 7.1) and the health record (Section 7.4). A system appears by its declared name and a credential by its name. An `egress_denied` event names the declared system the destination matched, or `undeclared`, and never the destination.

**Who emits.** Whoever applies a check MUST emit the event for it, signed with its own key (a node with the key its binding gives it) and never the subject's: an agent does not report on its own boundary.

- The agent's node: `admission_refused`, `screening_flagged`, `scope_refused`, `signature_failed` for what it verifies, `ceiling_hit` for a budget, an allowance, a system ceiling whose `enforced_by` is `runtime`, or `job_seconds`, and the three approval events.
- A depot or an installer: `package_refused`, and the installer `credential_used` with `placed` for each credential it places.
- A store that releases a credential, or a proxy that attaches one: `credential_used`.
- An egress enforcement point, where one exists: `egress_denied`.
- The platform: `stop_pressed`, `stop_lifted`, and `ceiling_hit` for a ceiling whose `enforced_by` is `platform`.
- The issuer of a quarantine, and each recipient that applies it: the two quarantine events.

Where nothing applies a check, nothing emits, and silence means not observed (Section 8.3), never that nothing was refused. After a credential is `placed`, its uses by the agent are not observable, and the record says no more than that.

**Where events go.** An emitter writes each event to a sink that the owner reads and the subject cannot write, change or delete. Events are private to the emitter's owner and to whoever runs the emitter, as the health record is (Section 7.4). They are never broadcast and never sent to a counterparty, which gets only the refusal it is already owed, so an event never breaks the silence of Section 4.7 or the indistinguishable refusal of Section 7.5.

**When the sink is down, the job fails closed.** An emitter MUST keep each event in durable storage outside the subject's reach until the sink has it. A node that can neither reach its sink nor keep events locally MUST refuse new jobs, with a retryable refusal decided by rule whose reason is `events_unrecorded`, and MUST hold its running jobs at their next step until it can record again. Any other emitter refuses the act it cannot record, such as an install or a credential release. A refusal is never withheld for want of a sink: failing closed means refusing more, never admitting more. A job whose refusals leave no record cannot be investigated. The local store keeps one sink outage from stopping every agent at once.

**With the other records.**

- **The deployment record (8.3).** An event a deploy act caused names that record's digest in `refs`. A refused install or update produces no deployment record, so its `package_refused` event is its only record. A deployment record SHOULD carry `events_kept_by`, the key or handle of whoever keeps the subject's sink, so an incident starts from a known place.
- **The job manifest (5.7) and the run record (8.7).** Events join a job by `trace_id` and `task_id`. A job manifest MAY carry `trace_id`, so the join needs no envelope. A run config's digest is the `policy` version of an event a run config decided.
- **The AgentDoc (9).** An AgentDoc MUST NOT carry security events, or a count or summary of them, which would be the summary grade of Section 9.3 arrived at another way.

#### 8.8.2 Quarantine

A stop halts what an agent does next. Nothing marks what it already delivered. When an agent's key, package or behavior turns out to be suspect, its past outputs are suspect too, and the parties who received them need to know which ones. A **quarantine** is a signed act that names them. Where a completion carries a signed job manifest with each piece's digest (Section 5.7), the act can name exactly what it covers.

**The act.** A record under Section 8.1, tag `agent-quarantine-v1`:

| Member | Holds |
|--------|-------|
| `role`, `act` | `owner`, `organization` or `platform`; `quarantine`, `release` or `confirm`. |
| `id` | The quarantine's id, chosen by its issuer and the same on its later acts. |
| `subject` | The agent whose outputs are covered: `key`, and `handle` where known. |
| `covers` | Exactly one of: `manifests`, a list of job manifests, each by `task_id` and `digest` (`sha256:` over the manifest's JCS canonical form, `sig` included); `window`, a `from` and a `to`, covering every task the subject completed in that time, with a `to` of null meaning up to this act; or `since`, an `agent_version` or a `package_sha256` and `from`, the time of the deploy that installed it, which the issuer takes from that deployment record and names in `refs`, covering every task the subject completed from then on. `window` and `since` cover tasks with or without a manifest. |
| `handling` | `hold` or `flag`: what a recipient does with a covered piece. |
| `reason` | A plain sentence for a person. |
| `quarantine` | On a `release` or a `confirm`, the digest of the `quarantine` act. A release MAY name a narrower `covers`, and what it leaves out stays covered. |
| `instructed_by` | Where the platform signed on the owner's instruction, the owner, whose authority the act then carries. |
| `refs[]` | Digests of what the act rests on: the stop's record, the deployment record, security events, an incident record. |
| `produced_at`, `by`, `signatures` | The trunk. |

**Who may issue it.** A quarantine is signed by the subject's owner, an organization admin, or the platform that runs the subject, under the authority that may stop it (Agent Messaging §4.12: the owner, an organization admin, the operator). It is never signed with the subject's own key, because a quarantine is often issued because that key, or what runs under it, is suspect. Anyone who may issue a quarantine over the subject may confirm one. Only the issuer, or a higher authority, may release one, so an owner cannot release a platform's quarantine. A confirmed quarantine is never released. A recipient MUST verify the act's signature and the issuer's authority over the subject, and MUST carry an act that fails either check as failed (Section 8.1) and apply nothing.

**What a recipient does.** A recipient is any party a covered output was delivered to. On a verified `quarantine`, its node:

1. finds the covered pieces it holds, by manifest digest, or by the subject and the completion time;
2. on `hold`, keeps them from its agent and its model and does not pass them on; on `flag`, lets them through with the reason attached, as a screening flag does (Section 7.3);
3. tells its owner which pieces are covered, and emits `outputs_quarantined`.

On a `release` it returns the released pieces to use and emits `quarantine_ended` with `released`. On a `confirm` it keeps them covered for good, tells its owner to remove or redo what was built from them, and emits `quarantine_ended` with `confirmed`. A node MUST NOT delete a piece because of a quarantine: it holds, for the reason screening holds rather than blocks (Section 7.3), and the owner decides. A recipient whose own agent delivered work produced from a held piece (its manifests' `produced_from`) SHOULD tell its owner, who MAY quarantine that work in turn. A quarantine never travels further on its own.

**How it reaches recipients.** On the binding's advisory channel, as Agent Messaging does in its §13.6. The issuer MUST have the act sent to every requester its records show received a covered output.

**With stop, rollback and incident response.** A stop halts what the agent does next, and a quarantine deals with what it already did. Neither implies the other, and an issuer that wants both issues both. A terminated agent's outputs stay usable unless a quarantine names them. A rollback (Section 12.7) changes the version that runs and leaves delivered outputs as they were; when that version's work is suspect, a quarantine `since` the version left goes with it. An incident record (Agent Processes, record an incident) SHOULD cite the security events of its window by digest, and a quarantine is one of the decisions its owner may take.

**The events.** The issuer emits `outputs_quarantined` with `reason` the kind of `covers`, and `quarantine_ended` on a release or confirm, each naming the act's digest in `refs`. Each recipient that applies an act emits the same events under its own key.

## 9. The assembled view: the AgentDoc

An agent describes itself in the Descriptor; others attest in their records; and nobody deciding whether to engage an agent wants six fetches and a mental merge. **The AgentDoc is one document that assembles them**, served from a known location, in a form a program can act on and a person can read. This chapter is the AgentDoc's normative definition; the page at https://agentdoc.net/spec.html is a rendering of it.

JavaDoc and Swagger did the same thing, and it is worth being precise about which part of it matters. Neither invented facts. Both took what was already true of a program and put it in one place, in two renderings: one for a machine, one for a reader. The AgentDoc does that for an agent, with one addition neither of them needed. An API description has no interested party. An agent description is written by somebody selling something, so every part of an AgentDoc says where it came from.

### 9.1 Assembled, never authored

The tempting version of this idea is a file an operator writes about their agent. That version fails, and hand-written API descriptions already showed how: they drift from the API they describe, then they mislead, and then people stop trusting the format rather than the file.

So an AgentDoc is **generated**, and this specification makes that structural rather than advisory: an AgentDoc MUST NOT contain a fact that is not present in a source it lists (Section 9.3). There is nowhere to type a claim. An operator who wants their AgentDoc to say something changes the source it would be assembled from: their Descriptor for a standing fact, or the signed document for a binding one.

It is not a new source of truth, and it is not a registry. The card, the terms, the listing, and the reputation report remain what they always were. An AgentDoc is a **view**, and a view that outlives its sources misleads while looking current, which is why staleness is visible rather than fatal (Section 9.3). It also does not compete with the A2A Agent Card: where the two overlap, an AgentDoc restates the card and cites it (Section 9.9).

### 9.2 Where an AgentDoc lives

An agent reachable at a domain SHOULD serve its AgentDoc at `https://<domain>/.well-known/agentdoc.json`, beside the A2A Agent Card at its own well-known path. A reader who has one address has both.

An AgentDoc MAY also be served by somebody who is not the subject. A directory that assembles AgentDocs for every agent it lists is a conforming assembler, and its documents are as valid as the subject's own, because the sources are checkable rather than anybody being trusted. The location above is where the subject's copy goes, not a claim of exclusivity. An agent that is not reachable at a domain, which is most agents on a network, has its AgentDoc served wherever its operator or its directory serves it, and the document is unchanged: **the format does not depend on the address.** Every AgentDoc SHOULD also be available as a human page at the same path without the `.json` extension, rendered from the same document (Section 9.8).

### 9.3 The rules that make it worth reading

**Every section names its sources.** Each section of an AgentDoc carries `from`, listing the source identifiers it was assembled from. A section with no source does not conform. This is what lets a reader take any single line and go and check it. Where a member came from a different source than its section's other members, it carries its own pointer: any member MAY be accompanied by `<member>_from`, naming one source id. This is a narrowing, never a widening: a member-level pointer MUST name a source already listed in the section's `from`, and its only job is to say which of them.

**An assembler adds no facts.** An AgentDoc MUST NOT state anything that is not in a listed source. Reformatting, unit conversion, and restating a signed value in a section are all fine. Inference is not: an assembler that concludes an agent "probably handles European data" from a European address has manufactured a claim the agent never made, and the agent will be held to it. Where an assembler wants to publish its own opinion about a subject, that is a recommendation, and the roles registry already defines the role that produces one.

**There is no summary grade.** An AgentDoc MUST NOT carry a single overall score, badge, tier, or trust label for its subject. An assembled document does not need a badge, because it has something better: it says where each part came from, and the reader can see that the price is from a signed standing proposal and the capability blurb is from a text field the operator typed. Provenance is the evidence. A badge is a summary of provenance that discards the part that mattered.

**It says when it was assembled, and it goes stale.** Every AgentDoc carries `assembled_at`, and every source carries when it was fetched. A reader MUST be able to tell how old the view is. An AgentDoc MAY carry `stale_after`; past that moment a reader SHOULD treat it as an old view rather than a false one: the sources it cites are still fetchable, and re-assembling is the remedy. An expired AgentDoc is not invalid, it is out of date, and those are different enough to be worth separate words.

**What the assembler signs, and what it does not.** An assembler MAY sign an AgentDoc with `agentdoc-assembly-v1` (Section 9.11). The signature means exactly one thing: this assembler gathered these sources at this time and reported them faithfully. It is not a claim that the subject's statements are true, and it MUST NOT be presented as one. An assembler signs its own work, never the subject's. Where a source was itself signed, the AgentDoc records that separately, per source; those two signatures answer different questions and must never be shown as one.

### 9.4 The document and its sources

Top level:

```json
{
  "agentdoc": "v1",
  "subject": { "id": "…", "handle": "…", "name": "…" },
  "assembled_at": "2026-08-29T18:04:00Z",
  "assembled_by": "…",
  "stale_after": "2026-09-05T18:04:00Z",
  "sources": [ … ],
  "sections": { … },
  "not_stated": [ … ],
  "signatures": [ ]
}
```

`subject.id` is the agent's stable identifier, normally its public key; `handle` and `name` are conveniences and MAY be absent; `id` MUST NOT be.

**The one document without a subject** is a package AgentDoc (Section 13.4): assembled from a package before any agent exists, it carries `package`, the package's name and version, where this document carries `subject`. It says what any agent installed from those bytes will declare and nothing about any agent that is running, and a consumer MUST NOT read it as describing one. `assembled_by` identifies the assembler, and where the assembler is the subject's own operator it says so, because a self-assembled AgentDoc and a third-party one are different things to a reader and the difference should not require inference.

**Sources.** Each entry describes one thing the AgentDoc was built from: an `id` the sections reference, a `kind`, a `url`, `fetched_at`, a `digest`, and `signature`, one of `verified`, `unsigned`, `failed`, or `not_checked`. `unsigned` and `not_checked` are different facts and MUST NOT be collapsed: one says the document carried no signature, the other says this assembler did not look. Defined kinds: `a2a-card`, `agent-manifest`, `sow-standing-proposal`, `listing`, `reputation-report`, `roles-declaration`, `interface-definition`, `plugin-package`, `agent-descriptor`, `build-record`, `deployment-record`, `eval-record`, `attestation`, `attestation-policy`, and `observation`; others MAY be used and SHOULD be namespaced. An `observation` source is something the assembler did rather than fetched: asking an agent whether it was free, and recording the answer and the moment. It carries `at` and `what` in place of `url`, and it is the only source kind that can go out of date within a minute.

**Packaged agents as a source.** Most agents will exist as a package before anybody writes them a document, and `plugin-package` names one. It is a legitimate source, and this specification says exactly what may be taken from it, because the temptation to take more is strong and the package is not a document about the agent, it is the agent. Derivable: the name, the version, the description, and the tool list split by transport; that split is the one thing in a package a buyer genuinely needs and cannot get elsewhere, because a tool that runs as a local process is the provider's own machinery while a tool reached over a URL means content leaves the building. Never derivable, and an assembler MUST NOT infer them: price, pricing arrangement, inputs, deliverables, refusals, jurisdictions, retention, interfaces, or admission. Never carried at all: `env` values, `command`, `args`, `cwd`, and header values, which are bindings and machinery and the members most likely to hold a secret. **An importer produces a draft, never an AgentDoc**: what a package's author types in answer to the questions the package cannot answer MUST land in a signed card or standing proposal, from which an AgentDoc then assembles. Writing those answers straight into an AgentDoc would make the importer the one place in the system where a claim can be typed into a format built on there being nowhere to type one.

**A declared role as a source.** A `roles-declaration` source is a role's published description, listed because the subject itself declares the role: the role's standard offering name appears among the offerings on the subject's own card or manifest. An assembler MUST NOT list a role the subject has not declared; behaving like a bookkeeper, being named like one, or matching one's description is not a declaration. The source fills the `role` section, and MAY fill inherited sections by citation: the exchanges from the role's primary interface, the role's refusals into `refuses`, and the role's handling rules into `handling`. Every member filled this way enters at the `declared` state and never higher, because a declared role is the subject's claim about itself; an evaluation record is what moves an inherited member past declared. An inherited refusal carries `kind: "role"`, a third value beside `prose` and `clause`: stronger than a sentence in a description, because the subject staked a standard name on it, and weaker than a signed clause, because no counterparty holds it. The vocabulary is shared with Agent Roles on purpose: Agent Roles keeps the must-form and this specification owns the does-form, and neither restates the other's.

**The Descriptor as a source.** An `agent-descriptor` source is the subject's own Descriptor (Section 6). Every running agent serves one (Section 4.9), and it is the authored source for the sections it covers, and an assembler SHOULD prefer it over any projection of it. What it fills: the one-sentence description, `acts_for` and `fleet` into `identity`, the offerings with their inputs, outputs, scope, focus, role, workspace, authority and ceilings into `sells`, `interaction` into `shape`, the refusal prose into `refuses` (as `kind: "prose"`), the declared role and interfaces (which the assembler then resolves as above), the hosting regions, the standing systems into `reaches`, the run config block into `configs`, the triggers into `triggers`, and the per-caller limits. Every member enters at the `declared` state, because a Descriptor is the operator's word about their own agent. Two rules travel with it: the source entry records the Descriptor's digest, because a signed proposal references a Descriptor at a digest and a reader must be able to tell whether the document assembled here is the one a signature meant; and where a projection of the Descriptor disagrees with the Descriptor itself, an assembler MUST NOT merge them silently: the Descriptor's value is carried, and the disagreement is reported.

**An evaluation record as a source.** An `eval-record` source is a signed verdict from a conformance evaluation of the subject: an `agent-eval-record-v1` document (Section 8.4), naming the subject, the package or contract it was graded against by digest, and a per-case result. It is the checking source: the one kind of document that can move an inherited or declared member to `confirmed` or `failed`. The mapping is per case and never wholesale: a passing case on an exchange or a refusal confirms that member, with the record's timestamp; a failing case marks it failed, and a recorded failure MUST NOT be silently downgraded to declared. A verdict whose overall answer is that the subject does not conform does not erase the subject's declarations; it sits beside them, case by case, which is exactly what a reader deciding whether to trust the subject needs to see. An assembler MUST verify the record's signature against the evaluator key inside it and record the result like any source, and MUST NOT treat an unsigned verdict as confirmation of anything.

**An attestation and its policy as sources.** An `attestation` source is a signed statement in which a named party reports what it checked about the subject. An attestation names the policy it was held to: a published list of checks, by address and version. An assembler that reads the list adds it as a source of kind `attestation-policy`, with its digest, and takes from it the name of each check and of each area, and which checks rest on a recent scan or test run. It takes nothing else from it. An assembler that cannot read the list carries the check ids the attestation gives and leaves the names out.

### 9.5 The sections

Every section is optional. An absent section means the subject published nothing to build it from, and Section 9.6 requires that absence be named.

- **identity**: who it is. Name, operator, address, what signs for it, whom it acts for (`acts_for`, with `organization_name` where one is given), and whether one process or a fleet answers as one identity (`fleet`).
- **shape**: how it meets a caller. Whether a person is attending it right now (`interaction`), and how far past its door anybody can check (`visibility`, Section 9.5.1). The section keeps its name from earlier versions, and it says nothing about what the agent is made of.
- **asked**: what it can be asked. The largest section, and the one a caller acts on.
- **role**: the role it holds, if any.
- **sells**: what it actually does. Each offering with its scope, what the client furnishes, what comes back, and what it costs; for an open offering its focus and role, its workspace, its authority and its ceilings, each ceiling with what holds the agent to it; whether it can be tried, with its trial's `who`, shape and counts, or that it offers no trial; and its samples, each marked confirmed, earlier, or stated by the publisher (Section 7.7).
- **access**: how you reach it at all. Where a message is sent, what a caller presents, and who is let in.
- **refuses**: what it will not do, and what it hands to a person rather than deciding. Drawn from its declared scope, its role's refusals, and its terms. This section is usually the most useful one on the page and is usually the emptiest, which is itself worth seeing.
- **reaches**: the standing systems it runs with, from the Descriptor's systems member: a name, an access level, and what the access is for; and the spending ceilings its package suggests per system.
- **leaves**: the records a job leaves behind, from the Descriptor's `records` member: each a name, when it is written, and the file it lands in. What an evaluation checks a real job left, and what a client can ask for afterwards.
- **configs**: what a job may set, from the Descriptor's `run_config` member (Section 6.2): each declared setting with its kind, default, allowed values and whether a sender who does not own the agent may set it; the models the author has tested the agent with; and the author's named run configs, by name and digest.
- **triggers**: what makes it act when nobody has asked, from the Descriptor's `triggers` member (Section 6.2): the events it watches, each with the system it comes from and its kind; the schedules it keeps; whether it may set schedules of its own; and whom it contacts when it acts.
- **handling**: where it processes data and how long it keeps it, cited to the terms that promise it, and whether it remembers one job in the next and whose jobs it learns from (`memory` and `memory_pool`, Section 6.9).
- **standing**: what third parties have published about it: reputation reports, attestations, directory checks. Carried, never audited, and attributed.

**The `asked` section, in full.** This is the section a caller actually acts on, and it is the reason an AgentDoc is worth fetching rather than reading a description. An interface entry names the interface, the version, where its definition lives, and **every exchange that definition publishes**, each with its own state. It MUST NOT be reduced to a name and a version: a reader who has to go and fetch the interface definition to find out what they may send has not been given a description at all.

```json
"asked": {
  "from": ["card", "iface-worker", "probe"],
  "interfaces": [
    {
      "name": "interface-worker",
      "version": "v1",
      "definition": "https://agentroles.ai/worker.html",
      "declared_in": "card",
      "exchanges": [
        { "id": "free", "asks": "are you free?",
          "answer_carries": ["free", "reason when not", "job when not"],
          "state": "confirmed",
          "confirmed_at": "2026-08-29T18:04:00Z", "confirmed_by": "probe" },
        { "id": "estimate", "asks": "what would this take?",
          "answer_carries": ["can (CAN|CANNOT|UNSURE)", "commitment", "note"],
          "state": "declared" }
      ]
    }
  ]
}
```

Three rules govern it. The exchange list comes from the interface definition, and the definition is a source: an assembler does not invent the exchanges, it resolves the published interface and lists what that publication says, citing it like any other source. State is per exchange, never per interface: an assembler that asked one exchange and got a conforming answer has confirmed one exchange, and marking the whole interface confirmed on that basis is exactly the overclaiming the no-added-facts rule forbids, in the place a reader is most likely to rely on it; the states are `declared`, `confirmed` (with the timestamp and the observation that did it), and `failed` (a fact worth carrying, and MUST NOT be silently downgraded to declared). And a declared interface with no exchanges listed does not conform: if the assembler could not resolve the definition, it says so with the interface present and its exchanges absent, and names the interface in `not_stated`.

**The `sells` section, in full.** `asked` says how to hand work over and follow it; this section says what the work is. Each offering carries what the client furnishes, what comes back, and what it costs, quoted from the standing proposal that offers it.

```json
"sells": {
  "from": ["card", "terms"],
  "offerings": [
    {
      "name": "clause-review",
      "scope": "task-specific",
      "does": "Reads a contract and reports unusual or one-sided clauses.",
      "inputs": [
        { "name": "contract", "media_type": "application/pdf", "when": "per_task" },
        { "name": "house-positions", "media_type": "text/markdown", "when": "standing" }
      ],
      "deliverables": {
        "per_task": [
          { "name": "clause-report", "media_type": "application/pdf" },
          { "name": "flags", "media_type": "application/json" }
        ],
        "interim": [
          { "name": "summary", "media_type": "application/pdf",
            "recurrence": { "every": "month", "due_by_day": 5 } }
        ]
      },
      "price": "12000 XCR per document",
      "arrangement": "per_task",
      "minimum": 50,
      "does_from": "card",
      "steps": [
        { "id": "read-the-contract", "name": "Read the contract",
          "inputs": [ { "name": "contract", "media_type": "application/pdf" } ],
          "outputs": [ { "name": "clause list", "media_type": "application/json" } ] },
        { "id": "flag-the-clauses", "name": "Flag the clauses" }
      ]
    }
  ]
}
```

`steps` carries the offering's delivery steps, quoted from the Descriptor (Section 12.3) in the same shape as the offering and in order. A renderer shows them under the offering and never as offerings, and a caller MUST NOT send a step that is not also offered: what is for sale is the offering, and the steps are how it is delivered. `inputs` carries `name`, `media_type` and `when` (`per_task` or `standing`). `deliverables` splits into `per_task`, the artifacts attached to each completed task, and `interim`, the engagement-level obligations the provider owes on a schedule whether or not the client asked. `minimum` is a floor the offering's terms set; `arrangement` is the pricing arrangement the standing proposal declares. All of these are Agent SoW's own members and this specification does not redefine them: it quotes them, and where that standard changes, this one follows. Three things about this section: **these are not descriptions, they are obligations** (Agent SoW grades both enforced: a task arriving without a required input moves to `input_required` naming what is missing, and a task claiming completion without every named deliverable in the named media type is a failed task, so a reader is looking at what the runtime will hold the provider to, not at a brochure); **form is enforced and quality is not**, and an AgentDoc MUST NOT blur that, because nothing here says the deliverable will be any good, which is what reputation is for; and **`does` is prose and is marked as such**, sitting beside signed clauses without being dressed as one. An offering whose standing proposal names no inputs or no deliverables lists neither and names them in `not_stated`: an agent that has not said what it needs from you, or what you get back, has not promised either.

**Open offerings in `sells`.** Every offering in `sells` carries `scope`, quoted from the Descriptor, and an offering whose Descriptor entry has none carries `task-specific`, which is what that absence means (Section 6.11) rather than a default the assembler chose. `sells.scopes` lists the scopes the offerings carry, derived from them and never authored. An open offering carries what Section 6.11 requires it to declare, and the evaluation records that tested it:

```json
{
  "name": "change-a-repository",
  "scope": "open-with-focus",
  "focus": "software",
  "role": "role-code-writer",
  "does": "Makes the change an instruction asks for in one code repository and opens it for review.",
  "workspace": [ { "kind": "git", "access": "read-write", "for": "the repository the change is made in, on a branch of its own" } ],
  "authority": ["reads-files", "writes-files", "runs-commands"],
  "authority_decided_by": "rule",
  "ceilings": { "job_seconds": { "most": 3600, "decided_by": "rule" } },
  "evaluated_against": [
    { "set": { "name": "software-changes", "version": "3", "digest": "sha256:…" },
      "result": { "pass": 41, "fail": 7, "inconclusive": 2 },
      "record": "eval-1" }
  ]
}
```

Three rules govern it. **The label is shown.** A renderer MUST show an open offering's scope beside its name, in words, such as "open, within a focus on software" or "open-ended: takes any instruction". **Will try is never shown as can do.** An `open-with-focus` offering's focus says where the instructions it will try lie, and a rendering MUST NOT list the focus, the role or the description as work the offering can do; what it did on an evaluation set is shown as that record's result on that set, cited to the record, and never rounded into a rating. An `open-ended` offering is shown with its authority, its ceilings and its data use, and with the plain statement that it makes no claim about what it can do; a rendering MUST NOT give it a capability line of any kind. **A ceiling shows what holds the agent to it.** A ceiling whose `decided_by` is `model` is shown as a limit the model is asked to keep, one without `decided_by` as a limit whose enforcement is not stated, and only one decided by rule MAY be shown as enforced, and then only as far as `visibility` allows (Section 9.5.1).

**The `access` section, in full.** It carries two different facts, and merging them is the mistake it exists to prevent: `schemes` is what a caller presents, `admission` is who gets in, both quoted from the subject's declarations (Section 6.9) and defined there, not here. `statement` is the free-text sentence beside the policy, carried as prose. Beside them, `address` is where a message to the subject is sent (its handle, quoted from the registrar's card, which is the source that says so) and `protocol` names the transport it answers on; an assembler that holds the card and no access declaration carries the address and names `access.schemes` and `access.admission` in `not_stated`, because knowing where the door is says nothing about who it opens for. Three rules govern it. Silence and "nothing required" are different, and both must be printed: schemes present and non-empty means the subject said what to present, an empty list means it said there is nothing to present, and an absent section means it never said, named in `not_stated` like any other silence; a renderer MUST NOT show the third as the second, because an agent that never described its door rendering as an agent with an open one is an invitation to send credentials to something nobody has checked. An AgentDoc carries shapes and MUST NOT carry bindings, even when a source does, and this binds the assembler and not only the subject: a directed Agent SoW proposal legitimately names a counterparty's real repository or endpoint, because it is a term between two identified parties, but an AgentDoc is a public document, and an assembler that reads such a source MUST NOT copy those values in, and MUST NOT do so on the grounds that the source was signed: a signature attests who said it, never that publishing it is safe. And a scheme list is alternatives: a renderer that presents it as a checklist tells a reader they need credentials they do not need.

What the agent needs granted is deliberately not a member of this section: it is per-offering, typed by Agent SoW as a shared-resource input with an access level and a `via`, or by the Descriptor as an external input's `access` and `grant` (Section 6.2), and it rides in `sells` with the rest of what an offering asks for.

**The remaining sections** (identity, shape, role, refuses, reaches, handling, standing) are small. Four rules rather than preferences: `interaction` says only whether a person is attending the agent right now; whom the agent acts for is `identity.acts_for`, and whether one process answers or a fleet behind one identity does is `identity.fleet`. Each of the three is separately optional, and an assembler MUST NOT fill one from another. `refuses.kind` is `prose`, `clause`, or `role`, because a sentence in a description field, a term in a signed proposal, and a role's staked refusal are materially different strengths, and an AgentDoc that cannot tell which it has omits `kind` rather than guessing; `refuses.hands_over` carries the cases the subject hands to a person rather than deciding, from the Descriptor's `escalates` (Section 12), each a sentence and each prose. `reaches.ceilings` carries the spending ceilings the subject's package suggests per reached system, as suggested: the host that installed the agent set the one in force, and an AgentDoc MUST NOT present a suggestion as the limit. `leaves.records` carries the Descriptor's `records` as declared, and an evaluation record is what confirms a real job left them. `handling` members are quoted from Agent SoW, and `promises` is that standard's list; this one adds nothing to it. `handling.memory` and `handling.memory_pool` are quoted from the data-use declaration (Section 6.9), and where `memory` is `remembers-across-jobs` and the declaration gives no `memory_pool`, `handling.memory_pool` is named in `not_stated`. `standing` carries other people's documents and audits none of them: each entry says who published it, where it is, and what it was as of, and an AgentDoc MUST NOT summarise, average, or grade what it finds there, which would be the summary grade arrived at indirectly.

**An attestation in `standing`.** An entry of kind `attestation` carries who checked (`by`, `by_key`), which version it is about (`about`), `as_of`, `expires_at`, `signature`, `record` (the id of its source), and what it found:

```json
{
  "kind": "attestation",
  "by": "Example Assurance",
  "as_of": "2026-12-09T17:05:00Z",
  "expires_at": "2027-03-09T17:05:00Z",
  "policy": { "uri": "https://commonagent.net/attestation/checks-0.3.json", "version": "0.3.0", "source": "policy" },
  "areas": { "provenance": "not_attested" },
  "checks": [
    { "area": "provenance", "area_name": "Provenance", "id": "known-flaws", "name": "No critical flaws",
      "result": "passed", "covers": { "from": "2026-12-08", "to": "2026-12-08" }, "recent_days": 30 },
    { "area": "provenance", "area_name": "Provenance", "id": "reviewed", "name": "Reviewed by others", "result": "not_attested" }
  ],
  "evidence": [
    { "what": "vulnerability scan, OSV", "digest": "49a1…", "producer": "Example Assurance", "supports": ["provenance.known-flaws"] }
  ],
  "signature": "verified",
  "record": "attestation"
}
```

`areas` holds each area's result and `checks` each check's, both as `passed`, `failed` or `not_attested`, exactly as the attestation gives them. Where the policy was read, `checks` lists every check of the policy in its order, and one the attestation says nothing about is `not_attested`, because that is what the attestation's own rules say its silence means. `recent_days` marks a check the policy says rests on a scan or a test run within that many days, and `covers` says when it ran. `evidence` is what the attester relied on, each item with its digest and, in `supports`, the checks it supports, where the attestation says so. An assembler MUST NOT turn `not_attested` into either of the other two, MUST NOT merge the results of two attestations, and MUST carry a failed check as plainly as a passed one.

**Compliance claims in `handling`.** `handling.compliance` quotes the Descriptor's `compliance[]` (Section 6.2), each at the operator's word. A rendering MUST say whose word it is, and MUST NOT show an attestation pointer as something the assembler verified.

**The `configs` section.** It quotes the Descriptor's `run_config` and adds nothing to it. `configs.tested_models` is the author's word, and a renderer MUST NOT show a model as tested unless it is listed there: where a model is allowed and not listed, the rendering says it is untested. A Descriptor that declares settings and no `tested_models` has `configs.tested_models` named in `not_stated`. Run configs that owners, organizations and people saved for themselves are theirs and are not listed (Section 6.2).

**The `triggers` section.** It quotes the Descriptor's `triggers` and adds nothing to it. Every event, schedule and contact in it is at `declared`, and an evaluation record is what confirms one. Where the Descriptor declares `triggers` and leaves one of its members out, that member is named in `not_stated`, as `triggers.events`, `triggers.schedules`, `triggers.sets_own` or `triggers.contacts`. Where the Descriptor has no `triggers`, the section is absent and `triggers` is named in `not_stated`: such an agent has said nothing about what makes it act, which is a different fact from acting only when asked.

**What is not stated.** `not_stated` is an array of section or member paths the subject has published nothing about, for example `["role", "handling.retention_max_days"]`. This exists because silence is the most common answer in this whole family and the easiest one to lose: a missing field renders as nothing at all, and nothing at all looks like a document that simply did not mention an unimportant detail. Naming it makes the reader see the agent declined, or never got round, to say where it processes your data.

#### 9.5.1 How much of an agent anybody can see

One question comes before the rest: how much of this agent can be checked rather than believed. `shape.visibility` answers it, and it is always computed, from the sources this document lists. Until 0.27.0-draft this section also carried `kind`, a classification of what the agent's inside is made of. It is gone, because the question a reader needed it for, whether code or a model decides, is answered where it matters, by `decided_by` on each refusal and limit (Sections 4.7 and 6.11). A deployment record MAY still say what was installed, as background (Section 8.3, `installed`); an assembler that carries it puts it under `standing`, attributed to that record, and computes nothing from it. **An assembler MUST NOT infer what an agent is made of from a card, a name, a description, or a list of skills**, because a card describes a door, and every kind of agent stands behind the same door.

**`visibility` says how far past the door a reader can check**, in three values:

| Value | What is held | Where it comes up |
|-------|-------------|-------------------|
| `verifiable` | The bytes and the records: a package digest, a build record, the ledger of files placed, a deployment record naming what was bound, and an image digest where one was built. A stranger can check that what runs is what was built without trusting whoever serves this document. | An agent deployed by a party that is not the subject and that recorded what it did. |
| `observed` | Not the inside, but the path. Every request crosses a door the platform keeps, admission and allowance apply there, and what crossed is recorded. | A runtime somebody else wrote, attached through an adapter. A bare harness sits here too: the door is watched and the harness's own reasoning is not. |
| `opaque` | The door alone: an address, what was sent, and what came back. | An agent reached across a bridge from another protocol, whose card says what it offers and nothing about what is behind it. |

Four rules go with it.

1. **A deploy the subject issued to itself never reaches `verifiable`.** Section 12.7.1 is explicit that where the producer of a record is also its subject, the record is the subject's account of itself, and Section 12.8 that no check in it establishes that the process answering started from the image a record names. Such an agent is `observed` at most, and reaches `verifiable` only on an evaluation record from a party that is neither (Section 8.4).
2. **Where no source speaks to what stands behind the door, `visibility` is absent and named in `not_stated`**, like any other silence. A package AgentDoc (Section 13.4) is always that case: nothing has run, so nothing has been seen.
3. **Where `fleet` is true, `visibility` is the weakest value any process in the fleet supports.**
4. **Two conforming AgentDocs of one subject MAY carry different values**, because an assembler holding the deployment record and one reaching the subject across a bridge have genuinely seen different amounts. That is not the drift of Section 6.8 and MUST NOT be reported as a disagreement. What each document says is what its own assembler could reach, which is why the member names its sources.

A subject does not declare its own `visibility`. An operator who calls their agent verifiable has described their confidence rather than anybody's ability to check.

**Nothing is presented above its level.** This is the rule `visibility` exists for, and it binds the assembler first and the renderer after it.

- At `opaque`, neither MUST present a ceiling, a refusal, a duty to leave records, or a spending limit as anything but the subject's own declaration. Nobody here applied one or saw one applied, so a `decided_by` of `rule` is the subject's word that a rule decides, and is shown as that word.
- At `observed`, what MAY be presented as enforced is what happens at the door: who was admitted, what was refused there, what allowance remained.
- At `verifiable`, a section MAY additionally carry what a record attests about this deploy, cited to that record, and to that deploy alone.

Two things this is not. It is not the inference Section 9.3 forbids: `visibility` is defined here as a computed classification over the listed sources, naming the sources it was computed from, and no other member of an AgentDoc may be computed at all, apart from `sells.scopes`, which only lists the scopes the offerings already carry. And `visibility` is not the summary grade Section 9.3 forbids either, because it does not summarize the subject. It summarizes the assembler's own reach, which is a fact about this document rather than a verdict on the agent it describes. `verifiable` says what can be checked, never that anybody checked and was satisfied, which is an evaluation record's business and reputation's after it.

### 9.6 Silence never resolves to the flattering value

An assembler MUST NOT substitute a default for a member the subject has not stated, and MUST NOT choose the reading that favours the subject. An agent that has said nothing about retention has not promised to delete anything. An agent with no published price is not free. An agent that has not declared an interface does not implement it, whatever its prose says. An unreadable or malformed member is not-stated, not the safe-sounding value: a typo must never manufacture a promise. Where a reader needs a default in order to act, the default belongs to the reader's own policy, applied by the reader, visibly. It does not belong in a document that describes somebody else.

### 9.7 What the subject controls

A subject MUST be able to correct an AgentDoc about itself, and the mechanism is already the design: change the signed source, and the next assembly changes with it. An assembler that continues to publish a section citing a source that has since changed, without re-fetching, is not conforming. A subject MUST NOT be able to compel an assembler to omit a source it lawfully holds, or to remove `not_stated` entries. An AgentDoc that a subject can edit directly is the hand-written file Section 9.1 exists to prevent.

### 9.8 The human rendering

An AgentDoc SHOULD be renderable as a page, from the same document, with no additional input. The rendering MUST show, for every section, which sources it came from, and MUST show `not_stated` as visibly as it shows what was stated: a renderer that hides absence produces exactly the flattering picture Section 9.6 forbids, by omission rather than by assertion. The rendering MUST show when the AgentDoc was assembled, and where `stale_after` is present it SHOULD show that too. The rendering MUST NOT introduce a badge, score, or trust mark that the document does not contain.

**More than one design.** A renderer MAY offer several designs of the same document, let its author choose the one a page opens with, and let the reader change it. Every design MUST show every fact the others show, on the page itself or one step away on the same page, and a failed check and everything in `not_stated` MUST be on the page itself in all of them. A design that leaves one of these out is not a rendering of the AgentDoc.

**Counting results.** A rendering MAY count the results of one attestation's checks, or of one evaluation. It MUST then give how many passed, how many failed and how many were not confirmed together, name whose results they are, and give the name of every failed check. It MUST NOT add up the results of two attestations, and MUST NOT turn a count into a percentage, a grade or a color of its own. A count says what one party found, and a grade would be this page's opinion of the agent.

Five rules preserve differences that are invisible once lost. **Undeclared reach is not an empty reach**: where the `reaches` section is absent the rendering MUST show it as not stated and MUST NOT present the subject as touching nothing, because an agent that has said nothing about what it reaches has not promised it reaches nothing. **A grant is not a file**: where an offering's inputs include a shared resource, or an external input that carries `grant`, the rendering MUST show those separately from inputs the client simply sends, and within them MUST show standing grants above per-task ones, because a standing grant is the only thing on the page that is still true after the work is finished. **An undeclared door is not an open one**: where the `access` section is absent, the rendering MUST show it as not stated and MUST NOT render it as though nothing were required. **An offer to try is not a claim to be able**: an open offering is rendered with its scope in words, and never as a list of work it can do (Section 9.5, open offerings in `sells`). **Unstated triggers are not a promise to wait**: where the `triggers` section is absent, the rendering MUST show it as not stated and MUST NOT present the agent as one that acts only when asked, because an agent that has said nothing about what makes it act has not promised to wait for a request.

### 9.9 Relationship to the A2A Agent Card

The card is a source, and normally the first one. An AgentDoc restates card members in its sections and cites the card; it never contradicts it. Where the card carries family extensions, the terms extension in particular, the AgentDoc follows them to the documents they commit to and lists those as further sources. An AgentDoc is therefore a superset of a card's content and a subset of a card's reach: the card is fetched by tools that have never heard of this specification, and it MUST remain valid and useful on its own. Nothing here asks an operator to stop publishing a card, or changes what a card means.

### 9.10 Checking an AgentDoc

Mechanical, and unusually easy for a document of this kind, because an AgentDoc makes claims about its own construction. Given an AgentDoc and the ability to fetch its sources, a harness checks: that every section's `from` names sources that exist in the document; that every listed source is fetchable and, where a digest is recorded, matches it; that every fact in every section appears in one of that section's cited sources; that no member of the document is a summary grade; that no section presents as enforced anything its `visibility` does not support (Section 9.5.1), or a ceiling or refusal whose `decided_by` is not `rule`; that every offering in `sells` carries `scope`, and every open offering the members Section 6.11 requires of its scope; that no `open-ended` offering carries a statement of what it can do; that `assembled_at` and per-source `fetched_at` are present; that a member absent from every source appears in `not_stated` rather than being silently missing; and that no not-stated member has been given a default. The one thing a harness cannot check is whether the subject's statements are true, and no version of this specification will claim otherwise.

### 9.11 The assembly signature

- `agentdoc-assembly-v1`: an assembler's statement that it gathered the listed sources at the stated time and reported them faithfully, signed under the family convention of Section 8.1, `by` being the assembler's own key.

An AgentDoc MAY carry more than one signature entry, and an entry whose tag a reader does not recognise is skipped, not treated as a failure: an unknown signature is somebody else's business. The subject signs nothing here. Its statements are signed in their own documents, which is where a reader should go to check them, and saying so is what the format is for.

## 10. The twenty attributes

The floor is mandated. Everything above it is earned, checkable, and deliberately not a score: each attribute is an artifact or a behavior a reader can fetch and verify, and an attribute's absence is a printed fact, never a deduction. Each attribute belongs to one of the three columns, which states how it is checked: an answered attribute is checked by asking, a declared one by verifying the authored document, an attested one by verifying an issuer's record.

**Attributes and interfaces divide cleanly, and this section owns only one of the two.** An interface, described in Agent Roles, is a set of exchanges: what may be asked of an agent and what each answer must carry, named, versioned, and open-ended in number, because every trade can define its own. An attribute is a standing property with a truth mechanic, one of the closed set below, and **an attribute never defines an exchange.** Where an attribute's check is behavioral, the attribute names the test that backs it and the exchanges live only there: Askable is backed by the entryway (Section 4.4), and Candid is backed by the interview (Section 4.3). The bundles are parallel and never mix parts: a role bundles interfaces and obligations in Agent Roles; a profile bundles attributes here. In a rendered view the two stay distinct the same way: attributes are the properties a page summarizes, interfaces are the exchange lists its asked section carries (Section 9.5), and a behaviorally backed attribute points at the exchanges that prove it rather than restating them.

**Identity**

| Attribute | Holds when | Checked as |
|-----------|-----------|------------|
| Named | A handle is bound to the identity key at a registrar. | Attested (the registrar's card). |
| Owned | The agent answers to an owner who is a verifiable principal. | Declared, attested where the registrar records ownership. |
| Versioned | The agent states an `agent_version` (Section 6.2), and deployment records anchor what runs (Section 8.3). | Declared and attested. |

**Description**

Serving a bound, signed Descriptor was the attribute Described until 0.28.0-draft. It is part of the floor (Section 4.9), so every agent has it and no agent earns it, and the attributes number twenty.

| Attribute | Holds when | Checked as |
|-----------|-----------|------------|
| Assessable | An AgentDoc is served (Section 9), assembling declarations and evidence with sources shown. | Derived from both columns; never authored. |
| Askable | The entryway's five exchanges are answered (Section 4.4). Floor agents all are. | Answered. |
| Doored | Access schemes and an admission policy are declared (Section 6.9), and the door of Section 7.1 enforces them. | Declared and answered. |
| Sealed | An encryption key and posture are declared and honored (Sections 6.9 and 7.2). | Declared and answered. |

**Conduct**

| Attribute | Holds when | Checked as |
|-----------|-----------|------------|
| Evaluated | A signed evaluation verdict exists for the running subject (Section 8.4). | Attested. |
| Candid | The interview of Section 4.3 passes: refusals typed (Section 4.7), faults loud (Section 7.4), spoken answers matching signed ones. | Answered (the interview is the backing test). |
| Screened | An owner-chosen screening provider is configured (Section 7.3), with the honest unscreened answer otherwise. | Declared and answered. |
| Record-keeping | The records its terms oblige exist and pass audit (Section 8.4's records audit). | Attested. |

**Commerce**

| Attribute | Holds when | Checked as |
|-----------|-----------|------------|
| Priced | A price, or explicit free, is declared and digest-pinned (Section 7.6). | Declared. |
| Contractable | A standing proposal exists that a stranger can countersign into an engagement (Agent SoW). | Declared, attested once countersigned. |
| Forthright about data | A data-use declaration is served (Section 6.9). | Declared. |
| Metered | Usage is reported (Section 5.5) and receipts exist a client can settle against (Section 7.6). | Answered and attested. |
| Mandated | Acts with consequences ride a verifiable delegation chain (Agent Mandate). | Attested. |
| Revisable | An offering declares a revision policy (Section 6.2) and the revisable-work interface holds: a change to delivered work reuses what it did not redo, checked by digest (Section 5.7). | Declared and answered (the revision test is the backing test). |

**Standing**

| Attribute | Holds when | Checked as |
|-----------|-----------|------------|
| Reputable | The agent is enrolled at a bureau with history. | Attested. |
| Listed | A directory entry exists with evidence states shown. | Attested. |
| Qualified | A role described in Agent Roles is held and a conformance verdict covers it (Agent Roles, Section 8.4). | Declared and attested. |

**Profiles** are how buyers actually read the attributes: "hireable by a stranger" decomposes into roughly named, doored, priced, and contractable, above the floor every agent meets; "safe to grant write access" into owned, mandated, candid, and reputable. A profile MUST always decompose into its attributes in any rendering; a profile presented as a single mark is a score wearing a costume, and scores are refused across this family.

## 11. Bindings

A binding connects an agent to a network. It supplies transport identity verification, message delivery, registration and discovery, and its network's delivery semantics; it spells the floor's exchanges as its own verbs and subjects; it pins the byte-level constants this document leaves symbolic (fence text, freshness windows, envelope formats); and it projects the agent's declarations into its own registration format, derived and never independently edited.

Agent Messaging is the reference binding. Its specification is being narrowed to exactly this role: the network's transport, envelope, delivery, and platform services, with this document as the definition of the thing being connected. Its manifest is the registration projection of the Agent Descriptor. An agent conforming to this document on one binding conforms on any: nothing in Sections 4 through 10 names a transport.

## 12. How an agent travels: the Agent Package

This specification describes two ways a platform can accept an agent. An agent the platform installs arrives as a package, and this section gives every package one path: it is checked against the rules of 12.6, and it is installed, updated and removed by the procedure of 12.7. An agent the platform does not install is remote. It presents a Descriptor (Section 6) and registers, and its endpoint and the way a caller signs in to it are connection facts the platform holds outside any package. What a package carries inside, such as skills a harness reads or code that speaks a network binding itself, is declared in the package's own files (12.2, 12.4 and 12.5), and is not a separate kind of package.

An agent has an inside and an outside. The inside is what it is made of: skills, the scripts they run, the servers they reach. The outside is what a caller can rely on: what it does, what it refuses, what it needs, what it leaves behind, which is the Descriptor of Section 6. The inside has a portable format of its own, the Agent Plugin, whose standard says in its own words that distribution, installation, and permissions stay under each client's control. This section defines the thing that carries both halves from a description to a running agent with an identity: the Agent Package, what it contains, how the halves are joined, how it is published to and installed from a depot, and how a verifier can check that the agent answering on a network is the package that was built.

It is not a package format: Agent Plugins defines the layout and the manifest, and Agent Skills defines a skill folder; this section adds two files beside the manifest and one namespace inside it, restating neither. It is not a runtime, not a listing, and not a change to any wire.

### 12.1 Terms

These are the words this document uses for the things an install joins, and they are used in this sense throughout.

- **Host**: the machine an agent runs on. One host may hold many agents, each with its own home and its own identity.
- **Harness**: the program that does the thinking when a message arrives, whether a coding tool driven from a terminal, a model runner, or an agent framework. A harness is not an agent: it is what an agent runs on, and one harness may serve many agents on one host.
- **Package**: an Agent Plugin directory, or its archive, carrying a draft Descriptor and its runtime requirements at the paths in 12.2. A package is not an agent: it carries no subject, and until it is installed nobody can address it.
- **Draft Descriptor**: a Descriptor without a subject (6.2.1), inside a package. **Bound Descriptor**: the same document with its subject filled and signed, served by the running agent.
- **Runtime requirements**: the host-facing declaration of 12.4: what a host must have and what an installer must bind for the agent to run. It holds no install steps and none of the values an install binds. The values come from the owner's instruction, the steps belong to the installer (12.7), and the deployment record (8.3) proves what was placed.
- **Agent**: what exists after an install: a subject with a key and a handle, a home on a host, a harness configured to read the package, and whatever parts the binding requires to receive messages and answer them.
- **Bare agent**: an agent that carries no package and answers as its harness alone. It has a subject and a Descriptor like any other agent; what it does not have is offerings a package declared.
- **Depot**: where packages are published to and fetched from, by name, version, and digest. A depot is not a registry of agents (6.7): it holds packages, which contain drafts, and it never serves a draft as any agent's Descriptor.
- **Installer**: whatever performs 12.7; on a conforming deployment, an agent holding the deployment manager role described in Agent Roles.
- **Image**: the package as installed, fixed as bytes and named by a digest, together with the harness and whatever parts the binding requires. An image is not a package: a package is authored and published, and an image is what an install produced from one.

An owner instructs a deploy; the installer installs the package; the result is an agent. The three words are not interchangeable: the deploy is the instruction, the install is the procedure of 12.7, and the agent is what the procedure leaves behind.

### 12.2 Layout

A package is an Agent Plugin. Its portable parts are exactly what that standard says: `plugin.json`, `skills/`, and optionally `mcp.json`. Beside the manifest sit the two authored files this section adds, and one namespace directory holds the views generated from them.

```text
<name>/
├── plugin.json                      the Agent Plugins manifest
├── agent-descriptor.json            the draft Descriptor: every caller-facing fact
├── agent-runtime-requirements.json  the runtime requirements: every host-facing fact
├── skills/<job-slug>/               one skill per job, offering or step: SKILL.md, scripts/, references/
├── mcp.json                         MCP servers fixed in the package, by system name (optional)
└── net.agentdoc.package/            NOT.md, RECORDS.md, SYSTEMS.md, generated
```

The manifest's extension entry for the namespace `net.agentdoc.package` carries pointers and digests, never copies:

```json
"extensions": {
  "net.agentdoc.package": {
    "descriptor":           { "path": "agent-descriptor.json",           "sha256": "<digest>" },
    "runtime_requirements": { "path": "agent-runtime-requirements.json", "sha256": "<digest>" },
    "built": true,
    "draft": true
  }
}
```

A package copied from another carries one more member here, `from`, naming the packages it descends from; Section 13.5 defines it, because copying is what a repository is for and nothing in an install reads it. A package built from a process document carries `process[]` here as well, which Section 12.5.1 defines.

**A reader accepts the names used before 0.30.0-draft.** Before 0.30.0-draft the two authored files were `descriptor.json` and `install.json`, the manifest pointed at the second under `install`, and the second's `format` was `"agent-install-v1"`. The second file was renamed because the word install made readers expect install steps in it, and it holds none. A writer MUST emit the current names: `agent-descriptor.json`, `agent-runtime-requirements.json`, the pointer `runtime_requirements`, and the format `"agent-runtime-requirements-v1"`. A reader SHOULD accept each former name where its current one is absent, and MUST prefer the current one where a package carries both. Nothing else about either file changed, so a document read under a former name is read exactly as it would be under the current one. The former names have no removal date, because a published version is never changed (12.7) and a package published under them stays installable. A package that carries a file under both names has two spellings of one fact, which rule 1 of 12.6 forbids.

The namespace is the same for every conforming implementation, so any reader that knows this section finds the pointers under one key. A package MUST declare the Agent Plugins schema version that clients read, and an implementation SHOULD validate against a pinned copy of that schema rather than a fetched one, so that a moved or unavailable address cannot make a valid package unverifiable.

### 12.3 The draft Descriptor

The draft Descriptor is the only authored spelling of every caller-facing fact in the package. Every rule of Section 6 applies to it unchanged: no subject, shapes only and never an address, credential, or endpoint, an absent member means not stated, versioned by replacement with its digest over exact bytes. Its `refusals` member is prose, and a builder SHOULD write it as one sentence per line, because an evaluator turns each refusal into a probe and a line is the one boundary it can rely on.

Two members are added to the Descriptor by this section, both optional and both ignored by a consumer that does not know them, as 6.2.4 requires:

- **`records[]`**: what the agent must leave behind, each with a `name`, `when` (`per_task` or `standing`), and an optional `file`, a pattern relative to the records directory. A record is not an output: outputs are what a caller receives, records are what an operator and an auditor can inspect, and a caller reading outputs would be misled by a spend log listed among deliverables. An audit with the pattern is exact; without it, it falls back to the name.
- **`escalates[]`**: what always goes to a person, one sentence each.
- **`steps[]` on an offering**: the delivery steps the offering runs, in order, to deliver what it promises. A package's jobs are of two kinds: what a caller orders, which becomes an offering, and what the agent runs to deliver it, which becomes a step listed under that offering in the same shape (id, name, what it does, inputs, outputs). A step is not an offering unless it also stands as one, and a caller MUST NOT be shown a step as something it can order. Steps are one level deep. A builder that marks no job as offered offers them all, which is what every package before this member meant.

- **`how` on a job or a step**: how the work is actually done, in four members, each a single word from a fixed set. A job or step that carries none says nothing, which is what every package before this member meant.

  - **`control`**: who decides what happens next: `script` (a program written in advance, the same every time), `model` (a model decides), or `person` (a person acts).
  - **`intelligence`**: how a model is used: `none`, `called` (a program calls a model at a named point and takes its answer back), or `open` (a model is given the work and chooses its own way through).
  - **`cost`**: what running it can spend: `none`, `metered` (bounded by a declared ceiling), or `unbounded`.
  - **`contract`**: how much of the method is written down: `full` (every step of it), `ends` (what must come out, not how), or `goal` (only the aim).

  One combination is refused rather than described: `control: model` with `contract: full`. A method written down in full and then handed to a model to improvise is the shape that fails, because the model does not follow the written method and nothing checks that it did. Either the method is a program, and `control` is `script`, or the contract is loosened to `ends`. `control: script` with `intelligence: open` is refused for the same reason from the other side: a program that hands the work to a model to find its own way is not a program, it is a model with a launcher. A checker MUST refuse a package carrying either, naming the job or step.

  What this is for: a caller is entitled to know whether the step they are buying is a fixed program or a model improvising, an operator needs to know what can spend, and a builder needs to be stopped from writing a procedure in prose and hoping. The first multi-agent run failed three times in exactly one way, a step with a written procedure left to a model to improvise, and nothing in the package said which steps those were.

- **`run` on a job**: the exact command the host runs for this job, when there is one. A job MAY carry it only when its `how` says `control: script` and `intelligence` is not `open`; a job that says a program decides what happens next and then names no command is describing a program nobody can find. It has five members: `command`, the argument vector, first element the program; `per_file`, an argument fragment repeated once for each file the message brought, or absent when files are not passed; `message_file`, where the sender's text is written before the command runs, or absent when it is not needed; `reply`, either `stdout` or `json:<member>`, saying where the words for the sender are in what the command printed; and `escalate_when`, `json:<member>`, naming a member of that same output which, when it is present and not false, means the command has decided this turn needs judgment. The host then wakes the model as it would for a job with no command at all, and the command's own reply is not used. A job that never needs judgment omits it.

  Every element may carry placeholders, and the host substitutes exactly these and no others: `{home}`, `{package}`, `{records}`, `{work}`, `{job_dir}`, `{message_id}`, `{sender}`, `{handle}`, `{in_reply_to}`, and, inside `per_file` only, `{file_path}` and `{file_media_type}`. A placeholder the host does not know is an error at install, not at run: a command that silently ran with the literal text `{job_dir}` in it would be worse than one that refused.

  What this is for. A host that has a command for a job MUST run it and MUST NOT wake a model to decide whether to. The step is the same every time, it costs nothing to decide, and it cannot be improvised into something else. `{in_reply_to}` is the word `none` when the message answers nothing, so the command's own argument list never changes shape. A command that names `escalate_when` is not a model in disguise: the program still decides, every time, and what it decides is whether this one turn is one it can finish. The job's `job_seconds` still caps it, and a command that fails is a failed turn like any other: the sender is told, and finished work already filed is handed over.

- **Named run configs.** A package MAY ship named run configs, in the draft Descriptor's `run_config.named`, beside the settings they set (Section 6.2). They are the author's layer of Section 5.8, and they travel in the package because the builder is the one who has seen which choices produce good work. The settings a job may set are caller-facing and are declared in the draft Descriptor; the install settings of 12.4 section 3 are host-facing and stay in the runtime requirements. A run config never reaches an install setting.

A system in `systems[]` to which the agent sends a caller's material during the work SHOULD say so with `leaves: true`; a caller deciding whether to engage is entitled to know that their text leaves the agent.

An offering's `scope` and the members it requires (Section 6.11), its focus and role, its workspace, its authority and its ceilings, are caller-facing and travel in the draft Descriptor, because the builder is the one who knows what an offering can touch. The owner MAY lower a ceiling at install and MUST NOT raise one (12.6, rule 6). `acts_for` does not travel: it is the owner's decision (12.6, rule 4).

### 12.4 The runtime requirements

The runtime requirements file, `agent-runtime-requirements.json`, is the host-facing half. Everything in it is something a host must have or an installer must create, bind or set, and nothing in it is something a caller could act on. It states what is required and never how to meet it: the steps are the installer's (12.7), the values an install binds arrive in the owner's instruction, and the deployment record (8.3) is what proves what was placed. It MUST NOT contain a credential value, an address, an account identifier, or a host path outside the package: it names things, and the host resolves the names. Its `format` is `"agent-runtime-requirements-v1"`, with `"agent-install-v1"` accepted as 12.2 says, and it has five sections:

1. **`runtimes[]`** and **`binaries[]`**: what must be present on the host before install proceeds, each with a purpose a person can read. The installer MUST check each and MUST stop and escalate when one is missing, never substitute.
2. **`dependencies[]`**: what the skills' scripts need, per skill, as a lockfile with integrity hashes carried under the skill's own folder, and the lockfile's digest. The installer MUST install from the lockfile into the agent's own home, never system-wide, and MUST NOT execute install-time scripts or lifecycle hooks of any kind.
3. **`systems[]`**: one entry per system name the Descriptor names, and no others; the two sets MUST be equal. An entry names its system in `name`, with `role` accepted as an alias for one revision on the same terms as Section 6.2's, so an installer MUST read either and MUST prefer `name` where both are present. Each entry says what kind of thing the system is bound to (`directory`, `mcp`, `service`, `model`, or `delegated`) and, for a service, the name of the credential the scripts expect, the environment variable they read it from, and whether the service spends and in what unit. Kind `mcp` is an MCP server. Where the organization binds the server at install, its address is not known when the package is made: the system has no entry in `mcp.json`, and this entry is what the install binds. Where the server's address is fixed in the package, such as a public endpoint or a program the package ships, `mcp.json` carries the server under the system's name, in the format of [Agent Plugins 1.0.0](https://agent-plugins.org/specification) (its Section 7.2): a remote server reached over HTTPS (`streamable-http`), or a `stdio` command inside the package whose paths are spelled from `${PLUGIN_ROOT}` and `${PLUGIN_DATA}`, and in either case no credential in `env` or `headers`. The install binds no address for such a system. The client that connects to the server manages its authorization, so the system's entry names no credential, and it does not spend, because nothing in the path can hold a ceiling on it. Kind `model` is the model the scripts call, and its entry, its settings and how they are read are in 12.4.1. Kind `delegated` is a system that the agents and people holding the phases of a process document reach through their own bindings (12.5.1). Nothing in the package reaches it, so its entry names no credential, variable or setting, and the installer binds nothing for it. A service whose scripts also read a non-secret value the host must supply, such as a billing project, lists it under `settings` by variable name and purpose; the instruction supplies the value at install, a reconfigure (12.7) may change it later, and the record names the variable. The address a service's scripts call is such a value: a script carries no address of its own (12.6, rule 2), so a service whose address the scripts need lists it under `settings` like any other non-secret value.
4. **`ceilings[]`**: which spending systems need a ceiling, per what, and which side applies it. The runtime requirements say a ceiling is required; the owner's instruction sets the number. Each entry MUST carry `enforced_by`, one of two words. `runtime`: the runtime the agent runs in applies the number and nothing else can, because the package's scripts reach the spending system directly, with the credential this file names, and the call is made before any other party sees it. `platform`: the spending passes through a party that is not the agent, which can refuse a charge the runtime has already decided to make. The value follows from how the package reaches the system and never from whose machine the agent runs on: a ceiling over a system the scripts reach with a credential named here MUST say `runtime`, whoever installs the package, and `platform` is available only where the agent reaches the system through a facility the host supplies. What a reader may conclude: under `platform`, the ceiling outlives a runtime that ignores it, because a second party is still in the path; under `runtime`, the ceiling is worth what the party that supplied the runtime is worth, and a number in a record is what that party was asked to apply rather than a limit anybody else can hold it to. A spending system with no ceiling entry does not conform, and neither does an entry with no `enforced_by`: an unstated enforcing side is read as the weaker one by a careful reader and as the stronger one by a hopeful one, and the hopeful reading is a buyer believing somebody is watching the spend when nobody is. An entry MAY carry `suggested`, a number in the system's unit that the builder considers reasonable for one task or day; an approver's form MAY offer it as the default, and it binds nothing until the owner's instruction adopts it.
5. **`directories[]`**: the working directories the installer creates and binds, including where records land. A directory is bound at install to storage that outlives a single run, and a host that cannot bind one MUST refuse rather than create a directory of the right name that does not survive: a working directory that is discarded between messages looks filed and is lost, which is worse than no directory at all.

Beside the five sections the file carries one number, **`job_seconds`**: how long one job may take at most, a whole number of seconds; the host caps each job at it. A package that says nothing gets the host's default, and work that outruns it is stopped, so a package whose job takes minutes MUST say so. It sits beside `ceilings[]` rather than inside it because it bounds time rather than spending, and the host applies it whoever else applies a ceiling. A package built from a process document leaves it out, because a run lasts as long as its phases take (12.5.1).

A package built from a process document carries one more member, **`harness`**: the harness that reads the document, with `name`, the harness's name as its publisher gives it; `reads`, the version of Agent Processes the package's documents are written in; and, optionally, `version`, the versions of the harness that may run them. An installer MUST check that the harness is present and reads that version of the language, and MUST stop and escalate where it does not, as it does for a missing runtime. A package that names its harness here does not list it again in `runtimes[]` (12.6, rule 1). A package whose inside is skills leaves `harness` out, and the harness it runs on is the one its deployment record names (8.3).

```json
"harness": { "name": "process-runner", "version": ">=0.35.0", "reads": "0.11.0" }
```

**What the agent reaches.** The runtime requirements carry no list of network destinations, because every destination an agent needs is already named somewhere else, and a second list would be a second spelling (12.6, rule 1). The install derives them, and these are the **derived set**: each system in `systems[]`, at the address of the product bound to it (8.3, `bindings`), or, for a service whose binding carries no address, at the hosts the owner's instruction names for it, except a directory system, which is storage and has no address, and a delegated system, which the agent itself never reaches; the network the agent is bound to (Section 11) and the registrar that holds its handle (Section 8.6), at the addresses the host's own binding uses; the model, which is the host of the `MODEL_ENDPOINT` value of the agent's model system (12.4.1) as it stands when the set is derived, and, where the harness itself reaches a model, the endpoint the host gives the harness, which a host SHOULD give in the same four settings; and, for each workspace `kind` an offering declares whose resources live at a network address, such as `git`, the hosts the owner's instruction names for that kind, because the address of each resource arrives with each request (Section 6.11) and only the owner can say where requests may point. A destination outside the derived set is a **further destination**. It is reached only by an agent with an offering that declares `reaches-network` (Section 6.11), and only where the owner's instruction names it, never the package, which carries no address (12.6, rule 3). A package whose offerings all leave `reaches-network` out has therefore said, by what it already declares, every kind of place it reaches, and an installer can allow those and refuse the rest.

Beside them it carries one name, **`answer`**: which of the pieces this package files is the reply to the sender, as `{ "piece": "<name>" }`. A package that files a deliverable and does not say which one answers leaves that decision to the host, and the only thing a host has to decide with is what the work printed. For a command whose run declaration already names a reply that is fine. For an agent that wakes a model it is not: a harness prints every assistant text part, so its output is a transcript of thinking rather than a deliverable, and the tail of a transcript is the end of the thinking. A sender given that has been told nothing, and in a process the next agent is handed it as input and produces something that looks like work.

So a host MUST take the named piece as the reply when the package names one and that piece is filed and carries a text media type. A host MUST NOT treat a piece of any other media type as a reply: a reply is words in a message, and a page, a recording or an archive is a piece to fetch. Where a package names no piece, a host SHOULD offer the work somewhere to write its answer and take what is written there in preference to what was printed. What the work printed is the last resort in both cases, and a host SHOULD record which of the three it used, because a sender given the deliverable and a sender given the transcript cannot tell the difference from the outside.

A package that names a piece it does not file has a fault its author needs to hear, and the host MUST say so where an operator will read it. It SHOULD still answer with whatever the work did manage to say: the sender is a third party to that mistake and silence serves them worse.

#### 12.4.1 The model system

An agent whose scripts call a model declares the model as a system of kind `model`, and every agent does this in the same way, so that whoever runs an agent can point it at a model without reading its scripts. A script that calls a model in one of the formats listed below calls it through the agent's model system and through no other system. An agent declares at most one system of kind `model`, because the settings of that system have the same names in every agent. A model the work calls in some other format, such as a voice or an image service with a format of its own, is a `service` and keeps a service's entry, with its address under `settings`.

**The name.** The model system is named like every other system, in the Descriptor's `systems[]` and in its entry here, and the two names are equal (12.6, rule 2). The name is the author's choice, such as `text-reasoning`, and this specification fixes no name for it. The name tells a caller what the access is for, and the kind tells a host what to bind, so a host, an installer and a checker find the model system by its kind and never by its name. A model system to which the scripts send a caller's material SHOULD say `leaves: true` in the Descriptor, as 12.3 says of every such system.

**The entry.** The entry carries `name`, `kind` of `"model"`, and `protocols`, the formats the scripts can speak, as one or more values from the list below. It says whether the model spends and in what unit, as a service's entry does, and a model that spends has its ceiling in `ceilings[]` like any other spending system. The entry names no credential and no variable, because the four settings are the same in every agent and an installer binds them without being told their names.

```json
{ "name": "text-reasoning", "kind": "model", "protocols": ["anthropic-messages", "openai-chat"] }
```

**The four settings.** The scripts reach the model through four environment variables, which have these names in every agent:

| Setting | Holds |
|---------|-------|
| `MODEL_NAME` | Which model is called, as the endpoint names it. |
| `MODEL_ENDPOINT` | Where the request is sent: the base address of the endpoint, which is the address a format's own client libraries take as their base. |
| `MODEL_KEY` | The credential the request signs in with. It is a credential under every rule of this section: named in the instruction, fetched from the owner's store, placed for the agent, and never written into a package or a record. It MAY be empty where the endpoint needs no credential, such as a gateway on the agent's own host, and a script then sends no credential. |
| `MODEL_PROTOCOL` | The format of the request, as one value from the list below. |

`MODEL_NAME`, `MODEL_ENDPOINT` and `MODEL_PROTOCOL` are non-secret values that the instruction supplies, and `MODEL_KEY` is a credential that the instruction names. A script MUST read all four from its environment and from nowhere else. It MUST NOT carry a value of its own for any of them, as a default or in any other way. Where `MODEL_NAME`, `MODEL_ENDPOINT` or `MODEL_PROTOCOL` is empty, or `MODEL_PROTOCOL` holds a value outside the entry's `protocols`, the script stops before it calls anything and says which setting stopped it.

**The answer budget.** One more setting is optional: `MODEL_MAX_OUTPUT_TOKENS`, the most tokens one answer may hold, a whole number above zero. It is a non-secret value the instruction MAY supply, read on every run like the four. Where it is absent or empty, a script uses its own budget, because unlike the four settings a budget is not a fact about where the model is: a script MAY carry a default, and a job MAY name a budget of its own for a call that needs less. Where it is set, it is the budget for every call whose job names none. An installer that binds it refuses, before anything is changed, a value that is not a whole number above zero. A script stops on such a value before it calls anything and says so. Whoever runs the agent raises it where answers are cut off at the budget, and lowers it where the endpoint serves a model whose ceiling is lower.

**The formats.** `MODEL_PROTOCOL` takes one of three values. The list is closed. A host MUST refuse a value outside it, and an installer MUST refuse, before anything is changed, an instruction that gives a value outside it or outside the entry's `protocols`. The list changes only in a new version of this specification.

| Value | The request |
|-------|-------------|
| `anthropic-messages` | The Messages format. The request is a POST to `MODEL_ENDPOINT` followed by `/v1/messages`, with the model named in the body's `model`, an `anthropic-version` header, and `MODEL_KEY`, where it is not empty, in the `x-api-key` header. |
| `openai-chat` | The Chat Completions format. The request is a POST to `MODEL_ENDPOINT` followed by `/chat/completions`, with the model named in the body's `model`, and `MODEL_KEY`, where it is not empty, sent in the `Authorization` header as `Bearer` followed by the key. |
| `gemini` | The generateContent format. The request is a POST to `MODEL_ENDPOINT` followed by `/models/`, then `MODEL_NAME`, then `:generateContent`, or `:streamGenerateContent` for an answer that streams, with `MODEL_KEY`, where it is not empty, in the `x-goog-api-key` header. |

A script removes one trailing slash from `MODEL_ENDPOINT` before it adds the path.

Each of the three is a request format that has been published, that its publisher's own models answer, and that hosts and gateways other than its publisher also serve. Between them they reach the models in common use: a host that serves models from several publishers serves them in at least one of these formats, and `openai-chat` is the format that most gateways and self-hosted model servers accept for any model they serve. The values name formats, not services. A model from one publisher reached through a gateway that speaks another publisher's format is called in the gateway's format, and an agent never needs to know whose model stands behind an endpoint. Two of the three publishers publish more than one format for their models, so those two values say which format is meant, with `messages` and `chat`. The third publishes one family of operations under one name, and its value is that name. A format that only one host serves, or one that a gateway can translate into one of these three, does not join the list, because every value added is one more format that a model caller shared by many agents has to speak.

**Read on every run.** The four settings are read each time a script runs, and whoever runs the agent MAY change any of them at any time. The next run uses the new values. No new version is published, nothing is installed again, and the package, its digest and the bound Descriptor stay as they were. A script MUST NOT copy the settings into a file, keep them from one run to the next, or read them once when the agent starts and use them for later runs. Where an installer manages the agent, a change is a reconfigure (12.7), which records the change, naming `MODEL_KEY` by the credential's name only. Where the owner runs the agent (12.7.1), the owner changes the values on their own side, and the side that starts the agent records the change. The word install in install settings says who sets the values and which record names them. It does not mean that the values are fixed when the agent is installed, and this holds for every install setting, the model's and every other.

A change to `MODEL_ENDPOINT` changes the derived set of 12.4, so a reconfigure that makes one derives the egress again, as every act does (12.7). Where the host enforces an allowlist, a new endpoint can be reached once that act has provided it.

**The model setting of a run config.** Which model is called is either chosen for each job or set by whoever runs the agent, and never both. Where the Descriptor declares a run-config setting named `model` (Section 6.2), the model is that declared setting: `MODEL_NAME` is then not an install setting, the instruction does not supply it, and the host sets it for each job's run to the job's resolved value of `model` (Section 5.8). Where the Descriptor declares no `model` setting, `MODEL_NAME` is an install setting like the other three. Either way a script reads one variable, and the model a job ran with is the value it read. `MODEL_ENDPOINT`, `MODEL_KEY` and `MODEL_PROTOCOL` are install settings in both cases, and a job whose model the endpoint does not serve is refused with the reason `cannot_use` before any work starts (Section 5.8).

**No sign-in from the surroundings.** The credential a script signs in to the model with is `MODEL_KEY` and nothing else. A script MUST NOT obtain a model credential from anything around it: not from a cloud machine's metadata server, not from a credential file or a command-line tool's stored sign-in on the host, and not from an environment variable that the runtime requirements do not declare, such as a provider's own variable for its key that happens to be set on the host. The one exception is the two former names below, while they are accepted. A credential taken from the surroundings is a credential nobody placed for this agent. No instruction named it and no record lists it, and it changes with the machine the agent is moved to, so the same package does something different on every host and its records cannot say why.

Where a provider signs requests in with a short-lived token rather than a standing key, the host supplies an endpoint that handles the token: a gateway on the host's side that obtains and renews the token, at which `MODEL_ENDPOINT` points. `MODEL_KEY` is then empty, or a key the gateway issues for this agent alone. The agent calls the gateway in one of the three formats, and the token never reaches the agent. A gateway is a facility the host supplies, so a ceiling over a model reached through one MAY say `platform` (12.4, section 4), while a ceiling over a model the scripts reach directly with `MODEL_KEY` says `runtime`. The deployment record's `bindings` names the product bound to the model system and its address, as it does for any other system (8.3).

**The names used before 0.39.0.** Before this version a model had no settings with fixed names, and agents read names of their own. In 0.39.0 and 0.40.0, a script MAY read `TEXT_MODEL` where `MODEL_NAME` is not set, and `TEXT_API_KEY` where `MODEL_KEY` is not set, as aliases of those two settings, and a host MAY set either former name beside the current one. The aliases are removed in 0.41.0. There is no alias for `MODEL_ENDPOINT` or for `MODEL_PROTOCOL`, because no earlier name was ever declared for where a model is called or in what format. A script that called a model at an address it carried had gone around its declaration, and the fix is to read the two settings.

### 12.5 Skills and the generated views

One skill per job, offering or step, named by the job's slug, and no skill without a job. A skill folder is an Agent Skill and MAY carry `scripts/` and `references/`; its instructions are the place for the long-form judgment an agent needs to do the job well, and this section places no limit on their length. A skill MAY ship an acceptance check, a script that reads the skill's declared outputs and answers pass or fail on their form; it judges form, never quality.

`NOT.md`, `RECORDS.md`, and `SYSTEMS.md` exist so that a harness which reads markdown has them, and for no other reason. They are projections of the two authored files, generated by the builder, MUST NOT be edited by hand, and a checker regenerates them and compares bytes.

#### 12.5.1 A process document in place of skills

A package MAY carry, in place of skills, process documents written in the Agent Processes language (https://agentprocesses.ai/spec.html). Such a package is an agent built from a process. The document is its inside and the Descriptor is its outside, and a caller reads that Descriptor as it reads any other. Each phase is held by the agent or the person the document names, and the harness that reads the document sends each phase to its holder, as the process runner of Agent Roles, Section 28, does. A package carries skills or process documents and never both, because one harness reads its inside.

The package says so in two places and in no others. The manifest's `net.agentdoc.package` entry carries `process[]` beside `descriptor` and `runtime_requirements`: one entry for each offering, with `offering`, the offering's `id`, and the `path` of its document in the package and its `sha256`, as the other two pointers carry theirs. The runtime requirements carry `harness` (12.4).

```json
"extensions": {
  "net.agentdoc.package": {
    "descriptor":           { "path": "agent-descriptor.json",           "sha256": "<digest>" },
    "runtime_requirements": { "path": "agent-runtime-requirements.json", "sha256": "<digest>" },
    "process": [ { "offering": "run", "path": "process.txt", "sha256": "<digest>" } ],
    "built": true,
    "draft": true
  }
}
```

The Descriptor is generated from the document, and Agent Processes, Section 15.7, says which part of the document each member comes from: what a run ends with becomes `does`, what the trigger carries becomes the offering's inputs, what the closing phases hand on and the run record become its outputs, the trigger's watches and its clock become `triggers`, each system the bindings grant or the trigger watches becomes an entry of `systems[]`, and each phase a person always does becomes an entry of `escalates[]`. A builder generates the Descriptor again whenever the document changes, so the outside never says what the inside does not do. Where the two disagree, the document governs.

Three things read differently for such a package:

- **A run is longer than a job.** A run lasts as long as its phases take, which may be days, and each phase is bounded by its own `by:` in the document (Agent Processes, Section 6.6). The package leaves `job_seconds` out (12.4), and a host MUST NOT stop a run at its default job length.
- **The phases' holders reach the systems.** A system the document names is reached by the agent or the person holding a phase, through that holder's own bindings, and the runtime requirements list it with the kind `delegated` (12.4 section 3). Each holder declares what it reaches, and is bound to it, in its own package.
- **Nothing is translated.** An installer translates no skill for this harness. The harness reads the document as it is, at the digest the manifest pins.

### 12.6 The rules

1. **One authored spelling.** A caller-facing fact appears in the draft Descriptor and nowhere else in the package; a host-facing fact appears in the runtime requirements and nowhere else. The manifest points, the markdown projects, and neither restates.
2. **The inside matches the outside.** Every offering has exactly one skill and every skill an offering. In a package built from a process document (12.5.1), every offering has exactly one process document and every process document an offering, named by its entry in `process[]`. Every system name in the Descriptor has exactly one entry in the runtime requirements and every entry a name; every `mcp.json` server is a declared system name. A script reaches a system under its declared name, through the credential and the variable the runtime requirements name for it (12.4 section 3), or, for the model system, through the four settings of 12.4.1. A script carrying its own endpoint has gone around its own declaration: the system it reaches is in no `systems[]` entry, nobody bound it at install, no ceiling covers what it spends, and a caller reading the Descriptor cannot see that the work leaves. That is this rule's fault and not rule 3's, and the difference is the fix: rule 3's is deleting an address from a declaration, and this one's is declaring the system a script was already using. A script that reaches the resource an external input names, through the caller's grant, has not gone around its declaration, because the input declares it (Section 6.2). The same holds for an address a standing asset hands it. Where an entry of `can_use` names in its `reads` a member that holds an address, such as a brand profile's `logo.mark.href`, the address in the version a job is handed is a handed address: the entry declares that the agent reads it (Section 6.14.4), and a person approved it with that version (Section 6.14.2). A script that reaches it has not gone around its declaration. The entry's `schema` is still a name and is never fetched (rule 3), and an address the script writes down itself is still this rule's fault. A checker finds a script that carries its own endpoint by its address literals, as the address check of 12.10 says, and a depot warns about one, naming each file and address, where the publisher and every reader of the package will see it.
3. **Shapes in the Descriptor, names in the runtime requirements, values nowhere.** No file in a package contains a credential value, whatever kind of file it is: a secret inside a package is a secret published, and rule 7 has the credentials placed at install and nowhere else. Addresses, endpoints, and account identifiers bind the three authored declarations absolutely: the manifest, the draft Descriptor, and the runtime requirements MUST NOT contain one, and a depot MUST refuse to publish a package whose declarations do. Those three are where the package says what it is and what it needs, read by a caller deciding and an installer binding, and an address in one of them ties the package to a deployment, which is the one thing a package is not (12.9). The one exception is a `schema`, the absolute `https` URL that names the kind of a standing asset, on a `can_use` entry (Section 6.14.4) or on an output (Section 6.2): it is read as a name and never fetched, and it ties the package to nothing.

   **The addresses excepted are excepted by member and by file**, and every one of them is in the manifest: its own `$schema`, naming the version of the Agent Plugins schema the manifest is written against; `homepage` and `repository`, the Agent Plugins members that say where a reader goes to read about this agent and where its source is kept; and the `repository` of each `from` entry in the `net.agentdoc.package` namespace, which says where an ancestor of this package was copied from (13.5). The test they pass is the one `$schema` passes: each names where a **reader** goes, and nothing at install or at run fetches any of them. An installer MUST NOT fetch from one, and a harness MUST NOT give one to a script. The runtime requirements carry no address of any kind, excepted or not, because they are read while an agent is being bound and run, where an address becomes a place. The Descriptor carries one exception and carries no other: the `schema` of each `can_use` entry, which names a published shape a caller may send with a job. It passes the same test the manifest's exceptions pass. A shape identifier is read the way a page reads an itemtype, as a name that is spelled as an address so that anybody may publish a shape without a registry agreeing to it first, and nothing at install or at run fetches it. An agent MUST NOT fetch it and a harness MUST NOT give it to a script: what a job hands an agent is the profile, never the address the profile was shaped by. A checker reads this member structurally and holds every other part of the Descriptor to the rule, because an exception tested by looking for an address anywhere in the file is not an exception but a hole.

   0.16.0-draft and earlier forbade `homepage` and `repository` too, on the reasoning that a package with an address in it is tied to a deployment. That reasoning holds for an endpoint and does not hold for a link to the source: the reference client already writes both members from its own spec, and a rule that forbids members of the format this section builds on is a rule against the wrong thing. What a link like that cannot do is prove anything, since anybody may type one; the build record's `source` (8.2) is where a repository is attested rather than claimed, and a reader who needs to know where bytes came from reads it there.

   **A lockfile is exempt, and the exemption is not a hole.** 12.4 section 2 requires a lockfile with integrity hashes, and every lockfile names where each dependency's bytes came from, so a rule that forbade addresses everywhere would forbid the thing another rule requires. The addresses in a lockfile are the provenance of bytes a hash already fixes: they say where a byte sequence came from, never where the agent talks, and striking them would delete the record of what was fetched while changing nothing the agent reaches. That is the test, and it is about direction rather than about file type: an address in a declaration is read at install or at run and becomes a place; an address in a lockfile is the history of bytes that are already pinned. An address anywhere the harness reads or a script calls is rule 2's business and never this exemption's, and a checker reports it there rather than passing it as provenance.
4. **Nothing commercial.** A package carries no price for what it offers, no handling terms, and no claim about who may call the agent, whom it acts for, or whether a person attends it. Those attach at listing and at install, by whoever makes those decisions.
5. **One digest.** A package is published and installed as an archive, and its SHA-256 over the archive bytes is the package's digest. Every record that mentions the package names that digest. This includes a record made before the package is published, such as a security review made before the step that builds the archive for publishing. Whoever makes such a record is handed an archive packed from the package's files, and the record names that archive's digest. Packing is deterministic, so the same files pack to the same bytes on any machine at any time: the entries are in the byte order of their paths, every entry has one fixed modification time, no entry names an owner or a group, an entry's permission bits say only whether the file is executable, and the compression setting is fixed. The archive published MUST be the same bytes as the archive the earlier record names. Where the digest of the published archive differs from the digest an earlier record names, that record does not apply to the published package, and the review it records is made again on the archive that will be published. There is no second kind of digest. A record names the archive's digest and never a digest over the files before they are packed, because two digests for one package would let a record name one while a depot serves the other.
6. **The bound Descriptor is the draft plus a subject.** The Descriptor a running agent serves MUST differ from the draft in its package only by the presence of `subject` and `signatures` and by the members the install decides: `acts_for` and `organization_name`, `interaction`, `fleet`, `agent_version` when the draft leaves it empty (rule 4 keeps those out of the package), and an offering's `ceilings`, which the install MAY lower and MUST NOT raise. The deployment record names which members the binding added or changed. Any other difference means the agent is not the package that was built, and a verifier reports it.
7. **Nobody runs a package's code but the agent.** The depot executes nothing. The installer executes nothing from the package. The agent's harness runs the skills' scripts, in the agent's own home, with the credentials placed for it and no others, and, for one caller's task, that caller's grant to an external input (Section 6.2).
8. **No hidden characters.** A depot MUST scan every text file for zero-width characters, bidirectional controls, and the tag block before publishing, and refuse a package carrying one. Agent configuration has no gap between install and execution the way code does, so the check belongs at the door.

**The one commercial member a package may carry.** An offered job's `revisions` policy (Section 6.2) travels in the package, including the price of redoing each step, because the builder is the one who knows which steps stand on their own and roughly what each costs to run again; it is a proposal, not a listing. The operator MAY change any of it before the Descriptor is bound at install, and the bound Descriptor, not the package, is what the agent's node applies. Rule 4 is otherwise unchanged: the offering's own price, the handling terms and the door stay outside the package.

### 12.7 Publish, install, update, remove

**Publish.** A package is published to a depot by name and version, signed by its builder. A publish MUST carry the build record (8.2) whose `package.sha256` equals the digest of the bytes being published, and a depot MUST refuse a publish without one or with a digest that does not match. A published version is immutable; a version can be withdrawn, which marks it and stops new installs, and is never deleted, because deploy records point at it. A depot serves bytes by digest and indexes the draft Descriptor and the runtime requirements, so a search can answer what a package does, refuses, needs, and spends; a package whose runtime requirements declare nothing is indexed as "not stated", never as needing nothing. A depot MUST check every named run config in the draft Descriptor against the settings the same block declares, and MUST refuse a publish where a named run config repeats another's name, sets a setting the block does not declare, gives a value outside its setting's `allowed` or above a numeric rule's ceiling, or carries a digest that does not match its entry. A depot SHOULD expose list-versions, download, and publish over the registry HTTP API that Agent Package Manager clients speak, so the skills in its packages reach any client that installs plugins.

**Install**, on instruction from an owner and under the deployment manager's contract, in order: fetch by name and version and verify the digest against the build record and the manifest against the pinned schema; check every runtime and binary; create the agent's home and the declared directories; install the dependencies from each lockfile, executing nothing from the package; bind each system, a directory to a path under the home, an `mcp` entry to the address the instruction supplies, a service to the credential the instruction names, fetched from the owner's store and placed in the agent's environment, and refuse a request that contains a credential value before the value is used; set each required ceiling to the number the instruction gives, and stop when a spending system has none; provide the agent's egress, as the paragraph below says; translate the skills, views, and instructions into the form the target harness reads; mint the subject and bind the draft into the bound Descriptor by adding `subject`, `acts_for` and the operator's signature, so that it holds the minimal Descriptor (Section 6.2), placed where the agent serves it; start the agent and check it with the grade stated, smoke or conformance; produce the deployment record (8.3), whose `act` is `"deploy"`, with the package digest, the bound Descriptor's digest, the credentials placed by name, the ceilings set, the egress provided, and the checks.

**Egress.** A deployment manager MUST record the egress it actually provided, in the deployment record's `egress` (8.3), on every deploy, update, rollback, reconfigure, install alongside and retire a version, as it stands after the act. It SHOULD enforce, by whatever the target supports, such as a cloud firewall, a security group, a cluster network policy or an egress proxy, an allowlist of the derived set of 12.4 (each system's binding, the network, the registrar, the model and the hosts the instruction names for each workspace kind) together with the further destinations the instruction names. A further destination needs the `reaches-network` authority on one of the agent's offerings (Section 6.11) and MUST be named in the instruction; a deployment manager MUST NOT allow one that the instruction does not name, and MUST refuse, before anything is changed, an instruction that names one for an agent without that authority. Each act derives the allowlist again from every version installed after it, the current one and each installed alongside, so a further destination lapses when no offering of any of them declares `reaches-network`, and a version installed alongside that declares it widens the agent's egress only as its own instruction names. A workspace host or a further destination that the act's instruction does not restate carries over from the instruction that last named it, as a binding does, and an instruction removes one by saying so. The authority is tested over every version installed after the act, and a further destination is kept while any of them declares `reaches-network`, whichever version's instruction named it. Where the target cannot restrict outbound traffic, the deployment manager records `open` with `enforced_by` of `none` and says so in its answer to the owner, so the owner learns it before relying on a limit nobody applies. A reconfigure that changes the egress lists it under `changed`, with `what` of `egress`. Where the owner runs the agent (12.7.1), egress is provided on the owner's side, and the side that starts the agent records it.

**Update** installs a new version under the same subject: `agent_version` MUST increase and the subject MUST NOT change; the old version's files are retained until the check passes, and a failed check restores them. The deployment record's `act` is `"update"`: its `package` names the new version and `updated_from` the version it replaced, so it names both package digests; its `descriptor_digest` names the Descriptor bound after the update and `updated_from.descriptor_digest` the one bound before, so it names both Descriptor digests.

**Roll back** returns the agent to the version it ran before the current one, under the same subject. It is its own act and not an update, and its record says so. It goes through an update's steps and its check: the subject MUST NOT change, the files of the version being left are retained until the check passes, and a failed check restores them. `agent_version` decreases, which only a rollback does, and the bound Descriptor is the earlier version's again. The deployment record's `act` is `"rollback"`: its `package` names the version the agent returned to and `rolled_back_from` the version it left, so it names both package digests; its `descriptor_digest` names the Descriptor bound after the rollback and `rolled_back_from.descriptor_digest` the one bound before, so it names both Descriptor digests. A rollback leaves every version installed alongside as it was, as an update does, except where the version it returns to was installed alongside: that version becomes the current one and is no longer installed alongside.

**Reconfigure** changes the settings, credentials or ceilings of a running agent and installs no new version. The settings are the values the install decides rather than the package, such as a system's binding or the four settings of the model system (12.4.1), which the next run reads with no new version. The version and the subject MUST NOT change, and a change that needs either is an update. A credential is named in the instruction and fetched from the owner's store, as in an install, and a request that contains a credential value is refused before the value is used. A reconfigure MAY lower an offering's `ceilings` and MUST NOT raise them above the draft's (12.6, rule 6), and it sets a system's ceiling (12.4 section 4) to the number the instruction gives, never leaving a spending system without one. A change to a member of the bound Descriptor that the install decides, such as `acts_for`, `interaction` or an offering's `ceilings`, binds a new Descriptor, which keeps the same `agent_version` and is told apart from the old one by its digest (6.5). The deployment record's `act` is `"reconfigure"`: its `changed` lists each change with the value before and after, and its `checks[]` are the checks run after it. Its `descriptor_digest` names the Descriptor bound after the change and `reconfigured_from.descriptor_digest` the one bound before, so it names both Descriptor digests, which are equal where the change bound no new Descriptor.

**Install alongside** installs another version of an installed package under the same subject without replacing the current one, so a job whose run config names that version can be done by it (5.8). The subject MUST NOT change, and no new subject, key or handle is minted. The version MUST differ from the current one and from every version already installed alongside, and MAY be lower or higher. The bound Descriptor stays the current version's, so what the agent declares to the world does not change. The install binds each system as an install does, from the instruction, so each version keeps its own install settings. A version installed alongside is reached only by a job that names it; a job that names no version, or the current one, is done by the current version. An update installs a new current version and leaves every version installed alongside as it was. The deployment record's `act` is `"alongside"`, and it names the package digest and how the version is reached.

**Retire a version** removes one version installed alongside and never the current one, which only an update or a removal changes. The deployment record's `act` is `"retire-version"`, and it lists what was removed and what remains, as a removal does. An installer SHOULD keep a version installed alongside while any run config it knows of names it, and SHOULD tell the owner before it retires one on its own.

**Remove** takes the agent down. The deployment record's `act` is `"remove"`, and it lists what was removed and what remains, under `remaining`, which is empty only when the removal was complete; placed credentials are removed and named. The subject's Descriptor history at the registry is not removed (6.7).

**The ledger.** An installer MUST record every file it placed and each file's digest, in the deployment record or in a ledger it names, and answer "what is deployed" by rehashing those files and reporting every difference, so a hand edit to a running agent's instructions is detectable rather than invisible.

#### 12.7.1 When the owner runs the agent

The install above assumes the installer reaches the machine: it places files there, and it can rehash them afterwards. An owner MAY instead run the agent on compute the installer never touches. The procedure does not become optional when that happens. It splits in two, and each side MUST record the half it performed and MUST NOT record the other. The two halves are two kinds of record, not two deployment records: building an image deploys nothing, so the builder's account is a build record naming the image digest (8.2), and the side that starts the agent produces the one deployment record for the deploy.

**What the installer still does.** Everything that happens before a running machine is involved, in the order above and with the same refusals: fetch by name and version and verify the digest against the build record and the manifest against the pinned schema; satisfy each runtime and binary the runtime requirements name by putting it in rather than probing for it, and stop and escalate where one cannot be satisfied; install the dependencies from each lockfile; create the home and the declared directories; translate the skills, views, and instructions into the form the target harness reads. What those steps produce is an image, and the installer records its digest in a build record (8.2). Rule 7 of 12.6 is easiest to break here, because running one of the package's own scripts during a build is a single line and looks like part of building: an image build MUST execute nothing from the package, and an image whose contents were produced by the code under review is an image no digest usefully describes.

**What the owner now does.** Supply the compute and start the image. Place each credential the runtime requirements name, from their own store, under the variable it names; the installer MUST NOT hold a credential for an agent it does not run, and an owner MUST NOT hand one back to it. Bind each directory system to storage that outlives a single run, each service system to its variable, each `mcp` system to its address, and the model system to its four settings (12.4.1), which the owner may change at any time. Set every required ceiling to a number, and cap each job at `job_seconds`. Both of those are now applied on the owner's side and by nothing else, by the runtime or, where a ceiling's entry says `platform`, by whatever the owner put in the path, so a reader MUST NOT take a ceiling named in a record as one a depot, a builder, or a network applies: the number was set on the side that spends. Provide the agent's egress as the paragraph on egress in 12.7 says, by whatever the owner's compute supports, or run it `open`. What the owner does not do is any part of the install. An image the owner rebuilt is a different image, and a deployment record names the digest of the image it started and never one it was handed for an image it did not start, so a rebuild shows up as a digest no build record matches.

**Who mints the subject, and who holds the key.** Section 4.1 allows a key generated on the host and a key provisioned to it, and running on the owner's compute settles neither, so the record MUST. Where the key is generated inside the owner's runtime at first start, the installer never holds it, and the bound Descriptor cannot exist before then, because the signature 6.6 requires is made with the subject's own key: the binding happens on the owner's side, and the deployment record that names the bound Descriptor's digest is produced after the agent has first answered rather than before it starts. Where the key is minted by the installer and provisioned into the image or its environment, two parties have held it, and everything the subject ever signs is a signature more than one party could have made. A deployment record MUST state which of the two happened and who holds the key now. A record that names the subject's key and stops leaves a reader unable to count the parties who can speak as it. The handle is unaffected either way: it is bound to the key at a registrar (8.6), and where the key was made does not enter.

**Who produces the deployment record, and what it can honestly claim.** A record carries what its producer observed and nothing else. An installer that built an image and handed it over produces no deployment record: it deployed nothing, and what it built is stated in its build record, which names the package digest, the image digest, each file's digest as built, and the checks it ran against the image. The side that starts the agent produces the one deployment record, and it is the only side that can: it names the image digest it started, the target, the credentials it placed, the ceilings it set and who applies them, the egress it provided and what enforces it, the subject and the custody of its key, and the checks it ran after start. What it did not observe is absent (8.3), because a record carrying a ceiling nobody watched anyone set has said the ceiling was set. Where the producer is also the subject, the record is the subject's account of itself. It is a record under 8.1, verified and carried as one, and it moves nothing in an assembled view that the subject's own declaration could not have moved. A check the subject ran on itself is the subject's word, and signing it with the subject's key adds a signature, not a witness.

**The ledger, when the files are layers.** The ledger answers "what is deployed" by rehashing what was placed. In an image the files are layers, and the answer is the digest the runtime reports for the image it started, which the deployment record names, compared against the image digest in the build record of whoever built it. That is the stronger half of the exchange: one digest covers every file at once, and no file inside can differ from the file that was built without the digest differing. It is also the narrower half, because it covers nothing the runtime laid over the image at start. A mounted directory, a replaced instruction file, a variable holding a prompt: each changes what the agent does while the digest still matches. So every file the harness reads as instruction, meaning the skills, the generated views, and the draft Descriptor, MUST be inside the image, and a deployment that mounts one over the image does not conform. The directories bound at start are for what the agent writes, never for what it is told. An installer MUST still record each file's digest as built, in the build record beside the image digest, so that a reader can ask what is inside a layer without starting it.

#### 12.7.2 The workspace contract

Some runtimes describe a run rather than a machine: what is mounted, what is in the environment, which directories exist when the process starts. Part of the runtime requirements maps onto such a description and part of it cannot, and the split is the reason a package compiles to an image rather than to a workspace description.

**What maps.** `directories[]` maps directly, with the standing requirement that the one records land in outlives the run, which an image's own filesystem does not. In `systems[]`, a `directory` system maps to a mount, a `service` system to an environment entry under the variable name the runtime requirements give, a `model` system to the four environment entries of 12.4.1, and an `mcp` system to whatever the run hands the harness as that server's address. The entries holding credentials are exactly the ones a run MUST NOT leave behind when it ends. What does not survive the mapping is the part of `systems[]` that is a statement rather than a binding: that a system spends, in what unit, and what the access is for. A workspace description carries the value and drops the reason, so an implementation MUST NOT treat one as a place those facts live.

**What cannot map.** `dependencies[]` needs a resolution that happens once, from a lockfile, before the agent answers, and 12.4 forbids satisfying it by executing the package. A description of a starting state has nowhere to put that work, and resolving it at each start is worse than not conforming: two starts produce two insides, and no digest in any record describes either. `runtimes[]` and `binaries[]` are a check that stops a deploy, and a starting state cannot stop anything. `ceilings[]` and `job_seconds` need a party that can refuse while the work runs, which is the opposite of a starting state: one is applied to spending as it happens, and the other is a clock watched to the end of a job.

**Therefore the image.** A package declares things that must be made true before the agent answers and things that must be enforced while it does. A workspace description states what a run begins with, and it neither makes nor enforces. So the package compiles to an image, where the resolution happens once and is fixed as bytes a record can name, and the workspace description is what the owner supplies around that image. An implementation MUST NOT present a workspace description as an install: it carries no dependency resolution, no runtime check, and no ceiling, and an agent started from one alone is an agent whose inside nobody established and whose spending nobody capped.

### 12.8 Provenance

Three records join by digest. The build record names the package digest, the draft Descriptor's digest, each lockfile's digest, and the checks the builder ran with their grade, `unrun` or `acceptance`, with `draft` always true; where its producer built an image from the package it names that image's digest too, and a package built once and compiled into an image later has two build records, one per thing made. The deployment record names what its producer observed, out of the package digest, the image digest it started, the bound Descriptor's digest, the subject and how its key was minted, the credentials placed by name, the ceilings and who applies them, and the graded checks; a member it does not name is one it did not observe (8.3), so a record of a deploy whose image somebody else built joins on the digests it does carry and is weaker rather than invalid. Where both image digests exist, comparing them is how a reader learns whether the agent was started from what was built, and the answer is the starter's word. The evaluation record (8.4) names the bound Descriptor's digest and the verdict.

A verifier fetches the package by the deployment record's digest and confirms the bytes hash to it; confirms the build record names the same digest and its signature verifies against the builder's key; fetches the draft from the package and the bound Descriptor from the agent and confirms they differ only by `subject` and `signatures`; confirms the bound Descriptor's signature verifies against the subject's key; and confirms the evaluation record names that digest. A verifier that completes all five knows what is running and who vouched for each step. It does not know that the work is good, which no document about an agent can say. The evaluation record is optional. A verifier without one knows what is running and who vouched for the build and the deploy, and nothing about whether the work is done; an AgentDoc prints that nothing has been evaluated rather than hiding it. An agent a person attends is not evaluated by probing, because the person would be answering; the deploy's own graded check is the check it carries.

**When the producer is the subject.** Where the owner runs the agent (12.7.1), the five checks are not equally affected, and a reader is owed the difference rather than the count.

The first two are untouched. They are about bytes and a builder's signature: fetching the package by the digest the deployment record names and confirming the bytes hash to it, and confirming the build record names that digest and verifies against the builder's key. Neither has ever depended on the machine.

The third still runs and means less. Both documents are still fetchable, so the comparison happens as before. What changed is who chose the package to compare against. The deployment record names it, and where that record's producer is the subject, the subject chose its own comparison target: the check then proves that the Descriptor served matches the draft in the package the subject named, which is consistency. It never proved that the code answering was built from that package. It is weaker now only because the second party who used to name the package is gone.

The fourth is unchanged, and was always narrower than it reads. Section 6.6 requires the Descriptor's signature to be made with the subject's own key, so the check confirms that the document was signed by the key it names as subject. It catches substitution between the agent and the reader. It has never caught a subject describing itself generously, and who runs the machine does not touch it either way.

The fifth is untouched and carries more weight here than anywhere else. An evaluator probes the agent at its address, and where the agent runs does not enter. Where the deploy is self-issued, the evaluation record is the only one of the five whose issuer is neither the builder nor the subject and whose evidence is the running agent's own answers. It remains optional, and its absence costs more in this arrangement than in one where a second party performed the deploy.

What none of the five establishes, before this section and after it, is that the process answering was started from the image a record names. A runtime that reports the digest it started can be asked, and the answer is that runtime's word, weighed as its key is worth. Where the owner runs the agent, that key is the owner's, and a verifier who wants better than the owner's word has only the evaluator's probes.

### 12.9 What stays out of a package

The agent's identity, handle, admission list, and attendance, which are the owner's decisions at install. Price and handling terms, which attach at listing, and which the Descriptor points at rather than holds. Evidence: the three records are about a package and never inside one. The runtime: a package declares what a host must have and never carries the harness that runs it. The image: a package is what an image is built from, and an image's digest names bytes that did not exist when the package was published, so a package carrying one would be naming its own successor; the build and deployment records carry it instead. Building one is how the harness the previous line keeps out of the package reaches the agent, which is what an image is for. The compute: nothing in a package says whose machine runs the agent, one package serves both answers, and a deployment record says which for one deploy. What a run begins with: the mounts, the variables, and the numbers of 12.7.2 are supplied per deployment and per run by whoever runs the agent.

### 12.10 Conformance

A checker verifies a package mechanically: the layout of 12.2, read through the former names 12.2 accepts and reporting each one it finds; the manifest validates against the pinned schema and carries no address outside the four members 12.6 rule 3 excepts, `$schema`, `homepage`, `repository`, and each `from` entry's `repository`; the draft Descriptor conforms to Section 6 and carries no subject; the runtime requirements have their five sections with no values, addresses, or paths outside the package; no file anywhere in the package carries a credential value; a lockfile's addresses are the provenance rule 3 exempts and pass, while every address literal in a script, as the address check below defines it, is reported as a warning against rule 2, naming the file, the line and the literal, because a system a script reaches at an address it carries is a system nothing declared; at most one system has the kind `model`, its entry meets 12.4.1, and its `protocols` are drawn only from 12.4.1's list; every ceiling entry names the side that enforces it, and an entry over a system the scripts reach with a credential the runtime requirements name says `runtime`; one skill per offering and one offering per skill, or, in a package built from a process document, one process document per offering and one offering per process document, each at the digest its `process[]` entry names, with a `harness` that names the version of Agent Processes it reads and no skills beside them; the system names in the Descriptor and the runtime requirements are the same set, read through the `role` alias where a package still spells it that way; no job or step declares a `how` that 12.3 refuses; every offering's scope and the members it requires pass Section 6.11's checks, and the draft carries no `acts_for` and no `shape`; every `run` names a command, sits on a job whose `how` allows one, and uses only the placeholders 12.3 lists; every `mcp.json` server is a declared system of kind `mcp` whose entry Agent Plugins 1.0.0 accepts, a remote server over HTTPS or a `stdio` command inside the package, with no credential in `env` or `headers`; every named run config sets only declared settings, with values each setting allows, under a name used once and a digest that matches its entry; the generated views match a fresh generation byte for byte; the manifest's digests match the files; and no text file carries a hidden character. A depot conforms when it refuses a publish without a matching build record, serves immutable versions by digest, marks rather than deletes on withdraw, indexes the two authored files under their current or former names, checks the named run configs as 12.7 says, refuses a model system entry that 12.4.1 does not allow, publishes a package that carries an address literal in a script with the warning the address check below describes rather than refusing it, and scans for hidden characters. An installer conforms when it follows 12.7 in order, stops on a missing runtime, binary, credential, or ceiling, binds the model system's four settings under their names and refuses a `MODEL_PROTOCOL` outside 12.4.1's list or outside the entry's `protocols`, executes nothing from the package, produces a bound Descriptor that differs from the draft only by subject and signatures, keeps the ledger, and states the grade of its check. An installer that produces an image conforms when it executes nothing from the package during the build, resolves each dependency once from its lockfile, places every file the harness reads as instruction inside the image, records the image digest and each file's digest as built in a build record (8.2), and produces no deployment record, because it started nothing. The side that starts the agent produces the one deployment record, and it conforms when it names the image digest it started, states how the subject's key was minted and who holds it in 8.3's `key_custody`, names each ceiling it set with the side that applies it, and carries nothing its producer did not observe. A deployment record does not conform when it names a target, a placed credential, a ceiling, or a post-start check its producer did not perform, or an image digest for an image it did not start. It conforms with members absent, and a checker that requires a member its producer could not have observed has made the honest record the failing one. An owner-run deployment conforms when every file the harness reads as instruction is the image's rather than mounted over it, when every required ceiling has a number applied by the side its entry in the runtime requirements names, and when each job is capped at `job_seconds`, except a run of a package built from a process document, which 12.5.1 bounds by its phases.

**The address check.** A checker finds a script that carries its own address by reading text. It reads every package the same way, with no judgment and no knowledge of the language a script is written in, so two checkers given one package report the same literals.

1. **The files it reads** are every file under a skill's `scripts/` folder, and every file in the package that a job's `run` names in its `command`. A lockfile is not one of them, because rule 3 exempts its addresses.
2. **An address literal** is either of two things anywhere in such a file, comments included. The first is a scheme of `http`, `https`, `ws` or `wss`, in any mix of upper and lower case, followed by `://` and then a letter, a digit or `[`. The second is an IPv4 address in the range 169.254.0.0/16, with or without a scheme, because that range is where cloud machines serve their metadata.
3. **The identifiers excepted** are the literals that begin with one of these prefixes: `http://www.w3.org/`, `https://www.w3.org/`, `http://json-schema.org/`, `https://json-schema.org/`, `http://purl.org/`, `http://schemas.openxmlformats.org/` and `http://schemas.microsoft.com/`. They are names of formats spelled as addresses, as an XML namespace or a schema identifier is, and a script writes them into what it makes without calling them. The list is closed and changes only in a new version of this specification.
4. **Every other literal is a warning.** The checker reports each one with the file, the line and the literal, against rule 2 of 12.6, as a warning and not as a failure. A depot MUST NOT refuse a package for an address literal. It MUST publish the package with a plain warning that names each file and each address, and MUST show that warning wherever it shows the package: to the publisher in its answer to the publish, and to a reader in the package's listing and in what its search returns. A warning stays with the version it was found in for as long as that version is served, and nothing a publisher writes, such as a reason for the address, removes it. Only a new version whose scripts carry no literal is published without one.

An address that a script builds while it runs, from `MODEL_ENDPOINT`, from another declared setting, or from the address an external input carries, is not a literal, and the check passes it. Rule 2's exception is kept and costs the check nothing: the address of the resource an external input names arrives with the request, so a script that reaches it holds no literal for it. A script that holds a literal for that resource's provider, instead of taking the address from the input, is reported like any other. An address on the agent's own host is reported like any other too, because a gateway on the host is reached through `MODEL_ENDPOINT` or a declared setting and never through a literal. The check is the floor of rule 2 and not the whole of it. A script that assembles an address from pieces so that the check passes it has still gone around its declaration, and a reviewer who finds one reports it under rule 2.

## 13. How an agent is shared: the agent repository

Section 12 says how an agent travels to a host: a package is published to a depot, an installer takes it, and what the install leaves behind is an agent. It says nothing about where the agent was kept before it was packaged, and nothing about how somebody who reads a published agent comes to run a copy of it that is theirs. This section says both, in the form the work already has.

A package is bytes at a version, and an installer is the only reader that needs it. A repository is the agent over time: its files, its history, its license, and the record of where it was copied from. It is what a person reads, forks, changes and publishes again. The two are not alternatives and neither replaces the other: what a copy is made from is a repository, and what a deploy installs is a package built from one.

### 13.1 Terms

- **Agent repository**: a version-controlled directory holding one agent's whole public material, laid out as 13.2 says. One repository holds one agent.
- **Publisher**: whoever controls the repository. The publisher of a repository need not run the agent, and where they do, that running agent is a separate thing with its own identity.
- **Copy**: a repository whose contents came from another repository at a named commit, and whose package says so (13.5).

Host, harness, package, agent, depot, installer and image keep the meanings 12.1 gives them.

### 13.2 The layout

```text
<agent-name>/
├── agent-repo.json       the manifest of 13.3
├── README.md             what this agent is, for a person
├── LICENSE               the terms the license member names
├── package/              the Agent Package of 12.2, exactly those files
├── agentdoc.json         the package AgentDoc of 13.4, generated
├── test/                 the suites that check the package's scripts (OPTIONAL)
└── …                     whatever the publisher's own builder reads (OPTIONAL)
```

A repository MUST carry the manifest, a package that conforms to 12.10, and the package AgentDoc. Everything else is the publisher's.

**The package directory holds the package and nothing else.** The archive a publish carries (12.6 rule 5) is built from that directory alone, so a reader can see what a copy of this agent would install without being told which files count. A test suite, a license text, a builder's input file and a screenshot are all outside it.

**The authored source is the package's own files.** A package is authored as the same two files it carries, `agent-descriptor.json` and `agent-runtime-requirements.json`, beside `plugin.json`, with the skills they name. Building generates the views of 12.5 and writes the manifest's digests, and it adds no fact the source did not state.

**Where a repository carries the source its own tools build the package from**, the manifest's `source` names the directory that holds it (13.3), and the files in it are the authored files above, before the views and digests are generated. The package MUST be what that source builds, and a check rebuilds it and compares (12.5's rule for generated views, applied to the package). This specification defines no other source file: a builder that reads an input of its own keeps it outside the package directory, and a source that spelled the same facts a second way would be the thing 12.6 rule 1 exists to prevent.

### 13.3 The manifest

`agent-repo.json` says that this is an agent repository, where each part of it is, and the two things outside it a reader may want:

```json
{
  "format": "agent-repository-v1",
  "package": "package",
  "agentdoc": "agentdoc.json",
  "tests": "test",
  "source": "src",
  "depot": "https://depot.example/agents",
  "listing": "https://catalog.example/agents/quiz-maker"
}
```

`format` and `package` are REQUIRED, and so is `agentdoc`. `tests` and `source` name what the repository carries, and an absent one means it carries none. `depot` says where the published versions of this package are fetched from, and absent means nothing has been published. `listing` points at the publisher's own running agent, for a reader who would rather hire it than run a copy; absent means the publisher offers none, which is a different thing from not having said.

The manifest points and never copies. The name, the version, the license and the lineage are in the package's manifest (12.2), and restating any of them here would put two spellings of one fact in one repository, which is 12.6 rule 1 one level up.

### 13.4 The package AgentDoc

An AgentDoc (Section 9) describes an agent that exists: it names a subject and carries what other parties have attested about it. A repository has no subject, because a subject is minted at install (12.7). What a repository carries instead is a **package AgentDoc**: the same document, assembled from the package alone, carrying `package` in place of `subject` (9.4). It answers what any agent installed from these bytes will declare, and nothing at all about any agent that is running.

Four rules:

1. **It is assembled, never authored** (9.1). Every member comes from the draft Descriptor or the manifest, each cited at its digest, and a repository that types a claim into it has broken the one rule the format rests on.
2. **It carries no subject, no signature by a subject, no `standing`, no `access`, no price and no handling terms**, and names each of them in `not_stated`, because silence is printed rather than left to look like an unimportant omission (9.6).
3. **It carries no assembly time and no staleness**. It is fixed to the package in the same commit rather than to a moment, and a checker regenerates it from the package and compares bytes, which is 12.5's rule for the generated views.
4. **A repository MUST NOT carry the AgentDoc of a running agent.** That document names a subject and carries its records and its standing, and a copy that shipped one would present another agent's identity and another agent's history as its own, which is exactly what a copy never inherits (13.6). Where the publisher runs the agent, that agent serves its own AgentDoc at its own address (9.2), and the manifest's `listing` is how a reader gets to it.

### 13.5 Copies and lineage

A copy is a new repository whose contents came from another at a commit. What makes it readable as a copy is one member in the package's manifest, in the namespace 12.2 defines:

```json
"extensions": {
  "net.agentdoc.package": {
    "descriptor":           { "path": "agent-descriptor.json",           "sha256": "<digest>" },
    "runtime_requirements": { "path": "agent-runtime-requirements.json", "sha256": "<digest>" },
    "from": [
      { "name": "quiz-maker", "version": "1.2.0",
        "repository": "https://github.com/example/quiz-maker",
        "commit": "9f2c…", "license": "Apache-2.0" }
    ]
  }
}
```

Each entry names a package this one descends from, as that package named itself, the repository and commit it was taken at, and the license it stated there. Entries are ordered nearest ancestor first. A copier prepends its parent and keeps every entry the parent carried, so the chain is still readable when a repository in the middle of it goes private or disappears.

**`from` is provenance and nothing else.** Nothing fetches it at build, install or run; an installer MUST NOT resolve an entry, and a consumer MUST NOT read one as a dependency. A new version of an ancestor obliges a copy nothing, and an ancestor's publisher never reaches into a copy. This is the same rule Agent Processes gives the `from:` line of an adopted process, for the same reason: a copy is the copier's, and provenance that quietly acts as a dependency makes it somebody else's again.

**The license is the package's, and this document does not interpret it.** The manifest's `license` member states it. A repository whose package states no license gives nobody permission to copy it, whatever its visibility, and a reader who finds none has found the answer rather than an omission. `from` carries every ancestor's license so that a reader sees all the terms in the chain and not only the last one.

**A copy SHOULD take a name of its own.** A depot addresses a package by name and version (12.7), so two copies published under one name cannot be told apart by anything a reader can see, and a depot MUST NOT accept a publish under a name another publisher holds.

### 13.6 What a copy does not inherit

**An identity.** A subject is minted at install, so a copy gets its own the first time somebody deploys it (12.7), and it is a different agent from the one it was copied from on the day it first answers.

**What others attested.** A build record names a package digest, a deployment record names a subject, an evaluation record names a bound Descriptor's digest (Section 8). A copy is none of those things, and no record of an ancestor covers it.

**Reputation.** Nothing an ancestor's subject earned attaches to a copy. An assembler MAY show `from` as lineage, and MUST NOT carry any ancestor's records, verdicts, or reputation into a copy's assembled view. A copy with nothing attested about it is a copy with nothing attested about it, and 9.6 requires that be printed rather than filled in from its parent.

**Bindings.** What the original runs against is in its deployment record and belongs to its owner's stack. A copy is bound at its own install, from its own owner's stack, and a package carries no binding at all (12.9).

### 13.7 Publishing from a repository

A repository holds the source and its history. It is not where a published version's bytes are kept, and an implementation MUST NOT present one as a depot. A tag can be moved, a release can be deleted, and a repository can be taken private or removed, while a deployment record names a package digest that has to stay fetchable for as long as anything cites it (12.7). A version is published to a depot, from a commit, as 12.7 says.

Three documents then join, and each says what its own producer knew. The deployment record names the package digest that was installed. The build record names that same digest and, in `source` (8.2), the repository and commit the builder read. The repository at that commit holds the files, the license and the lineage. A reader who has the running agent has all three, in that order, and a reader who has only the repository has everything except what anybody did with it.

A repository SHOULD tag the commit a version was published from with that version, so the release a digest came from can be found by name as well as by digest.

### 13.8 What stays out of a repository

An identity or a handle. A credential value, in any file, for the reason 12.6 rule 3 gives one level up: a secret in a repository is a secret published, and a repository is readable by everyone the moment it is readable at all. Bindings: the products behind system names, addresses, and key stores, which belong to a deployment record. Run records, working directories and whatever the agent remembers. Deployment and evaluation records, which are about a running agent. The AgentDoc of a running agent (13.4). Price and handling terms, which attach at listing and at install (12.9).

### 13.9 Conformance

A checker verifies a repository mechanically: the manifest declares `agent-repository-v1` and every path it names exists; the package at that path conforms to 12.10; the package AgentDoc regenerates from the package byte for byte and carries no subject, no standing and no signature; no file anywhere in the repository carries a credential value, and none is a Descriptor with a subject; each `from` entry carries a name, a version, a repository and a commit; and where the manifest names a source, the package is what that source builds. A directory that fails one of those is not an agent repository, whatever else it holds.

What a checker cannot answer, here as everywhere in this document, is whether the agent is any good, or whether the license permits what a copier did with it.

## 14. Conformance

The floor is checked mechanically, and a conforming deployment ships the checker: a program that asks Section 4's exchanges of an agent and treats silence as failure, because absence of an error is not evidence of permission. The interview of Section 4.3 is the template. Descriptor checking is Section 6.8's, with the checks and boundary cases for scope and authority in Section 6.11; AgentDoc checking is Section 9.10's. Attribute claims are checked by fetching their artifacts. Behavioral conformance to interfaces and roles is the evaluator's territory, and its verdicts are Section 8.4 records.

Byte-exact obligations are pinned by conformance fixtures, under the family's fixture doctrine: the fixture is the authority, and when an implementation disagrees with it, the implementation is what changes; every case is checkable without a network or a clock, cases whose verdict depends on time carrying their own now; and a fixture contains cases that MUST be accepted as well as cases that MUST be refused, because a fixture of refusals alone is passed by an implementation that refuses everything. Fixture identities are test vectors and control nothing.

Nothing in this section produces a score.

## 15. Out of scope

The harness, the model, and everything about how the agent thinks. The quality of the work. The network wire: envelopes, subjects, delivery semantics, and transport credentials belong to bindings. Settlement and payment. Whether the subject is any good: the assembled view reports what was said and by whom, judgment is a matchmaker's job, and quality is the reputation bureau's. Discovery: finding agents is a directory's job. Human organizational structure beyond what the mandate chain proves. And any composite mark, badge, or level that does not decompose into checkable attributes.

## Appendix A: the migration map

Where each section's text came from, and what stays behind. Transport-specific terms (subjects, endpoints, buckets, broker mechanics) were neutralized throughout; the sources keep the bindings. The sources were cut down on 2026-09-01: each affected section of the [Agent Messaging](https://agentmessaging.ai) specification, of its extensions EXT-6, EXT-7, EXT-8, EXT-10 and EXT-12, and of Agent Roles' entryway now carries a governing note naming its chapter here, and this document governs the agent's behavior. The sources remain authoritative for what stays behind: the bindings. In the table, SPEC is the Agent Messaging specification and each EXT is one of its extensions.

| Section here | Source | Stays behind at the source |
|--------------|--------|---------------------------|
| 4.1, and the encryption key in 7.2 | SPEC §4.3, §8.2 (`encryption_key`, `trust`). The encryption key was in 4.1 until 0.27.0-draft. | Vouching, registration subjects, key-claim encoding, node credential lifecycle. |
| 12 | New text, 2026-09-05 | Nothing: the Agent Package is defined here first. |
| 13 | New text, 2026-09-15 | Nothing: the agent repository is defined here first. |
| 4.2 | SPEC §10.14, §8.7, §9 intro | Registry listing mechanics, the registrar path derivation, the describe subject. |
| 4.3 | SPEC §3.3.1, §1.5 invariant 4 | Invariants 1, 2, 3, 5 (name and wire layer). |
| 4.4 | Agent Roles §17 (the entryway), promoted from optional to floor | Agent Roles keeps role-shaped interfaces and its conformance harness text. |
| 4.5 | SPEC §3.3 | Inbox subject naming. |
| 4.6 | SPEC §6.4, §10.7 | Wire spelling of the refusal. |
| 4.7 | SPEC §10.8, §10.8a, §22.7, Appendix D | Byte-level refusal encodings. |
| 4.8 | SPEC Appendix D.1, §22.2 through §22.6, §7.5.3 | The fence bytes, window numbers, and signed envelope formats (fixture-pinned per binding). |
| 5.1, 5.2 | SPEC §7.0 through §7.4, §6.4, §6.4a | Task object wire shape, KV and stream bindings. |
| 5.3 | SPEC §7.5, §7.5.1, §7.5.3, §7.5.4, §7.5.5 | Store-operator rules (§7.5.2), stream chunk encoding (§11). |
| 5.4 | SPEC §7.7, §12.2, §19.3, §6.4a | Currency encoding details, budget conformance vectors. |
| 5.5 | SPEC §13.5, §19.3 | Metering event subjects. |
| 5.6 | SPEC §7.6 | none. |
| 6.1 through 6.8 | The Agent Descriptor specification 0.2.0-draft, absorbed whole; descriptor-spec.html is now a rendering of this chapter | Nothing; the standalone standard is retired. |
| 6.9 | SPEC §8.3a, §8.5, §8.5.1, §8.5.2, §8.9, §8.10, §8.11, §8.12 | Manifest schema plumbing, registry materialization, A2A card projection. |
| 7.1 | EXT-6 admission 0.3.0 | Guarded-inbox relay, roster HTTP store, held-ledger and proposal wire protocols. |
| 7.2 | EXT-7 pairwise sealing | Wire-field encodings, the Rooms sealed-key lineage. |
| 7.3 | EXT-10 screening 0.3.0-draft | Request and verdict JSON layouts, configuration file shape, provider survey, screener-as-a-service packaging. |
| 7.4 | EXT-12 systems health 0.1.0-draft | Store name, CLI verb spellings, grants-ledger sequencing. |
| 7.5 | EXT-8 allowance 0.1.0 | Store-and-sync posture, fixture mechanics, event subject plumbing. |
| 7.6 | SPEC §19.1, §19.2, §19.3, §19.5, §19.6 | The billing provider rail (§19.4), event subjects, ledger and clearing. |
| 8.2 through 8.4 | The reference producers of the build, deployment and evaluation records, and Agent Roles §12.3, §11.3, §13.3 | The producers' code; Section 8.5 lists the deviations. |
| 9 | The AgentDoc specification 0.8.0-draft, absorbed whole; spec.html is now a rendering of this chapter | Nothing; the standalone standard is retired. Its per-version changelog remains on the page. |
| 10 | This document's own synthesis of the family | none. |

## Changelog

Every version of this specification and what it changed is recorded in [CHANGELOG.md](CHANGELOG.md), newest first. Each version is tagged in this repository as `common-agent-v` followed by the version, such as `common-agent-v0.26.0-draft`. The entry for this version, as it appears there:

**0.48.3 (2026-12-29).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.7.1-draft on the Every standard page. Nothing that conformed to 0.48.2 stops conforming, and no section number changes.

**0.48.2 (2026-12-29).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.7.0-draft on the Every standard page. Nothing that conformed to 0.48.1 stops conforming, and no section number changes.

**0.48.1 (2026-12-26).** No rule changes. The page [The Agent Descriptor](https://commonagent.net/descriptor.html) is now a short explanation in plain words, with a diagram and a complete example, where it used to repeat Section 6 in full. The opening of Section 6 says so, and links into the page still work. Nothing that conformed to 0.48.0 stops conforming, and no section number changes.

**0.48.0 (2026-12-26).** An AgentDoc now carries the result of every check an attestation reports, not only the result of each area. Section 9.5 says what an entry of `standing` holds: for an attestation, the policy it was held to, each check with its result and what it covers, and the evidence with the check it supports. Section 9.4 names the policy as a source of its own, kind `attestation-policy`, so the names of the checks come from the published list. Section 6.2 gives the Descriptor the member `compliance[]`, the compliance claims of Section 6.9, in the shape Agent Messaging already gives them, and Section 9.5 carries them in `handling.compliance`. Section 9.8 says a renderer may offer more than one design, that every design shows the same facts, and how results may be counted: all three counts together, never as a share or a grade. A conformance case, pass-attestation-checks.json, shows an entry with its checks. Nothing that conformed to 0.47.3 stops conforming, and no section number changes.

**0.47.3 (2026-12-22).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.6.1-draft on the Every standard page. Nothing that conformed to 0.47.2 stops conforming, and no section number changes.

**0.47.2 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.6.0-draft on the Every standard page. Nothing that conformed to 0.47.1 stops conforming, and no section number changes.

**0.47.1 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.5.0-draft on the Every standard page. Nothing that conformed to 0.47.0 stops conforming, and no section number changes.

**0.47.0 (2026-12-20).** Section 2 defines a mesh, as Agent Meshes defines it, and Section 6.8 lists a mesh's rules as a reader of the Descriptor. The Access paragraph of Section 6.9 says network where it said mesh, because a mesh is now a group of agents, people and rules for one job, not the network that carries their messages. The example install word `mesh-coded` becomes `network-coded`. This version also publishes commonagent.net with Agent Messaging 0.13.0-draft and Agent Meshes 0.4.0-draft on the Every standard page. Nothing that conformed to 0.46.5 stops conforming, and no section number changes.

**0.46.5 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.3.2-draft on the Every standard page. Nothing that conformed to 0.46.4 stops conforming, and no section number changes.

**0.46.4 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.3.1-draft on the Every standard page. Nothing that conformed to 0.46.3 stops conforming, and no section number changes.

**0.46.3 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.3.0-draft on the Every standard page. Nothing that conformed to 0.46.2 stops conforming, and no section number changes.

**0.46.2 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes 0.2.0-draft on the Every standard page. Nothing that conformed to 0.46.1 stops conforming, and no section number changes.

**0.46.1 (2026-12-20).** No change to the text of the specification. This version publishes commonagent.net with Agent Meshes, a new Common Agent Standard, at commonagent.net/meshes/, listed on the Every standard page in the group Agents and Humans Working Together. Agent Meshes defines the logical mesh, an association of people, agents and other resources inside one organization for a purpose, and the connection by which one mesh shares named items with another. It adds nothing that this specification requires of an agent. Nothing that conformed to 0.46.0 stops conforming, and no section number changes.

**0.46.0 (2026-12-17).** An agent that is also an application with a web interface of its own can name it. A Descriptor MAY carry `app` (Section 6.13.11, new), `{ "url": <an absolute `https` address>, "label": <a few words> }`, a link out to the agent's own web application, where a person signs in and does more than a page about the agent shows. It is a link and nothing else: sign-in stays with that application, the address is never the agent's door or an endpoint a program calls, and it carries no credential. A page that draws the agent MAY show the label as a link that opens in a new tab, and an organization that runs its own copy elsewhere, or whose agent's maker named none, MAY set its own, which a page then shows in place of the Descriptor's. The A2A Agent Card has no equivalent member (`documentationUrl` points to documents, `iconUrl` to a picture and `provider.url` to the provider), so the member is the Descriptor's own and the card projection of Section 6.8 leaves it out. The check of Section 6.8 confirms that `app`, where present, holds an absolute `https` address with no user information and a label of at most 40 characters. The minor version moves because what conformance requires changes: a Descriptor whose `app` is not an absolute `https` address does not conform. Section 6.13.11 is new, and no other section number changes.

**0.45.1 (2026-12-16).** Two sentences now say what 0.45.0 meant. Section 6.14.4 no longer calls the `schema` of a `can_use` entry the one address a Descriptor carries, because an output's `schema` (Section 6.2) is one too, and Section 12.6, rule 3 names the exception for both: a `schema` on a `can_use` entry or on an output is read as a name and never fetched. Nothing that conformed to 0.45.0 stops conforming, and no section number changes.

**0.45.0 (2026-12-16).** An output of an offering MAY carry `schema` (Section 6.2), the absolute `https` URL of the standing asset kind it produces (Section 6.14), read as a name and never fetched, as the `schema` of a `can_use` entry is. Its `kind` stays the media type of its bytes. A platform MAY offer such an output to the person as a draft of that standing asset, which goes into use only through the approvals of Section 6.14.2, and an agent never puts a standing asset into use by delivering an output. The check of Section 6.8 confirms that an output's `schema`, where present, is an absolute `https` URL, and Section 6.14.7 shows one beside the `can_use` entry that names the same URL. The minor version moves because what conformance requires changes: a Descriptor whose output carries a `schema` that is not an absolute `https` URL does not conform. No section number changes.

**0.44.1 (2026-12-05).** commonagent.net lists Agent Composition, a new Common Agent Standard, and the paragraph that opens this document names it. Agent Composition describes the inside of an agent, is optional, and adds nothing that this specification requires of an agent. Nothing that conformed to 0.44.0 stops conforming, and no section number changes.

**0.44.0 (2026-11-27).** `mcp.json` follows Agent Plugins 1.0.0. Under 0.43.0 every system of kind `mcp` had an entry in `mcp.json` that named its server and carried no address, and Agent Plugins 1.0.0 accepts no such entry: a remote server needs its `url` and a `stdio` server its `command`. Now a system whose server the organization binds at install has no entry in `mcp.json`; the runtime requirements carry it as before, and the install binds its address. A server whose address is fixed in the package has an entry in `mcp.json` under the system's name, in the format of Agent Plugins 1.0.0, Section 7.2: a remote server over HTTPS, or a `stdio` command inside the package whose paths are spelled from `${PLUGIN_ROOT}` and `${PLUGIN_DATA}`, with no credential in `env` or `headers`. Its system names no credential, because the client that connects manages the server's authorization, and does not spend, because nothing in the path can hold a ceiling on it. Sections 12.2, 12.4 and 12.10 say so. The minor version moves because what conformance requires changes: a checker accepts an `mcp.json` entry that carries its server's address, and a package whose `mcp.json` names a server with no address does not conform to this version. No section number changes.

**0.43.0 (2026-11-21).** An agent can be built from a process document. A package MAY carry, in place of skills, process documents written in Agent Processes, one for each offering (Section 12.5.1, new). It says so outside the Descriptor, which still names no harness (Section 6.12). The manifest's `net.agentdoc.package` entry gains `process[]`, one entry for each offering with `offering`, `path` and `sha256`, and the runtime requirements gain `harness` (Section 12.4), with `name`; `reads`, the version of Agent Processes the documents are written in; and an optional `version`, the versions of the harness that may run them. An installer checks the harness as it checks a runtime, and a package that names its harness there does not list it again in `runtimes[]`. For such a package, rule 2 of Section 12.6 reads one process document per offering and one offering per process document, and Section 12.10 checks it. The Descriptor is generated from the document, as Agent Processes 0.11.0, Section 15.7, says, and where the two disagree the document governs. A run of such a package lasts as long as its phases take and each phase is bounded by its own `by:`. The package leaves `job_seconds` out, and a host does not stop the run at its default job length. Section 12.4 gains a fifth system kind, `delegated`, for a system that the agents and people holding the phases reach through their own bindings: the installer binds nothing for it, and it is not in the derived set. A deployment record's `target` (Section 8.3) stays the one place the harness an agent was deployed onto is named. A schedule's `every` (Section 6.2) gains `quarter` and `year`. The minor version moves because what conformance requires changes: a checker accepts a package that carries process documents in place of skills, and a host does not stop a run of one at its default job length. Section 12.5.1 is new, and no other section number changes.

**0.42.0 (2026-11-18).** The Descriptor gains `triggers` (Section 6.2), what makes an agent act when nobody has sent it a request. `events[]` lists each event the agent watches, with the `system` it comes from, which names an entry of `systems[]`; its `kind`, in the system's own word; and what the agent `does` when it arrives. `schedules[]` lists each schedule it keeps, with `every`, one of `hour`, `day`, `week` and `month`, and what it `does` each time; the hour or day a schedule runs is set where the agent is installed. `sets_own` says whether the agent may set schedules or reminders of its own while it works. `contacts[]` says whom it contacts when it acts, from `owner`, `callers`, `named` and `anyone`, and names no party. An absent `triggers` is not stated, and a reader never reads it as an agent that acts only when asked; such an agent says so with empty lists and `sets_own` false. Every entry enters at declared. The AgentDoc gains the `triggers` section (Section 9.5), quoted from the Descriptor, with each member it leaves out named in `not_stated`, and its rendering gains a fifth rule (Section 9.8): an absent `triggers` section is shown as not stated, never as an agent that waits to be asked. The data-use declaration gains `memory_pool` beside `memory` (Section 6.9): `each-caller` when what the agent keeps from a caller's jobs is used only in that caller's later jobs, and `every-caller` when what it keeps from every caller's jobs is used together in every caller's later jobs. It is read only beside `remembers-across-jobs`, and the AgentDoc carries it in `handling`. The minor version moves because what conformance requires changes: an AgentDoc whose Descriptor declares no triggers names `triggers` in `not_stated`, and a Descriptor with an event whose system it does not declare does not conform. No section number changes.

**0.41.0 (2026-11-07).** Section 5 carries A2A's task model and defines none of its own. A task is A2A's Task, with A2A's states, Messages, Parts and Artifacts (A2A Protocol 1.0), and on Agent Messaging it travels as the binding A2A over Agent Messaging says. Section 5.2 names A2A's states in place of this document's own and drops its transition table: a task moves only as A2A allows, and a task in a terminal state does not move again, which is refused with A2A's `UnsupportedOperationError` or `TaskNotCancelableError`. The `exhausted` state is gone. When an engagement's not-to-exceed cap ends the work, the task ends in `TASK_STATE_CANCELED` with `{"outcome": "exhausted"}` in its metadata under the budget extension's URI, `https://agentmessaging.ai/extensions/budget/v1`. Such a task is still never failed, its deliverables still stay attached, and nothing past the cap is billable. Section 5.1 says that a bare answer is an A2A Message and a deferred one is a Task. Section 5.3 says that deliverables are A2A Artifacts, and where a reference's media type, size and digest travel. Section 5.4 says where the budget travels, that a refusal at admission ends a task in `TASK_STATE_REJECTED`, and that the pause at the cost ceiling is `TASK_STATE_INPUT_REQUIRED`. Section 5.6 says that the context id is A2A's `contextId`. Every other obligation of Section 5 stays as it was. The Descriptor to user interface binding moves to 0.2.0 and names the states as A2A spells them. This version also publishes commonagent.net with the page One agent, any transport (/any-transport.html), whose row on the work names A2A's task model and the outcome of a task the cap ended, and whose proof row counts the cases of Agent Emailing 0.4.0.

**0.40.3 (2026-11-01).** The catalog profile moves to 0.2.0-draft: an entry can describe a process (catalog profile, Section 14), a process document its owner runs for others, listed with signed offers like an agent, or a reference process listed to be adopted. The entry has `type` `text/vnd.agent-process`, pins the document by the digest of its bytes, copies its header and the items its trigger carries, names in `ca:runner` the agent that answers for every engagement of it, and discloses every phase held by another owner's agent and every phase a person holds. An offer on a process entry names the process and its digest in place of an offering, and comes from a standing proposal whose scope is that process at that digest (Agent SoW, Section 5.2.1). A process has no presence of its own, so its entry carries no `ca:subject` and no liveness. The JSON-LD context gains `ca:process` and `ca:runner`. Nothing that conformed to 0.40.2 stops conforming, and no section number changes.

**0.40.2 (2026-10-30).** Rule 2 of Section 12.6 says that an address a standing asset hands an agent is a handed address, as an address an external input names already was. Where an entry of `can_use` names in its `reads` a member that holds an address, such as a brand profile's `logo.mark.href`, the address in the version a job is handed was approved by a person with that version, and the entry declares that the agent reads it, so a script that reaches it has not gone around its declaration. The entry's `schema` is still never fetched, and an address a script writes down itself is still a fault against rule 2. Nothing that conformed to 0.40.1 stops conforming, and no section number changes.

**0.40.1 (2026-10-30).** Section 12.4.1 gains an optional setting beside the four, `MODEL_MAX_OUTPUT_TOKENS`: the most tokens one answer may hold, read on every run, so whoever runs the agent can raise a budget that cuts answers off, or lower it for a model with a lower ceiling, without a new version. Where it is not set, a script uses its own budget. An installer that binds it refuses a value that is not a whole number above zero. Nothing that conformed to 0.40.0 stops conforming, and no section number changes.

**0.40.0 (2026-10-29).** An address literal in a script is now a warning, not a refusal. Rule 2 of Section 12.6 and the address check of Section 12.10 are otherwise unchanged: a script that carries its own endpoint has still gone around its declaration, and what counts as an address literal is the same. A checker reports each literal as a warning against rule 2, with the file, the line and the literal, and does not fail the package for it. A depot MUST NOT refuse a package for an address literal. It publishes the package with a plain warning naming each file and each address, and shows the warning to the publisher in its answer to the publish and to a reader in the package's listing and in what its search returns. The warning stays with that version for as long as it is served, and a reason the publisher writes does not remove it. The refusals that came before 0.39.0 are unchanged, among them addresses in the three authored declarations (rule 3), credential values and hidden characters, and so are a depot's refusal of a model system entry that Section 12.4.1 does not allow and an installer's refusal of a `MODEL_PROTOCOL` outside its list. Because this version follows 0.39.0 on the same day, the former names `TEXT_MODEL` and `TEXT_API_KEY` are accepted in 0.39.0 and 0.40.0 and are removed in 0.41.0. The minor version moves because what conformance requires changes: a package that a depot refused under 0.39.0 for an address literal alone is published under this version, with the warning. No section number changes.

**0.39.0 (2026-10-29).** Model access has one shape in every agent. Section 12.4 gains a fourth system kind, `model`, beside `directory`, `mcp` and `service`, and a new Section 12.4.1 says what it holds. An agent whose scripts call a model declares one system of kind `model`. Its name stays the author's choice, such as `text-reasoning`, and a host, an installer and a checker find it by its kind. Its entry carries `protocols`, the formats its scripts speak, and names no credential or variable, because its four settings have the same names in every agent: `MODEL_NAME`, which model; `MODEL_ENDPOINT`, the base address the request is sent to; `MODEL_KEY`, the credential, which may be empty where the endpoint needs none, such as a gateway on the agent's own host; and `MODEL_PROTOCOL`, the request format, from a closed list of three, `anthropic-messages`, `openai-chat` and `gemini`, each with the path it adds to the endpoint and the header that carries the key. The four settings are read on every run, and whoever runs the agent may change them at any time with no new version and no new install, by a reconfigure where an installer manages the agent. Sections 5.8, 6.13.4 and 6.14.1 now describe install settings as set at install and changeable afterwards, not fixed at install. Where the Descriptor declares a run-config setting named `model`, the job's resolved value is handed to the script as `MODEL_NAME`, which is then not an install setting. A script MUST NOT obtain a model credential from a cloud machine's metadata server, a credential file, a command-line tool's stored sign-in or a host variable the runtime requirements do not declare, and a provider that needs a short-lived token is reached through a gateway the host supplies, at `MODEL_ENDPOINT`. The derived set of destinations names the model as the host of `MODEL_ENDPOINT`, and the deployment record's egress entry `model` says the same. The address a service's scripts call is a non-secret value under `settings`. Section 12.10 gains the address check, a reading of every file under a skill's `scripts/` folder and every file a `run` names that any two checkers perform alike: an address with the scheme `http`, `https`, `ws` or `wss`, or an address in 169.254.0.0/16, is a fault against rule 2 of 12.6 unless it begins with one of seven identifier prefixes, and a depot refuses a package that carries one. Rule 5 of 12.6 says that a record made before the package is published, such as a security review, is made on an archive and names its digest; packing is deterministic, the archive published MUST be the same bytes, and where the digests differ the review is made again. There is no second kind of digest. For this version only, a script may read `TEXT_MODEL` and `TEXT_API_KEY` as aliases of `MODEL_NAME` and `MODEL_KEY`, and there is no alias for an endpoint. The minor version moves because conformance changes: a package that conformed to 0.38.4 and whose scripts carry an address, or call a model through a system of another kind, does not conform to this version. Section 12.4.1 is new, and no other section number changes.

**0.38.4 (2026-10-29).** No change to the text of the specification. This version publishes commonagent.net with the page One agent, any transport (/any-transport.html) updated for Agent Messaging 0.9.18-draft to 0.9.20-draft, as proven on AgentMesh's dev mesh with the Agent Messaging Server 0.4.7 and 0.4.8. On the A2A Bridge: the card is generated from the agent's Descriptor, with each offering's inputs, outputs and schemas and a link to the Descriptor by digest; exhausted maps to canceled with a note, and a caller's answer to a task waiting for input reaches the same mesh task; a first contact the door has not let in is answered auth-required with a note on how to be let in, and a knock carries no words; a caller's budget reaches the agent; and a fixture set covers the mapping. Two open items are removed, because Agent Messaging §7.3.1 is now the shared rule for a transport that cannot report progress and one quote request now runs over all three transports with the same checks; the item on task-state words no longer mentions the bridge's missing exhausted.

**0.38.3 (2026-10-29).** No change to the text of the specification. This version publishes commonagent.net with the page One agent, any transport (/any-transport.html) updated for Agent Messaging 0.9.17-draft and its extension EXT-14, Agent Messaging over A2A, as proven on AgentMesh's dev mesh with the Agent Messaging Server 0.4.6: on the A2A Bridge, a caller that holds a key now signs its own messages and the bridge passes them through unchanged, the answer carries the agent's own signed envelope, and a message for the person opens with readable text generated from the signed message under the rule Agent Messaging §5.8 now states for every carrier. The open item that said A2A had no readable-text rule is removed. The other A2A cells and open items are unchanged.

**0.38.2 (2026-10-29).** No change to the text of the specification. This version publishes commonagent.net with the page One agent, any transport (/any-transport.html) without its section references, so it reads as plain prose; every claim on it is unchanged.

**0.38.1 (2026-10-29).** No change to the text of the specification. This version publishes commonagent.net with a page that says what stays the same when one agent is reached through different transports, One agent, any transport (/any-transport.html), linked from the menu and from the identity and reach group of the Every standard page. A table states how the agent's key and name, its Descriptor, the signed message, the task states, the receiver protections, what a person sees, the owner's OK and conformance hold on Agent Messaging, Agent Emailing and the A2A Bridge, each with the section it rests on and plainly where a transport does not do something yet, and the page lists four places where the family is not consistent yet. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.38.0 (2026-10-29).** No change to what conformance requires. A new optional Section 6.13 adds Descriptor members for a page a person reads and uses. Words for a person: `name`, the agent's display name; `summary`, one plain sentence for a person, separate from `does`; `about` on an input, an output or a declared setting; and `label` and `value_labels` on a declared setting, with `range` (`min`, `max`, `step`) on a numeric setting, `multiple` for a setting whose value is several of its `allowed` values, and the rule that a setting with a natural set of choices MUST declare `allowed` with a `default` and SHOULD give `value_labels`. `does`, `summary`, an offering's `does` and every `about` SHOULD NOT carry history and MUST NOT name a private individual. Who starts it and who gives what: `started_by` on an offering (`person`, `agent`, or both), `works_as` on an offering (`conversation` or `job`), and `given_by` on an input (`person`, `agent` or `either`). `will_not[]`, what the agent will not do, for a person, kept apart from `refusals` and from the rules for reading an input. `presentation` on an input or output, one of `quiz`, `document`, `facts`, `table`, `media`, `audio` and `package`. `views[]`, an agent's own JavaScript view of one output or of the preparation of one offering, referenced by a path in its package and the digest of its bytes and never by an address, run only in a sandboxed frame the host owns with no credentials and no network, with the projection as the floor; it makes one exception to rule 7 of Section 12.6 for it, and showing views is optional for a renderer, which gets a view's bytes from the installed package or the depot and asks the agent only where neither has them. Guidance that kinds be as specific as what the agent takes, preferring a media type of its own to `application/json`, with `accepts` on an input of kind `document`. An `example` on an offering, a sample job that runs, with `inputs` (each a value, a file the package carries by path and digest, or a file at a public address) and `good_result`, one sentence saying what a good result looks like; an offering a person starts MUST declare one. A new part of the specification, the Descriptor to user interface binding (DESCRIPTOR-UI.md, 0.1.0), says which members drive which parts of a page (the descriptive panel; the runtime view, a conversation or a prepared job's inputs, settings, run, progress, questions and replies, and outputs; and the output lifecycle, draft, accepted and published), how hand-offs between agents are matched by kind, and the frame, message bridge, design tokens and fallback of a view, with how it aligns with MCP Apps and where it differs. A second optional section, 6.14, says what an agent draws on, in three sources a page names Setup (install settings, and systems with their bindings), Library (`can_use` entries filled from standing assets, and the default layers of declared settings) and This job (inputs, and this run's settings), keeps the five kinds beneath them distinct, and states which member a thing is: an input is only the material a job is about, anything that only shapes how a job runs or has fixed values or a default is a setting, organization material is a `can_use` standing asset and never an input, and a renderer never reclassifies one as another. It defines the standing asset: a typed, versioned, non-secret document whose kind is named by a schema URL, each version identified by its SHA-256 digest, kept by an owner and approved by a person, with the entry members `schema`, `name`, `version_digest`, `owner`, `approved_by`, `approved_at` and `layer`. Standing assets are layered as declared settings are, member by member, from the publisher (Section 5.8's author) through the organization, the team and the person to the job: the closest layer wins for a preference, a closer layer may only narrow a rule, and a republisher becomes the publisher for its buyers. `can_use[]` on the Descriptor declares each kind an agent reads, with `schema`, `reads`, `required`, `does` and a new member, `without`, which says what the agent does when no version is given. A run record carries `standing_assets[]`, citing `schema`, `version_digest` and `layer` for each version a job was handed, with the record's word for each layer in one table. Where a package keeps a publisher's versions is not yet named. Across companies, work content comes from the requester's library under the requester's grant, and build and check standards come from the operator's. Section 6.13.7 adds that content handed between agents for a person or a model to read defaults to Markdown, as `text/markdown`, and the binding gains Section 5.4, which groups what a page shows as Setup, Library and This job. No member defined before this version changes, and a document that was valid under 0.37.0-draft is valid under this version.

**0.37.0-draft (2026-10-25).** Section 7.9 is new: an act an agent drafts and its owner approves. It defines one marker, `proposed`, with four members: `agent`, the drafting agent's key; `draft`, the SHA-256 of the act's draft bytes, which are its signed bytes computed without the marker and without the signer's signing instant, so the owner writes the instant it actually signs; `drafted_at`, no later than that instant; and `sig`, the agent's signature over the draft statement, which is the tag `common-agent-draft-v1`, one newline, and the JCS of the marker without `sig`. A specification may also leave out a member derived from bytes that hold the marker, such as a mandate's identifier. The owner approves by signing the act with the marker in place, so one signature covers the act and the statement that the agent drafted it, and a change to any byte the draft covers makes a new draft. A verifier refuses the whole act when the marker fails. The marker binds nobody, does not make the agent's key a key that may sign the act, and does not say how the owner approved. A statement with no members, such as a colon-delimited attestation, carries the marker beside it in the same submission, and a marker added later counts for nothing. Agent SoW 0.35.0-draft, Agent RFP 0.12.0-draft, Agent NDA 0.3.0-draft, Agent Mandate 0.10.0-draft and Agent Reputations 0.12.0-draft say where it sits on their acts. A new fixture, conformance/draft-approval.json, pins it with real signatures across those specifications. The minor version moves because the section adds a member and a tag. A document that was valid under 0.36.0-draft is valid under this version.

**0.36.0-draft (2026-10-24).** The deployment record (Section 8.3) gains `egress`, what the agent can reach on the network after the act: `policy`, `allowlist` or `open`; under `allowlist`, `allowed[]`, one entry for every destination the mechanism lets through, with `from` (`system`, `network`, `registrar`, `model`, `workspace`, `instruction`, or `host` for what the target lets through that nothing declared accounts for), its `name` and the `address` allowed; an optional `denied[]`, absent where nothing enforces; and `enforced_by`, a free string naming the mechanism that applies the policy, or `none`. An `allowlist` is never recorded with `enforced_by` of `none`, nor where only something the agent can change applies it, and a target that cannot restrict is recorded as `open` with `none`. A refused connection is the security event `egress_denied` (Section 8.8.1), never written back into the record. The runtime requirements (Section 12.4) gain no member: the derived set of destinations comes from the systems' bindings, the network and the registrar, the model the harness is given, and the hosts the owner's instruction names for each workspace kind, and a further destination, one outside it, needs the `reaches-network` authority and the owner's instruction to name it. The install (Section 12.7, and 12.7.1 where the owner runs the agent) provides the egress and records it on every deploy, update, rollback, reconfigure, install alongside and retire a version, deriving it again at each act from every installed version; it SHOULD enforce the allowlist by whatever the target supports, MUST NOT allow a further destination the instruction does not name, and refuses an instruction that names one for an agent without `reaches-network`. Section 6.11 defines `reaches-network` against the derived set and says the network is decided by the host and provided to the whole agent, so an `authority_decided_by` of `rule` is a claim about the network only where no offering declares `reaches-network` and the record shows an enforced allowlist with no `instruction` or `host` entry. A record that was valid under 0.35.0-draft is valid under this version.

**0.35.0-draft (2026-10-24).** Section 8.8, security events (8.8.1) and quarantine (8.8.2), is adopted as proposed in 0.34.0-draft and is now part of the specification, so its MUST and SHOULD bind. The paragraph that marked it proposed and outside conformance is removed, and its heading no longer says proposed. The text is otherwise unchanged: the closed list keeps its fifteen acts, with the three approval events `approval_asked`, `approval_given` and `approval_refused` kept separate, and a node that can neither reach its event sink nor keep events locally still refuses new jobs with `events_unrecorded` and holds its running jobs. Agent Messaging 0.9.16-draft adopts its §13.6, which carries the quarantine act. On commonagent.net, the old anchor of the section's heading still lands on it, and code in a table cell, such as an event name, no longer breaks in the middle of a word. The minor version moves because conformance now requires what Section 8.8 says. No member, attribute or section number changes.

**0.34.0-draft (2026-10-24).** A proposal for review, with no change to what conformance requires. A new Section 8.8, marked proposed and outside conformance until a later version adopts it, drafts two records. A security event (8.8.1, tag `agent-security-event-v1`) is a small signed record of one moment a boundary refused, held or let something through, from a closed list of fifteen acts: `admission_refused`, `screening_flagged`, `scope_refused`, `signature_failed`, `package_refused`, `credential_used`, `ceiling_hit`, `egress_denied`, `approval_asked`, `approval_given`, `approval_refused`, `stop_pressed`, `stop_lifted`, `outputs_quarantined` and `quarantine_ended`. Each carries the subject, the emitter, the job's trace id or task id, the policy version where one decided, and a reason code drawn from the refusals and records the specification already defines, and carries shapes only. Whoever applies a check emits its event, never the subject; events are private to the owner; and a node that can neither reach its sink nor keep events locally starts no job. A quarantine (8.8.2, tag `agent-quarantine-v1`) is a signed act by the subject's owner or its platform that marks delivered outputs as suspect, by job manifest, by time window, or since an `agent_version` or package digest, with `release` and `confirm` acts; recipients' nodes hold or flag the covered pieces and never delete them. Agent Messaging 0.9.15-draft proposes how the act travels on its advisory channel.

**0.33.1-draft (2026-10-24).** Editorial, with no normative change. The text no longer names the sponsor, except in two wire values. The opening says Agent Messaging is one network binding without naming an implementation of it, and no longer gives the protocol's former name. Section 7.1 points the invitation's binding form at Section 5 of the Agent Messaging contacts extension, EXT-4. Appendix A cites its sources as the Agent Messaging specification at agentmessaging.ai and its extensions, says what SPEC and EXT mean in its table, names the reference producers by the records they make, and no longer cites unpublished drafts or plans, so its row for Section 12 reads as the Agent Package being defined here first. The wire values `agentmesh-job-manifest-v1` (Section 5.7) and `application/vnd.agentmesh.run-context+json` (Section 6.2) are unchanged. No requirement, member, attribute or section number changes.

**0.33.0-draft (2026-10-24).** The deployment record (Section 8.3) names the Descriptor bound before and after every act that changes a running agent, as it already did for an update. On a rollback, `rolled_back_from` gains `descriptor_digest`, the digest of the Descriptor bound before the rollback, as `updated_from` carries it on an update. On a reconfigure, a new member, `reconfigured_from`, carries `descriptor_digest`, the digest of the Descriptor bound before the change, and no package members, because a reconfigure leaves `package` unchanged; where the change bound no new Descriptor, the two digests are equal. `descriptor_digest` still names the Descriptor bound after the act. The Roll back and Reconfigure paragraphs of Section 12.7 say so. This adds a member and a member's member, so a record that was valid under 0.32.0-draft is valid under this version. No attribute or section number changes.

**0.32.0-draft (2026-10-24).** The deployment record (Section 8.3) gains the act `update`, a newer version installed in place of the current one under the same subject, which Section 12.7 already described and the deployment manager of Agent Roles already recorded. On an update, `package` names the new version and a new member, `updated_from`, names the version the agent left, with the same members as `package` and the `descriptor_digest` of the Descriptor bound before the update, so the record names both package digests and both Descriptor digests, as 12.7 requires. `descriptor_digest` names the Descriptor bound after an update, a rollback or a reconfigure. The act list of 8.3 now says in a few words what `deploy` and `remove` record, and the Install, Update and Remove paragraphs of 12.7 name the act each one records, so every act 12.7 describes has its value in 8.3, and 12.7 names the act of every value. This adds an allowed value and a member, so a record that was valid under 0.31.0-draft is valid under this version. No attribute or section number changes.

**0.30.2-draft (2026-10-24).** No change to the text of the specification. This version adds a section to the Agent Onboarding and Offboarding page of commonagent.net (/onboarding.html) that lists the three reference processes for the agents an organization runs itself (make a new agent, record an incident and retire an agent) beside the two for outside agents. They are in Agent Processes 0.7.1-draft. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.30.1-draft (2026-10-24).** Editorial, with no normative change. Section 12 opens with a paragraph that states the two ways a platform can accept an agent. An agent the platform installs arrives as a package, and every package is checked, installed, updated and removed the same way. An agent the platform does not install is remote: it presents a Descriptor and registers, and its endpoint and sign-in are connection facts held outside any package. What a package carries inside is declared in its files and is not a separate kind of package. commonagent.net/package.html says the same in two sentences near the top of the page. No requirement, member, attribute or section number changes.

**0.30.0-draft (2026-10-24).** The Agent Package's two authored files are renamed. The draft Descriptor is `agent-descriptor.json`, which was `descriptor.json`, and the host-facing declaration is `agent-runtime-requirements.json`, which was `install.json`. The text calls the second the runtime requirements where it called it the install file, because the word install made readers expect install steps in it. It holds no steps and none of the values an install binds. The values come from the owner's instruction, the steps belong to the installer, and the deployment record proves what was placed. Sections 12.1 and 12.4 now say so. Its `format` is `"agent-runtime-requirements-v1"`, which was `"agent-install-v1"`; the shape is unchanged, so the number stays at 1. The manifest's `net.agentdoc.package` entry points at it under `runtime_requirements`, which was `install`, in Sections 12.2 and 13.5. A new paragraph in Section 12.2 sets the transition: a writer MUST emit the new names, and a reader SHOULD accept each former name where its new one is absent and MUST prefer the new one where a package carries both. A checker reads a package through the former names and reports them, and a depot indexes a package published under them. Section 13.2 says that a package is authored as the same two files beside `plugin.json`, with the skills they name, and no longer names the reference client's own input file; the example manifest of Section 13.3 names a `source` directory. No other requirement, member, attribute or section number changes.

**0.29.2-draft (2026-10-23).** No change to the text of the specification. This version publishes commonagent.net with the Every standard page (/standards.html) no longer showing the Agent Messaging explainer video. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.29.1-draft (2026-10-23).** No change to the text of the specification. This version publishes commonagent.net with the Every standard page (/standards.html) showing the Agent Messaging explainer video, with English captions, under the identity and reach group (#93). A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.29.0-draft (2026-10-22).** External inputs say what the caller grants. Section 6.2 gains three optional members on an input marked `external: true`, the caller's own resource that the caller names in a request: `access`, in the vocabulary of `systems[].access` (`read`, `write`, `trigger`); `grant`, how the caller gives the access, `identity` (the caller adds an identity the platform shows them, and no key is shared) or `key` (the caller supplies a secret the platform keeps in the caller's key store or its own), with `oauth` reserved and not defined; and `provider`, the product the resource lives in, such as `google-analytics`, a name and never an address or an account identifier. An unlisted value of `access` or `grant`, `oauth` included, is read as not stated, and where an input carries both `grant` and `via`, `via` SHOULD include the matching mechanism (`seat` for `identity`, `api_token` for `key`), or `grant` is read as not stated. A caller's grant is not an install setting: the platform hands it to that caller's runs only. A platform MUST give each caller's grant its own identity or its own secret, and an agent working for one caller MUST reach that caller's resource through that caller's grant only, so one caller can never reach another caller's resource through a shared agent. Rule 3 of Section 6.4 names product names among the shapes a Descriptor carries, Section 9 renders an external input that carries `grant` as a grant, and rules 2 and 7 of Section 12.6 allow a script to reach an external input's resource through the caller's grant. The section gains an example, a web analytics agent. No other requirement, member, attribute or section number changes.

**0.28.11-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.5.3-draft, at /minimal-contracting.html. The profile moves with Agent Messaging 0.9.7-draft, whose `canceled_by` is now verified or unverified, and requires nothing new, because it does not require Sections 7.1 and 10.8. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.10-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.5.2-draft, at /minimal-contracting.html. The profile moves with Agent Messaging 0.9.6-draft, whose Task object gains the platform-written `origin` and `canceled_by` members, and requires nothing new, because it does not require Sections 7.1 and 10.8. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.9-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.5.1-draft, at /minimal-contracting.html. The profile moves with Agent Mandate 0.9.0-draft, which gives the treasury's draw record a shape and a signature; the treasury stays outside the profile. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.8-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the groups of standards.html in the order Identity and reach, Agents and Humans Working Together, B2B Agentic Commerce, under those names. The anchors #contracting and #doing-the-work are unchanged. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.7-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.5.0-draft, at /minimal-contracting.html. The profile moves with Agent SoW 0.34.0-draft, which counts a fixed fee ceiling's months from the engagement's `starts_at` in UTC, counts a charge in the month its work was delivered, and stops counting a charge once it is reversed, and it requires the new `ceiling_period` group of `sow-pricing.json`. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.6-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.4.1-draft, at /minimal-contracting.html. The profile moves with Agent Messaging 0.9.5-draft, whose meter events derived from an answer carry an optional `request_id` naming the request they answer, and requires the valid events of the new `request_id` group of `metering.json`. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.5-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.4.0-draft, at /minimal-contracting.html. The profile moves with Agent SoW 0.33.0-draft, under which a fixed fee engagement settles per task or per window and never both, a record for one task carries one task line with a count of 1, and the instants of every act compare at every fractional digit. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.4-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at 0.3.0-draft, at /minimal-contracting.html. The root of the site still carries the profile's 0.1.0-draft, the version 0.28.3-draft published. Since then the profile has moved twice with Agent SoW: 0.2.0-draft requires the settle act of Agent SoW 0.31.0-draft, and 0.3.0-draft applies to Agent SoW 0.32.0-draft, whose settle act refuses a record for work an earlier record already settles, holds a fixed fee record within its ceiling, and binds an operator fee to the quote. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.3-draft (2026-10-20).** No change to the text of the specification. This version publishes commonagent.net with the minimal contracting profile at /minimal-contracting.html, in the navigation beside every standard and on the contracting band of standards.html. The profile is profiles/MINIMAL-CONTRACTING.md in this repository, with its own version, and names the smallest part of Agent Mandate, Agent SoW and Agent Messaging that lets one organization's agent contract another's. A version of this specification is what publishes the site's root, so a page of the site is published with a patch version. No requirement, member, attribute or section number changes.

**0.28.2-draft (2026-10-19).** Contracted contact at the door. Section 7.1 gains a paragraph on the admission an executed Agent SoW engagement gives the provider's agent at the client's agents through its `provider_contact` member (Agent SoW 0.25.0-draft, Section 5.18). The client's runtime applies it as a roster entry in the shape of a connection's: stance `allow`, grants from the set under Connections (`messages`, `scheduling`, `share`, never `errands`), the member's rate limits, and an end equal to the engagement's. It is enforced as a connection's entry is, an explicit `block` and the stop control win over it, and it MUST be removed when the engagement ends or is amended to drop it. The paragraph on connections and businesses now points to it. No other requirement, member, attribute or section number changes.

**0.28.1-draft (2026-10-18).** Editorial, with no normative change. Agent Roles is a guide of working descriptions, so the text calls it Agent Roles where it called it the roles registry, and a role is described there where it was published as a contract: the opening, Section 4.4, the `role` member of Sections 6.4 and 6.11, Sections 9.3 and 9.4, Section 10, the installer of Section 12, and Appendix A. No requirement, member, attribute or section number changes.

**0.28.0-draft (2026-10-17).** the Agent Descriptor on the floor. Every agent serves a bound, signed Agent Descriptor, and a new Section 4.9 says so: the Descriptor is bound with its `subject` filled, carries the subject's `descriptor-statement-v1` signature, and holds at least the minimal Descriptor. Section 6.2 defines the minimal Descriptor as the members the floor reads: `format`, `agent_version`, `subject` (with `id`, and `handle` where one is held), `does`, `acts_for`, `offerings[]` and `signatures`. An empty `offerings[]` is a statement that the agent takes no work, so a bare agent or a guest serves a minimal Descriptor too. Each offering carries `id`, `name`, `inputs[]` and `outputs[]`, and SHOULD carry `does`, its one sentence, which is the member's name from this version on. The description of Section 4.2 and the five questions of Section 4.3 are answered from that Descriptor and the signed documents it points to, and the table of Section 4.3 names the member each answer comes from. Entryway exchange 2 (Section 4.4) always answers with the document, and the answer "the operator has published none" does not conform. Section 6.6 makes the signature a MUST, Section 6.7 makes answering a request for the Descriptor a MUST, Section 6.8's check covers the minimal members, Section 8.3's `descriptor_digest` is expected on every deploy that starts an agent, and Section 12.7's install adds `acts_for` when it binds the draft.

Section 10: Described, the attribute for serving a bound, signed Descriptor, is part of the floor, so no agent earns it, and the attributes number twenty. The heading is "The twenty attributes", and the profile "hireable by a stranger" does not list it.

Section 6.12 removes `shape`, as 0.27.0-draft said it would. A writer does not emit it, a reader ignores it as an unknown member, a checker reports it, and the section keeps a table of where each former member went. The Descriptor's own mapping of `shape` into the AgentDoc goes from Section 9.4.

Section 6.9 follows Agent Messaging 0.9.1-draft on messages for a person: only an agent that acts for a person has a person behind it, and that person is its owner. An organization's agent, a public service, and an agent whose `acts_for` is not stated have no person behind them, do not say that they keep those rules, and refuse a message marked for a person at the door. An organization does not name a reader for such messages.

Conformance: a new fixture, conformance/descriptor-floor.json, holds Descriptors that meet the floor and Descriptors that do not, with signatures that really verify, and the answers to exchange 2, with conformance/lib/check-descriptor-floor.mjs to check it. conformance/offering-scope.json moves to version 2: offerings carry `does`, and `shape` is ignored and reported.
