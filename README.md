# Harness Protocol

An open specification for one file, `harness.yaml`, that describes an AI coding agent's setup: plugins, skills, MCP servers, environment variables, instructions, permissions and policy.

Claude Code, Cursor, GitHub Copilot and other tools each keep this setup in their own files. A `harness.yaml` holds it once, and a tool that implements the spec writes it out in each agent's format.

**Status:** spec v1.1.0. Schema is stable, Exchange is accepted, Registry is in review.

[Quickstart](https://harnessprotocol.io/docs/getting-started/quickstart) · [Specification](https://harnessprotocol.io/docs/specification) · [Examples](examples/) · [harness-kit](https://github.com/harnessprotocol/harness-kit) · [Changelog](CHANGELOG.md)

## Try it

Save this as `harness.yaml`:

```yaml
$schema: https://harnessprotocol.io/schema/v1/harness.schema.json
version: "1"

metadata:
  name: my-project
  description: Shared agent setup for this repository.

instructions:
  operational: Run the project tests before proposing changes.

mcp-servers:
  filesystem:
    transport: stdio
    command: npx
    args: ["-y", "@modelcontextprotocol/server-filesystem", "."]

permissions:
  tools:
    deny: ["mcp__*__delete_*"]
```

Validate it, using the reference implementation (Node.js 24 or later):

```bash
npx @harnessprotocol/cli validate harness.yaml
```

Preview the Claude Code files. Substitute your tool in the command if needed. Nothing changes on disk:

```bash
npx @harnessprotocol/cli apply harness.yaml --target claude-code
```

Add `--yes` to write them. The preview warns when a tool cannot enforce a permission.

You do not need harness-kit to check a file. Any JSON Schema 2020-12 validator works:

```bash
pip install check-jsonschema
```

```bash
check-jsonschema --schemafile https://harnessprotocol.io/schema/v1/harness.schema.json harness.yaml
```

Write `version: "1"` for portable Protocol documents. Harness Kit also reads an extended Kit format with scope and vendor fields. Spec releases (v1.1.0) and layer milestones (v2) do not change it.

## Layers

A tool can implement Schema and nothing else.

| Layer | What it does | Status |
|-------|--------------|--------|
| **Schema** | The `harness.yaml` format, its validation and security rules, and the plugin manifest | Stable (v1) |
| **Exchange** | Sends a fragment from one person to another as a signed offer, previewed before it is applied | Accepted (v2, [HEP-7](heps/hep-0007-exchange-layer.md)) |
| **Registry** | Hosted search, integrity hashes and a transparency log | In review (v2, [HEP-8](heps/hep-0008-registry-layer.md)) |

## Read the spec

**Writing a `harness.yaml`**

1. [Field reference](protocol/profile-schema.md)
2. [Example profiles](examples/)
3. [JSON Schema](schema/draft/harness.schema.json)

**Building an implementation**

1. [Overview](protocol/overview.md): the layers and what conformance requires
2. [Application pipeline](protocol/application.md): how a file becomes effective configuration
3. [Source resolution](protocol/source-resolution.md): how `owner/repo` references resolve
4. [Security model](security/): threats, secrets, permissions and integrity

Every document is in [`protocol/`](protocol/) and [`security/`](security/), and rendered at [harnessprotocol.io/docs](https://harnessprotocol.io/docs/).

## Conformance

harness-kit is the reference implementation. You do not need it to conform: any tool that validates and applies `harness.yaml` as the specification describes is conformant. The [v1 validation fixtures](https://github.com/harnessprotocol/harness-protocol/tree/main/conformance/v1) cover schema and cross-field checks. Application and exchange behavior require separate testing.

## Contributing

Changes to behavior go through a HEP (Harness Enhancement Proposal). Typos and unclear wording can go straight to a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) and [GOVERNANCE.md](GOVERNANCE.md).

## Security and contact

Report vulnerabilities as described in [SECURITY.md](SECURITY.md), not in a public issue. For anything else, write to [contact@harnessprotocol.io](mailto:contact@harnessprotocol.io).

## License

[Apache 2.0](LICENSE)
