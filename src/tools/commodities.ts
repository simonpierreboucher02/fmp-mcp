import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerCommoditiesTools(server: McpServer): void {
  server.tool("commodities_list", "Get list of all tracked commodities: energy, metals, agriculture", {}, createToolHandler("commodities-list"));

  server.tool("commodity_quote", "Get real-time commodity quote: price, change, volume", { symbol: z.string().describe("Commodity symbol (e.g., GCUSD for gold)") }, createToolHandler("quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("commodity_quote_short", "Get quick commodity quote snapshot", { symbol: z.string().describe("Commodity symbol") }, createToolHandler("quote-short", (a) => ({ symbol: a.symbol as string })));

  server.tool("commodity_historical_light", "Get historical EOD commodity prices (light)", {
    symbol: z.string().describe("Commodity symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/light"));

  server.tool("commodity_historical_full", "Get full historical EOD commodity prices: OHLCV", {
    symbol: z.string().describe("Commodity symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/full"));

  server.tool("commodity_intraday_1min", "Get 1-minute intraday commodity data", {
    symbol: z.string().describe("Commodity symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1min"));

  server.tool("commodity_intraday_5min", "Get 5-minute intraday commodity data", {
    symbol: z.string().describe("Commodity symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/5min"));

  server.tool("commodity_intraday_1hour", "Get 1-hour intraday commodity data", {
    symbol: z.string().describe("Commodity symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1hour"));
}
