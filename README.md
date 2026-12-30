# UK Postcode & 2026 Stamp Duty Calculator (Library + MCP Server)

Zero-dependency UK postcode area decoder (all 124 areas) and 2026 England/NI SDLT, Scotland LBTT, and Wales LTT calculator with stdio MCP server.

- Full interactive guide & reference: https://askpostcode.co.uk/postcode-districts
- License: MIT
- Zero runtime dependencies (Node.js 18+ ESM + stdio Model Context Protocol server)

## Quick Start

```js
import * as tool from '@ripleysnest/uk-postcode-sdlt';
```

## MCP Server (`stdio`)

Add to any MCP client (`Claude Desktop`, `Cursor`, `VS Code`, `Codex`):

```json
{
  "mcpServers": {
    "uk-postcode-sdlt-mcp": {
      "command": "npx",
      "args": ["-y", "@ripleysnest/uk-postcode-sdlt"]
    }
  }
}
```
