import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerEtfFundsTools(server: McpServer): void {
  server.tool("etf_holdings", "Get detailed breakdown of assets held in an ETF or mutual fund", { symbol: z.string().describe("ETF symbol (e.g., SPY)") }, createToolHandler("etf/holdings", (a) => ({ symbol: a.symbol as string })));

  server.tool("etf_info", "Get ETF/mutual fund information: expense ratio, AUM, and more", { symbol: z.string().describe("ETF symbol") }, createToolHandler("etf/info", (a) => ({ symbol: a.symbol as string })));

  server.tool("etf_country_allocation", "Get ETF asset allocation by country", { symbol: z.string().describe("ETF symbol") }, createToolHandler("etf/country-weightings", (a) => ({ symbol: a.symbol as string })));

  server.tool("etf_asset_exposure", "Find which ETFs hold a specific stock", { symbol: z.string().describe("Stock symbol") }, createToolHandler("etf/asset-exposure", (a) => ({ symbol: a.symbol as string })));

  server.tool("etf_sector_weighting", "Get ETF sector allocation breakdown", { symbol: z.string().describe("ETF symbol") }, createToolHandler("etf/sector-weightings", (a) => ({ symbol: a.symbol as string })));

  server.tool("fund_disclosure_latest", "Get latest mutual fund/ETF disclosure filings", { symbol: z.string().describe("Fund symbol") }, createToolHandler("funds/disclosure-holders-latest", (a) => ({ symbol: a.symbol as string })));

  server.tool("fund_disclosure", "Get mutual fund disclosure for a specific quarter", {
    symbol: z.string().describe("Fund symbol"),
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("funds/disclosure"));

  server.tool("fund_disclosure_search", "Search mutual fund/ETF disclosures by name", { name: z.string().describe("Fund name to search") }, createToolHandler("funds/disclosure-holders-search", (a) => ({ name: a.name as string })));

  server.tool("fund_disclosure_dates", "Get available disclosure dates for a fund", { symbol: z.string().describe("Fund symbol") }, createToolHandler("funds/disclosure-dates", (a) => ({ symbol: a.symbol as string })));
}
