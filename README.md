# mercadolibre-scraper-mcp

MCP server for extracting MercadoLibre product listings, discounts, and seller metadata across 7 LATAM markets via Apify.

- Actor page & pricing: [jvon/mercadolibre-scraper](https://apify.com/jvon/mercadolibre-scraper)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "mercadolibre-scraper-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "mercadolibre-scraper-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--mercadolibre-scraper.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `scrape_mercadolibre_listings`

Extract MercadoLibre product listings, discounts, shipping flags, and seller metadata across MX, BR, AR, CO, CL, PE, and UY.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `searchUrlOrKeyword` | `string` | Yes | - | Search keyword or MercadoLibre URL |
| `country` | `string` | No | `"MX"` | LATAM market code (MX, BR, AR, CO, CL, PE, UY) |
| `maxProducts` | `integer` | No | `25` | Maximum listings to return |

## Multi-Platform Storefront Hub

If you need all 9 storefront catalog extractors in a single server, see [`ecom-mcp`](https://www.npmjs.com/package/ecom-mcp).

## License

MIT
