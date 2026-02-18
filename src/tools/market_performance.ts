import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerMarketPerformanceTools(server: McpServer): void {
  server.tool("sector_performance_snapshot", "Get sector performance snapshot: average changes by sector", {
    date: z.string().optional().describe("Date (YYYY-MM-DD)"),
  }, createToolHandler("sector-performance-snapshot"));

  server.tool("industry_performance_snapshot", "Get industry performance snapshot: trends, daily metrics", {
    date: z.string().optional().describe("Date (YYYY-MM-DD)"),
  }, createToolHandler("industry-performance-snapshot"));

  server.tool("historical_sector_performance", "Get historical sector performance data", { sector: z.string().describe("Sector name (e.g., Energy, Technology)") }, createToolHandler("historical-sector-performance", (a) => ({ sector: a.sector as string })));

  server.tool("historical_industry_performance", "Get historical industry performance data", { industry: z.string().describe("Industry name (e.g., Biotechnology)") }, createToolHandler("historical-industry-performance", (a) => ({ industry: a.industry as string })));

  server.tool("sector_pe_snapshot", "Get P/E ratios by sector", {
    date: z.string().optional().describe("Date (YYYY-MM-DD)"),
  }, createToolHandler("sector-pe-snapshot"));

  server.tool("industry_pe_snapshot", "Get P/E ratios by industry", {
    date: z.string().optional().describe("Date (YYYY-MM-DD)"),
  }, createToolHandler("industry-pe-snapshot"));

  server.tool("historical_sector_pe", "Get historical P/E ratios for a sector", { sector: z.string().describe("Sector name") }, createToolHandler("historical-sector-pe", (a) => ({ sector: a.sector as string })));

  server.tool("historical_industry_pe", "Get historical P/E ratios for an industry", { industry: z.string().describe("Industry name") }, createToolHandler("historical-industry-pe", (a) => ({ industry: a.industry as string })));

  server.tool("top_gainers", "Get stocks with the largest price increases today", {}, createToolHandler("biggest-gainers"));

  server.tool("top_losers", "Get stocks with the largest price drops today", {}, createToolHandler("biggest-losers"));

  server.tool("most_active", "Get most actively traded stocks by volume today", {}, createToolHandler("most-actives"));
}
