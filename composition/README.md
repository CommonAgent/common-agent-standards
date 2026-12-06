# Agent Composition

Agent Composition is a canonical model of what an agent is made of and how its
parts relate, so an agent built in any framework can be taken apart, mapped and
managed without losing track of what depends on what. A composition is one JSON
file that lists the parts of an agent, says for each whether it is portable or
bound to one harness, and records the relationships between the parts.

Agent Composition is a Common Agent Standard, kept in the
[Common Agent Standards repository](https://github.com/CommonAgent/common-agent-standards).
The [Common Agent Specification](../common-agent/SPEC.md) describes an agent
from the outside, and Agent Composition describes it from the inside. It is
optional. A composition is carried inside an Agent Plugin, under the
`extensions` namespace `net.commonagent`, in a folder named `net.commonagent/`
that holds `composition.json`.

## What is here

- [SPEC.md](SPEC.md): the specification, version 0.1.1-draft, status Working Draft.
- [schema/composition.schema.json](schema/composition.schema.json): the JSON Schema of `composition.json`.
- [examples/design-agent.composition.json](examples/design-agent.composition.json): the composition of the open-source Design agent of LangChain, at commit 86d8f66.
- [CHANGELOG.md](CHANGELOG.md): the versions tagged in this repository.
- [site/](site/): the pages of <https://commonagent.net/composition/>.

## Versions

Each version is tagged as `composition-v` followed by the version, such as
`composition-v0.1.1-draft`, and has a release on GitHub. The site of the
standard is <https://commonagent.net/composition/>.

## Licence

The specification text is licensed under CC BY 4.0 ([LICENSE-SPEC](../LICENSE-SPEC)),
and code under Apache-2.0 ([LICENSE](../LICENSE)). AgentMesh sponsors the
Common Agent Standards.
