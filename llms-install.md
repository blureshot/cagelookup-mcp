# Installing the CAGELookup MCP server in Cline

CAGELookup is a hosted remote MCP server. Nothing needs to be built or installed locally.

- Endpoint (Streamable HTTP): `https://cagelookup.com/mcp`
- Auth: none for the free tier (100 calls per day per IP, single lookups and short previews). An API key is optional and goes in the `Authorization` header.

## Steps

1. Open the Cline MCP settings file (`cline_mcp_settings.json`): MCP Servers, Installed, Configure MCP Servers.
2. Add this entry to `mcpServers`:

```json
{
  "mcpServers": {
    "cagelookup": {
      "type": "streamableHttp",
      "url": "https://cagelookup.com/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

3. With an API key, add a header to the same entry:

```json
"headers": { "Authorization": "Bearer YOUR_CAGELOOKUP_API_KEY" }
```

4. Save the file. Cline connects and lists the tools.

## Check

Ask Cline: "Look up CAGE code 4M864 and tell me if the registration is active."

If the client has no remote MCP support, use the local stdio bridge from the README: `npx -y github:blureshot/cagelookup-mcp` (Node 18+).
