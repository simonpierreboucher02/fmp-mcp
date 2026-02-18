import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerAnalystTools(server: McpServer): void {
  server.tool("analyst_estimates", "Get analyst financial estimates: revenue, EPS forecasts", {
    symbol: z.string().describe("Stock symbol (e.g., AAPL)"),
    period: z.string().optional().describe("Period: annual or quarter"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("analyst-estimates"));

  server.tool("ratings_snapshot", "Get financial ratings snapshot based on key ratios", { symbol: z.string().describe("Stock symbol") }, createToolHandler("ratings-snapshot", (a) => ({ symbol: a.symbol as string })));

  server.tool("historical_ratings", "Get historical financial ratings over time", {
    symbol: z.string().describe("Stock symbol"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("ratings-historical"));

  server.tool("price_target_summary", "Get analyst average price targets across timeframes", { symbol: z.string().describe("Stock symbol") }, createToolHandler("price-target-summary", (a) => ({ symbol: a.symbol as string })));

  server.tool("price_target_consensus", "Get analyst consensus price targets: high, low, median", { symbol: z.string().describe("Stock symbol") }, createToolHandler("price-target-consensus", (a) => ({ symbol: a.symbol as string })));

  server.tool("grades", "Get latest analyst stock grades: upgrades, downgrades, maintained", {
    symbol: z.string().describe("Stock symbol"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("grades"));

  server.tool("grades_historical", "Get historical analyst grades for a stock", {
    symbol: z.string().describe("Stock symbol"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("grades-historical"));

  server.tool("grades_consensus", "Get overall analyst rating summary: strong buy/buy/hold/sell counts", { symbol: z.string().describe("Stock symbol") }, createToolHandler("grades-consensus", (a) => ({ symbol: a.symbol as string })));
}
