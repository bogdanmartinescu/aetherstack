# @aetherstack/mcp-server

> Aether UI MCP server — exposes the component registry to LLM agents via the Model Context Protocol.

Part of the [Aetherstack](https://aether-ui.dev) design system monorepo.

## What this is

`@aetherstack/mcp-server` is a [Model Context Protocol](https://modelcontextprotocol.io) server that gives AI coding assistants (Cursor, Claude Desktop, and compatible tools) direct access to the Aether UI registry. Agents can search by multiple words, inspect metadata and request installation commands. The server never executes the commands or writes project files.

## MCP tools exposed

| Tool                | Description                                                     |
| ------------------- | --------------------------------------------------------------- |
| `list_components`   | List all available registry items with descriptions             |
| `get_component`     | Get AI metadata and dependency guidance for a component         |
| `install_component` | Return a scoped CLI command for the requested items             |
| `compose_block`     | Compose a block from multiple components based on a description |

## Setup — Cursor

Add to `.cursor/mcp.json` in your project:

```json
{
  "mcpServers": {
    "aether-ui": {
      "command": "npx",
      "args": ["-y", "@aetherstack/mcp-server"]
    }
  }
}
```

## Setup — Claude Desktop

Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "aether-ui": {
      "command": "npx",
      "args": ["-y", "@aetherstack/mcp-server"]
    }
  }
}
```

## Registry resolution

Custom registries must provide unique item names beginning with a letter or digit and containing only letters, digits, hyphens or underscores. Rename incompatible items before upgrading. An empty install request or a composition with no matches now returns a tool error. Install requests with any unknown names now fail as a whole. Check the names with search and retry with the corrected list. Exact item names take precedence over shorter words in the same name. An incomplete recipe omits starter code.

The first configured source wins.

1. `AETHER_REGISTRY_URL` — remote JSON manifest
2. `AETHER_REGISTRY_FILE` — local JSON path
3. Bundled `dist/registry.json` — copied from `registry/public/registry.json` at build time

The build fails if the canonical registry is missing or empty. Server handshake `version` matches `package.json`.

## Documentation

- [AI & MCP guide](https://aether-ui.dev/llms) — MCP setup, tool reference, AI metadata, prompt recipes
- [Component reference](https://aether-ui.dev/components) — components the MCP server exposes
- [CLI reference](https://aether-ui.dev/cli) — `aether-ui generate` powered by the same registry

## License

MIT — see [LICENSE](../../LICENSE)
