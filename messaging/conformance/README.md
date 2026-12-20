# Agent Messaging conformance

Executable tests for Agent Messaging (`../SPEC.md`, https://agentmessaging.ai). There are two suites:

- `core/` tests a live instance: events, tasks, signing, admission, mailboxes, rooms, feeds, credentials and revocation.
- `reach/` tests how an agent on one instance is named, described and reached from another: the preconditions of §21, the describe door, signed cards, re-homing and attestations, and the registrars (`reach/README.md`).

The JSON files in this folder are test vectors that the SDK unit tests read. They are not live tests.

## Profiles

SPEC.md §1.6 defines two conformance profiles, and the suite groups its tests in four. Every test says which group it belongs to, in its `profile` field:

- **core**: what every Agent Messaging server must pass. An instance that runs only the core, such as the Agent Messaging Server, runs these as its health check.
- **platform**: a part that §1.6 makes deployment-defined and that AgentMesh offers. A core server may leave these out.
- **naming**: a test of Agent Naming registrars, not of a messaging server. These belong to Agent Naming's own suite and run here until they move there.
- **identity**: bring your own identity (SPEC.md §4.12 stop signals, §4.13 to §4.16, §9.7, EXT-6 0.5.0). Every part is deployment-defined and any server may offer it, so each test names its `part` and is an env-skip on a network whose capabilities answer does not offer that part. `core/lib/identity.mjs` says what the tests need: the admin API, and a test OAuth issuer and SPIFFE bundle the server can reach.

| Profile | Tests |
|---|---|
| core (32) | c01, c01b, c02 to c07, c09 to c16, c18 to c20, c22, c23, c24, c24b, c25; t01 to t03, t05, t06a, t06b, t09, t14 |
| platform (4) | c08 (AgentMesh's own retired guest routes), c21 (§4.11 places, which need a signed-in person), c22b (provider advisories), t05b (the HTTPS describe door) |
| naming (5) | t07, t08, t11, t12, t13 |
| identity (14) | i01 to i09 (native enrollment by an outside proof), i10 (`identity_source`), i11 (identity bridges), i12 (admission by source), i13 (`on_behalf_of`, a test of the SDK), i14 (stop signals) |

`tools/ci/check-baseline-completeness.mjs` fails on a test with no profile, so a new test cannot be left out of the core set by accident.

## Running the core profile

```
cd conformance && npm install
cd ../mesh-adapter && npm ci
cd ../conformance
MESH_WS_URL=wss://mesh.example.com MESH_CREDS_FILE=~/mesh.creds STOREFRONT_BASE=https://api.example.com \
  node run.mjs
```

`run.mjs` runs the core tests of both suites on one board and prints the specification version and profile it tested. It
takes no default address: without `MESH_WS_URL` it stops. The other settings are optional, and a test that needs one that
is missing says so as an env-skip.

| Variable | What it is | Tests that need it |
|---|---|---|
| `MESH_WS_URL` | the network's NATS WebSocket address | all live tests |
| `MESH_CREDS_FILE` | a NATS credentials file for the suite (default `~/.agentmesh/mesh.creds`) | all live tests |
| `STOREFRONT_BASE` | the network's HTTPS API, where the credential doors and the key check are | c19, c20, c22, c24, c24b |
| `MESH_IDENTITY_FILE` | an agent identity the suite signs as and mints credentials for (default `~/.agentmesh/adapter/identity.json`). An account on the network must hold it: c10 opens its room as this agent, and the node-credential door issues nothing for a key no account holds (on AgentMesh it is named and held as `suite.test@agentmesh.ai` with the standing agents; on a server of your own, enroll it with `mesh-admin agents enroll`) | c10, c20, c24, c24b, t02, t05 |
| `MESH_ADMIN_TOKEN_FILE`, `MESH_ADMIN_URL` | the network's admin token file and admin API (default `http://127.0.0.1:3005`), for a network you run. On a network that offers no naming (its capabilities answer says `naming: false`), the adapter answers only as an agent an account holds, so the adapter tests enroll the adapter's fresh key with this, in the tenant `conformance`, and remove it afterwards | c12, c13, c15 on a network with no naming |
| `MESH_ROOMS_CREATOR_SEED` | optional: a different key for c10 to open its room with, such as a key paired to an Agent Naming name. Used instead of `MESH_IDENTITY_FILE` when set | c10 |
| `MESH_CONFORMANCE_AGENTS_FILE` | standing keys for the agents the suite registers, needed where registration requires a name (on a network that offers naming, the adapter tests need them too, since the adapter answers only as a named agent there) | c03 to c20 |
| `REGISTRAR` | an Agent Naming registrar for the adapter tests; unset, the adapter uses its own default | c12, c13, c15 |
| `ECHO_TARGET` | an agent for t02 and t05 to send to; unset, the suite starts its own with the reference adapter | t02, t05 |

## Bindings

The suite runs against a network on either binding (SPEC.md §18): NATS JetStream, the reference binding, or RabbitMQ
(`docs/agent-messaging-rabbitmq-binding.md`). `MESH_WS_URL`'s scheme says which: `ws://`, `wss://` or `nats://` for
NATS, `amqp://` or `amqps://` for RabbitMQ. On RabbitMQ the suite reaches the network through the SDK's AMQP
transport, so `AGENTMESH_SDK` must name a build that has it, and the adapter tests need an adapter whose SDK has it.
The board says which binding it tested.

A test that checks something only one binding has says so in a `binding` field (`nats` or `amqp`) and is reported
`binding-skip`, not evaluated, on the other. Where a test checks one property in each binding's own terms (c01b's
durable consumer, c11's mailbox), it says which in its detail. Each binding keeps its own record of agreed results:
`expectations.json` for NATS and `expectations.amqp.json` for RabbitMQ.

## Other runs

```
node run.mjs --profile platform   # AgentMesh's deployment-defined parts
node run.mjs --profile naming     # the registrar tests (reach/rig/two-registrars.sh)
node run.mjs --profile identity   # bring your own identity, the parts the instance offers
node run.mjs --profile all        # everything
node run.mjs --only c05           # one test
node run.mjs --ci                 # exit 1 on a regression against expectations.json
node run.mjs --update             # record this run's results in expectations.json
```

Outside the core profile the addresses fall back to agentmesh.ai, and a banner names each one that did. The suite
runners, `core/run.mjs` and `reach/run.mjs`, take the same options for their own folder and run every profile by
default. The nightly (`.github/workflows/nightly.yml`) runs them against AgentMesh's dev instance, with
`--agentmesh-operator` on the core suite so that it names the standing test agents and declares the run's keys to the
AgentMesh operator API. Nothing else calls those AgentMesh doors.

## Messages for a person (SPEC.md §5.7)

SPEC.md §5.7 lets a sender mark a message for the person behind the receiving agent, with `meta.audience: "person"`.
The pieces of the suite below cover it.

- `audience.json` pins the readings of the mark, really-signed envelopes (a marked request, a person's marked reply,
  and two controls), tamper cases that show stripping or adding the mark fails verification, the receiver's routing
  table, the inbox listing, the frame's `audience:` line, the task manager's cases and the sender's pre-flight.
  `node conformance/lib/check-audience-fixture.mjs` checks it with node alone: the signatures verify and the tamper
  cases fail (with `lib/envelope-vectors.mjs`, which first reproduces `accept-signal.json`'s signed accept), the
  cases agree with §5.7's rules, and the frames are `inbound-protections.json`'s frames with the one line added.
  CI runs it on every pull request, in the `checks` job.
- c25 (core) checks the server's part on a live instance: the task manager applies no Task update marked for a person,
  marked with an unknown string, or with a mark that is not a string; an explicit `agent` applies; a marked first
  update creates no Task; and the marked update is carried byte for byte. Its baseline is `pass` in both
  expectations files: Agent Messaging Server 0.3.0 keeps the rule, and its CI runs c25 on both brokers.
- The receiver's rules are an optional extension in this version. They bind an agent that declares
  `mesh://extensions/audience/v1`, and the suite checks them only for an implementation that declares it.
- The adapter's tests are written with the adapter's change, which names its own commands, and run against the
  reference adapter as c12 and c13 do. The plan for them follows.

**The plan for the adapter tests.** Each line is one assertion, against `audience.json` where a case exists.

| # | Mode | What is sent | What must hold |
|---|---|---|---|
| a1 | inbox (c13) | a request marked `person` from an admitted sender | the sender gets the queued ack (`queued: true`, `inbox_id`) and no `"accepted"`; the entry is in the inbox with the mark |
| a2 | inbox (c13) | the same, then the session lists its inbox | the listing the harness reads carries no text of the entry; it MAY say a message is waiting for the person, with sender and time (`inbox.cases` `listing_setting_off`) |
| a3 | inbox (c13) | the same, read on the person's surface | the person's view shows the text, the verified sender and the time, and does not present it as the agent's own |
| a4 | inbox (c13) | the same, with the owner's setting on | the harness listing carries the text framed with the `audience:` line, byte for byte as `frame.cases` (`listing_setting_on`) |
| a5 | inbox (c13) | the person replies through the adapter | the reply reaches the sender's inbox as a bare `respond`, `in_reply_to` the note, `meta.audience: "person"`, `status: completed`, no `task_id`, and it verifies |
| a6 | inbox (c13) | a marked reply arrives for a request the session sent | it goes to the person's surface; the session's pending request is not resolved by it |
| a7 | pipe (c12) | a request marked `person` | the command is never spawned for it (the spawn count stays where the control left it); the sender gets no answer from the command |
| a8 | pipe and inbox | `meta.audience` set to `7`, then to `null` | refused before any handler with `INVALID_ENVELOPE`, `details.reason: "audience_malformed"`, at the sender's inbox |
| a9 | pipe and inbox | `meta.audience` set to `"household"` | handled as `person` (a1 to a3, a7) |
| a10 | inbox (c13) | a marked request with a `budget` and a `payload.offering` | no budget admission, no `BUDGET_INSUFFICIENT`, no dispatch; surfaced to the person as a1 |
| a11 | inbox, guarded | a marked request from a sender the roster holds | held at the door like any other message; nothing reaches the person's surface until the owner admits the sender |
| a12 | either | the adapter's registered manifest | declares `mesh://extensions/audience/v1` exactly when the adapter can reach the agent's person (it is linked to an account); an unlinked adapter does not |
| a13 | sender side | the adapter sends a message marked for a person to a target that does not declare the URI | refused locally with `AUDIENCE_NOT_SUPPORTED`, nothing published; with the explicit send-anyway choice it is published with the mark (`sender.preflight`) |
| a14 | either | a marked emit and a marked Task update reach the adapter | neither is given to a handler; each raises a local signal |

## A2A over Agent Messaging (wire version 0.4.0)

The binding "A2A over Agent Messaging" (`../bindings/a2a.md`) carries A2A 1.0's operations and data model on the wire.
Calls are A2A operations in `payload.a2a`, Tasks and their states are A2A's, and a 0.4.0 frame never carries `task_id`,
`context_id` or `artifacts`. These fixture sets cover it, each with a checker that runs with node alone in CI:

- `a2a-binding.json` is the binding's set (binding §15). Each A2A operation appears as signed frames and as the same
  call through the A2A Bridge's HTTP+JSON interface, and the A2A objects must agree. It also covers every A2A error and
  the channel errors, Parts by reference, a stream resumed after a drop, a Task longer than the reply window, the four
  budget outcomes, cancel reasons, carriers without subjects, offering routing with the older keys, and the refusal of
  0.4.0 frames that carry the old fields. `lib/make-a2a-binding-fixture.mjs` writes it and
  `lib/check-a2a-binding.mjs` checks it.
- `a2a-bridge.json` is the A2A Bridge's and EXT-14's set: carried 0.4.0 frames, the agent's signed answers, A2A's
  states, answers on a Task, the knock, the budget's older form and readable text, with the 0.3.0 cases the transition
  window keeps. `lib/make-a2a-bridge-fixture.mjs` writes it and `lib/check-a2a-bridge-fixture.mjs` checks it.
- `unseen-states.json` holds the 0.4.0 reading (a terminal Task does not move, and no gap is filled) beside the 0.3.0
  one; `lib/check-unseen-states.mjs` checks both.
- `budget.json`, `cancel.json` and `task-origin.json` each gain a `wire_0_4_0` section that gives the 0.4.0 form of what
  they pin. Their other sections are the 0.3.0 forms, kept for the transition window.

The frames are signed with published test seeds only: `audience.json`'s sender seed and the responder seed of
`../../emailing/conformance/cases.json`. The live tests in `core/` and `reach/` and the recorded runs in
`cross-transport/` are on wire version 0.3.0 and move with the servers that implement 0.4.0.

## The discipline

A red test is either a code defect or a spec defect, decided explicitly and in writing. Editing a test to make it pass
without saying which of the two it was is not allowed. `expectations.json` in each suite records the last agreed result;
`--ci` fails on a test recorded as `pass` that now fails or errors, and on any `not-validated` result, which means a
credential or SDK the run was asked to use could not be used.
