# Changelog

Versions of Agent Composition tagged in this repository, newest first. A version is
tagged as `composition-v` followed by the version, and the text in this folder at
that tag is the text of that version.

## 0.1.0-draft (2026-12-05)

The first draft. Agent Composition is a canonical model of what an agent is made of and how its parts relate, so that an agent built in any framework can be taken apart, mapped and managed without losing track of what depends on what. It defines six kinds of part (agent, instructions, skill, file, tool and helper), four kinds of need (model, compute, key and material), nine relationships, six rules, and one JSON file, `composition.json`, with a JSON Schema. It is the inside of an agent and is optional: the Common Agent Specification stays the outside. A composition is carried inside an Agent Plugin, under the `extensions` namespace `net.commonagent`, in a folder named `net.commonagent/`. The worked example is the open-source Design agent of LangChain, at commit 86d8f66, with its composition in `examples/`. An appendix maps the layout of Deep Agents into the model. Three questions are left open: whether memory is a part or a need, where shared context belongs, and whether a skill that names another skill in its text counts as a route.
