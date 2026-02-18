import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerEconomicsTools(server: McpServer): void {
  server.tool("treasury_rates", "Get real-time and historical Treasury rates for all maturities", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("treasury-rates"));

  server.tool("economic_indicators", "Get economic data: GDP, unemployment, inflation and more", {
    name: z.string().describe("Indicator name (e.g., GDP, CPI, unemployment)"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("economic-indicators"));

  server.tool("economic_calendar", "Get upcoming economic data releases calendar", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("economic-calendar"));

  server.tool("market_risk_premium", "Get market risk premium data", {}, createToolHandler("market-risk-premium"));
}
