# Agent Meshes

Agent Meshes defines the mesh: an association of people, agents and other
resources inside one organization, for a purpose, at a point in time, with the
material its members share, the rules every agent in it must meet, and a
lifetime. It also defines the connection: a grant, for a limited time, by which
one mesh shares named items with another mesh of the same organization. The
rules are constraints on the host that keeps the meshes: who may see a mesh, who
may use what it offers, where work done in it belongs, and what may cross a
connection.

Agent Meshes is a Common Agent Standard, kept in the
[Common Agent Standards repository](https://github.com/CommonAgent/common-agent-standards).
The [Common Agent Specification](../common-agent/SPEC.md) describes one agent,
[Agent Processes](../processes/SPEC.md) describes work done in order, and Agent
Meshes describes the place where that work happens. A mesh needs no particular
network; [Agent Messaging](../messaging/SPEC.md) is one network its agents may
talk over.

## What is here

- [SPEC.md](SPEC.md): the specification, version 0.7.1-draft, status Working Draft.
- [extensions/EXT-1-connections-between-organizations.md](extensions/EXT-1-connections-between-organizations.md): the extension that lets a connection join meshes of two organizations, version 0.2.1-draft.
- [extensions/EXT-2-mesh-packages.md](extensions/EXT-2-mesh-packages.md): the extension that lets a mesh be written once, as a folder, and opened in any organization, version 0.2.0-draft.
- [schema/mesh.schema.json](schema/mesh.schema.json): the JSON Schema of a mesh document.
- [schema/connection.schema.json](schema/connection.schema.json): the JSON Schema of a connection document.
- [schema/mesh-card.schema.json](schema/mesh-card.schema.json): the JSON Schema of a mesh card.
- [schema/mesh-package.schema.json](schema/mesh-package.schema.json): the JSON Schema of a mesh package's `mesh.json`.
- [examples/](examples/): the mesh, the connection, the card and the index of the specification's examples.
- [CHANGELOG.md](CHANGELOG.md): the versions tagged in this repository.

## Versions

Each version is tagged as `meshes-v` followed by the version, such as
`meshes-v0.7.1-draft`.
