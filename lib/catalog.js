export const BRIDGE_TOOLS = [
  {
    name: "scrape_mercadolibre_listings",
    actorSlug: "jvon~mercadolibre-scraper",
    standbyToolName: "search_mercadolibre_listings",
    profile: "latam",
    description: "Extract MercadoLibre product listings, discounts, shipping flags, and seller metadata across MX, BR, AR, CO, CL, PE, and UY.",
    inputSchema: {
      "type": "object",
      "properties": {
        "searchUrlOrKeyword": {
          "type": "string",
          "description": "Search keyword or MercadoLibre URL"
        },
        "country": {
          "type": "string",
          "default": "MX",
          "description": "LATAM market code (MX, BR, AR, CO, CL, PE, UY)"
        },
        "maxProducts": {
          "type": "integer",
          "default": 25,
          "description": "Maximum listings to return"
        }
      },
      "required": [
        "searchUrlOrKeyword"
      ]
    },
    mapArguments: (args) => ({
            searchUrlOrKeyword: String(args.searchUrlOrKeyword),
            country: String(args.country || "MX"),
            maxProducts: Number(args.maxProducts || 25),
        }),
    canUseStandby: (args) => Number(args.maxProducts || 25) <= 50
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}
