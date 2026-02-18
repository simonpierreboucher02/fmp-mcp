import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerIndexTools(server: McpServer): void {
  server.tool("index_list", "Get list of all stock market indexes globally", {}, createToolHandler("index-list"));

  server.tool("index_quote", "Get real-time index quote: price, change, volume", { symbol: z.string().describe("Index symbol (e.g., ^GSPC for S&P 500)") }, createToolHandler("quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("index_quote_short", "Get concise index quote snapshot", { symbol: z.string().describe("Index symbol") }, createToolHandler("quote-short", (a) => ({ symbol: a.symbol as string })));

  server.tool("index_historical_light", "Get historical EOD prices for an index (light)", {
    symbol: z.string().describe("Index symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/light"));

  server.tool("index_historical_full", "Get full historical EOD prices for an index: OHLCV", {
    symbol: z.string().describe("Index symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/full"));

  server.tool("index_intraday_1min", "Get 1-minute intraday data for an index", {
    symbol: z.string().describe("Index symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1min"));

  server.tool("index_intraday_5min", "Get 5-minute intraday data for an index", {
    symbol: z.string().describe("Index symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/5min"));

  server.tool("index_intraday_1hour", "Get 1-hour intraday data for an index", {
    symbol: z.string().describe("Index symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1hour"));

  server.tool("sp500_constituents", "Get S&P 500 index constituents", {}, createToolHandler("sp500-constituent"));

  server.tool("nasdaq_constituents", "Get Nasdaq index constituents", {}, createToolHandler("nasdaq-constituent"));

  server.tool("dowjones_constituents", "Get Dow Jones Industrial Average constituents", {}, createToolHandler("dowjones-constituent"));

  server.tool("historical_sp500", "Get historical S&P 500 additions and removals", {}, createToolHandler("historical-sp500-constituent"));

  server.tool("historical_nasdaq", "Get historical Nasdaq additions and removals", {}, createToolHandler("historical-nasdaq-constituent"));

  server.tool("historical_dowjones", "Get historical Dow Jones additions and removals", {}, createToolHandler("historical-dowjones-constituent"));
}
