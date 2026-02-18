import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerForexTools(server: McpServer): void {
  server.tool("forex_list", "Get list of all forex currency pairs", {}, createToolHandler("forex-list"));

  server.tool("forex_quote", "Get real-time forex quote for a currency pair", { symbol: z.string().describe("Forex pair (e.g., EURUSD)") }, createToolHandler("quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("forex_quote_short", "Get quick forex pair quote snapshot", { symbol: z.string().describe("Forex pair") }, createToolHandler("quote-short", (a) => ({ symbol: a.symbol as string })));

  server.tool("forex_historical_light", "Get historical EOD forex prices (light)", {
    symbol: z.string().describe("Forex pair"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/light"));

  server.tool("forex_historical_full", "Get full historical EOD forex prices: OHLCV", {
    symbol: z.string().describe("Forex pair"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/full"));

  server.tool("forex_intraday_1min", "Get 1-minute intraday forex data", {
    symbol: z.string().describe("Forex pair"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1min"));

  server.tool("forex_intraday_5min", "Get 5-minute intraday forex data", {
    symbol: z.string().describe("Forex pair"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/5min"));

  server.tool("forex_intraday_1hour", "Get 1-hour intraday forex data", {
    symbol: z.string().describe("Forex pair"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1hour"));
}
