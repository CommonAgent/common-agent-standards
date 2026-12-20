# Agent Meshes

Agent Meshes defines the logical mesh: an association of people, agents and other
resources inside one organization, for a purpose, at a point in time, with the
material its members share, the rules every agent in it must meet, and a
lifetime. It is a logical mesh, not the infrastructure mesh of Agent Messaging. It also defines the connection: a grant, for a limited
time, by which one mesh shares named items with another. The rules are
constraints on the host that keeps the meshes: who may see a mesh, who may use
what it offers, where work done in it belongs, and what may cross a connection.

Agent Meshes is a Common Agent Standard, kept in the
[Common Agent Standards repository](https://github.com/CommonAgent/common-agent-standards).
The [Common Agent Specification](../common-agent/SPEC.md) describes one agent,
[Agent Processes](../processes/SPEC.md) describes work done in order, and Agent
Meshes describes the place where that work happens.

## What is here

- [SPEC.md](SPEC.md): the specification, version 0.3.1-draft, status Working Draft.
- [schema/mesh.schema.json](schema/mesh.schema.json): the JSON Schema of a mesh document.
- [schema/connection.schema.json](schema/connection.schema.json): the JSON Schema of a connection document.
- [examples/](examples/): the mesh and the connection of the specification's examples.
- [CHANGELOG.md](CHANGELOG.md): the versions tagged in this repository.

## Versions

Each version is tagged as `meshes-v` followed by the version, such as
`meshes-v0.3.1-draft`.
