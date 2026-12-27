# CAGELookup MCP server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-blureshot-cagelookup-mcp-cad84d38/badge.svg)](https://www.tensorblock.co/mcp/servers/github-blureshot-cagelookup-mcp-cad84d38)

[CAGELookup](https://cagelookup.com/?utm_source=github&utm_medium=readme&utm_campaign=cagelookup-mcp) returns the public SAM.gov registration of a federal contractor by CAGE code or UEI (legal name, status, expiration, NAICS, SBA certifications) and checks the party against the active SAM.gov exclusions list. It also lists newly registered entities.

- **Remote endpoint (Streamable HTTP):** `https://cagelookup.com/mcp`
- **Official MCP Registry:** `com.cagelookup/sam-cage-lookup`
- **API docs:** https://cagelookup.com/cage-code-api/?utm_source=github&utm_medium=readme&utm_campaign=cagelookup-mcp
- **Pricing:** https://cagelookup.com/pricing/?utm_source=github&utm_medium=readme&utm_campaign=cagelookup-mcp
- **Auth:** optional `Authorization: Bearer <CAGELookup API key>`. Without a key the free tools work with a daily limit.

## Tools

| Tool | What it does | Key needed |
| --- | --- | --- |
| `lookup_entity` | One CAGE code or UEI: registration record and exclusion status | No |
| `check_exclusion` | One party against active SAM.gov exclusions: EXCLUDED, REVIEW or CLEAR | No |
| `search_entities` | Registered entities by legal or DBA name, optional 2-letter state (10 results) | No |
| `new_contractors` | New registrations by state, NAICS or set-aside. Free: 10 row preview of page 1. Pro: 100 rows per page, every page | Preview free |
| `screen_vendors` | Screen a vendor list against registrations and exclusions. Free: 1 vendor per call. Pro: 500 per call | Yes, for more than 1 |

## Free and paid

Without a key the server returns single lookups and short previews, 100 calls per day per IP. Paid products are never returned for free: when a call reaches one, the result includes `paid_options` with the price and the page where a person can buy it.

| Product | Price | What you get |
| --- | --- | --- |
| Verification certificate | $5 one time | Signed PDF of the registration and exclusion check with a public /verify/ link |
| Contractor CSV | $15 one time | New or active contractors by state and NAICS with street address, contact and website |
| Pro | $29 per month | API key with a higher daily limit, bulk screening, every page of new_contractors, CSV exports, certificates |

Buy or manage a plan at https://cagelookup.com/pricing/?utm_source=github&utm_medium=readme&utm_campaign=cagelookup-mcp.

## Connect

### Remote (recommended)

Claude Code:

```bash
claude mcp add --transport http cagelookup https://cagelookup.com/mcp
# with a key:
claude mcp add --transport http cagelookup https://cagelookup.com/mcp --header "Authorization: Bearer $CAGELOOKUP_API_KEY"
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "cagelookup": {
      "url": "https://cagelookup.com/mcp",
      "headers": {
        "Authorization": "Bearer your_pro_key"
      }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "cagelookup": {
      "type": "http",
      "url": "https://cagelookup.com/mcp",
      "headers": {
        "Authorization": "Bearer ${input:cagelookup-key}"
      }
    }
  },
  "inputs": [
    {
      "id": "cagelookup-key",
      "type": "promptString",
      "description": "CAGELookup API key",
      "password": true
    }
  ]
}
```

Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.cagelookup]
url = "https://cagelookup.com/mcp"
bearer_token_env_var = "CAGELOOKUP_API_KEY"
```

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "cagelookup": {
      "type": "remote",
      "url": "https://cagelookup.com/mcp",
      "headers": {
        "Authorization": "Bearer {env:CAGELOOKUP_API_KEY}"
      }
    }
  }
}
```

Claude (claude.ai, Desktop): Settings, Connectors, Add custom connector, URL `https://cagelookup.com/mcp`.

### Local stdio (for clients without remote MCP support)

This repository contains a small stdio bridge to the hosted server, built on [mcp-remote](https://github.com/geelen/mcp-remote):

```json
{
  "mcpServers": {
    "cagelookup": {
      "command": "npx",
      "args": [
        "-y",
        "github:blureshot/cagelookup-mcp"
      ],
      "env": {
        "CAGELOOKUP_API_KEY": "your_pro_key"
      }
    }
  }
}
```

`CAGELOOKUP_API_KEY` is optional. `CAGELOOKUP_MCP_URL` overrides the endpoint.

### Gemini CLI

```bash
gemini extensions install https://github.com/blureshot/cagelookup-mcp
```

The extension manifest `gemini-extension.json` connects Gemini CLI to the remote endpoint.

## Example prompts

- Look up CAGE code 4M864 and tell me if the registration is active.
- Is there a SAM.gov exclusion for a company named Acme Logistics in Virginia?
- Show a preview of new HUBZone contractors in Texas from the last 30 days.

## Quick test

```bash
curl -s -X POST https://cagelookup.com/mcp -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Data and limits

The server is stateless and read only, except the monitor tools of Uppinger. Records come from public US government sources where the product is a federal data lookup, and a match by name is a lead that a person must confirm.

Support: support@cagelookup.com

## License

MIT for the code in this repository. The hosted service has its own terms: https://cagelookup.com/terms/
