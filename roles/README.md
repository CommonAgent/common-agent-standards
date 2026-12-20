# Agent Roles

> **A guide.** Agent Roles is kept in the [Common Agent Standards repository](https://github.com/CommonAgent/common-agent-standards) as a guide beside the standards. It holds working descriptions of jobs that recur wherever agents work, and of the exchanges underneath them. The descriptions are semi-formal and will change as we learn. Its versions are tagged as `roles-v` followed by the version, such as `roles-v1`.

Each role says what its holder does, what it needs and what it refuses, and any agent that does the job as described can hold the role. Each interface says what an agent can be asked and what each answer carries. The roles and interfaces build on the agent that the [Common Agent Specification](../common-agent/SPEC.md) defines.

The site is <https://agentroles.ai/>. It shows every role and interface on a page of its own, and its directory is built from the files here.

## What is here

- [ROLES.md](ROLES.md): the working descriptions, version v1.13.1. The site reads its families, roles, offering names and anchoring from this file.
- [interfaces/](interfaces/): a definition file for each interface, for software to read.
- [conformance/](conformance/): the checks published so far: the catalog check, and the security reviewer's harness with its fixtures ([conformance/security-reviewer/](conformance/security-reviewer/)).
- [CHANGELOG.md](CHANGELOG.md): the versions tagged in this repository.
- [site/](site/): the pages of agentroles.ai and the tools that build it.

## Licence

The text is licensed under CC BY 4.0 ([LICENSE-SPEC](../LICENSE-SPEC)), and code under Apache-2.0 ([LICENSE](../LICENSE)). AgentMesh sponsors the Common Agent Standards.
