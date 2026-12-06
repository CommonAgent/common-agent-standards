# Changelog

Versions of Agent Composition tagged in this repository, newest first. A version is
tagged as `composition-v` followed by the version, and the text in this folder at
that tag is the text of that version.

## 0.2.2-draft (2026-12-05)

The worked example is now the full composition written by an inspection of the repository (Inspect 0.8.0, at commit 86d8f66 of the Design agent), with routes-to and material added by hand; counts corrected; how links are counted is defined. The example lists 36 skills, 799 files, 86 reads across 37 pairs of skills, 46 tools and 6 helpers, and the specification and the home page carry the same counts. The readable page groups the skills into families and the files of each skill by folder. No rule, part, relationship or member of the format changes, and the schema changes only in its version.

## 0.2.1-draft (2026-12-05)

Added a readable page for the worked example, at `examples/design-agent.html`. It is built from `examples/design-agent.composition.json`, which is unchanged, and is linked from the specification and the home page. No rule, part, relationship or member of the format changes, and the schema changes only in its version.

## 0.2.0-draft (2026-12-05)

Added informative mappings for Agent Plugins, Claude Code plugins and CrewAI, as Appendices B, C and D of the specification. Each maps the framework's parts into the model and says which of its parts are portable and which are bound, and each is grounded in one real public example read at a named commit: the Sanity plugin (sanity-io/agent-toolkit, c4ab758) for Agent Plugins 1.0.0, hookify (anthropics/claude-plugins-official, 6690391) for Claude Code plugins, and the recruitment crew (crewAIInc/crewAI-examples, da94a91) for CrewAI. Appendix B says which parts of a composition an Agent Plugin cannot hold and so ride in the `net.commonagent` extension. Two open questions are added: events and dependencies, which Claude Code hooks and plugin dependencies raise, and work order, which CrewAI tasks, processes and flows raise. CrewAI's memory and knowledge are recorded as bound parts and point at the open questions on memory and shared context, which stay open. No rule, part, relationship or member of the format changes, and the schema changes only in its version.

## 0.1.1-draft (2026-12-05)

Corrected the worked example's counts, counted one consistent way across the specification, the home page and the example. Agent Composition 0.1.0-draft gave 10 routes from media-production, seven files read by pr-to-video and 37 links between skills. At commit 86d8f66 of the Design agent, media-production routes to 15 skills, pr-to-video reads twelve files from four other skills, and the skills have 62 links between 34 pairs of skills, counted across every markdown file in the skills. The 16 skills that build on hyperframes were checked by the same method and stand. The example gains the 15 routes and the twelve files. No rule, relationship or member of the format changes.

## 0.1.0-draft (2026-12-05)

The first draft. Agent Composition is a canonical model of what an agent is made of and how its parts relate, so that an agent built in any framework can be taken apart, mapped and managed without losing track of what depends on what. It defines six kinds of part (agent, instructions, skill, file, tool and helper), four kinds of need (model, compute, key and material), nine relationships, six rules, and one JSON file, `composition.json`, with a JSON Schema. It is the inside of an agent and is optional: the Common Agent Specification stays the outside. A composition is carried inside an Agent Plugin, under the `extensions` namespace `net.commonagent`, in a folder named `net.commonagent/`. The worked example is the open-source Design agent of LangChain, at commit 86d8f66, with its composition in `examples/`. An appendix maps the layout of Deep Agents into the model. Three questions are left open: whether memory is a part or a need, where shared context belongs, and whether a skill that names another skill in its text counts as a route.
