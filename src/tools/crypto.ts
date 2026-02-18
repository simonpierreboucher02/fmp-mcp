import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerCryptoTools(server: McpServer): void {
  server.tool("crypto_list", "Get list of all cryptocurrencies traded on exchanges", {}, createToolHandler("cryptocurrency-list"));

  server.tool("crypto_quote", "Get real-time cryptocurrency quote: price, volume, change", { symbol: z.string().describe("Crypto symbol (e.g., BTCUSD)") }, createToolHandler("quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("crypto_quote_short", "Get quick cryptocurrency quote snapshot", { symbol: z.string().describe("Crypto symbol") }, createToolHandler("quote-short", (a) => ({ symbol: a.symbol as string })));

  server.tool("crypto_historical_light", "Get historical EOD crypto prices (light)", {
    symbol: z.string().describe("Crypto symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/light"));

  server.tool("crypto_historical_full", "Get full historical EOD crypto prices: OHLCV", {
    symbol: z.string().describe("Crypto symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/full"));

  server.tool("crypto_intraday_1min", "Get 1-minute intraday cryptocurrency data", {
    symbol: z.string().describe("Crypto symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1min"));

  server.tool("crypto_intraday_5min", "Get 5-minute intraday cryptocurrency data", {
    symbol: z.string().describe("Crypto symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/5min"));

  server.tool("crypto_intraday_1hour", "Get 1-hour intraday cryptocurrency data", {
    symbol: z.string().describe("Crypto symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1hour"));
}
