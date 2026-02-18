import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerCompanyTools(server: McpServer): void {
  server.tool("company_profile", "Get detailed company profile: market cap, stock price, industry, description, and more", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("profile", (a) => ({ symbol: a.symbol as string })));

  server.tool("company_profile_by_cik", "Get company profile by CIK number", { cik: z.string().describe("CIK number") }, createToolHandler("profile-cik", (a) => ({ cik: a.cik as string })));

  server.tool("company_notes", "Get company-issued notes: CIK, symbol, title, and exchange", { symbol: z.string().describe("Stock symbol") }, createToolHandler("company-notes", (a) => ({ symbol: a.symbol as string })));

  server.tool("stock_peers", "Find companies in the same sector and market cap range", { symbol: z.string().describe("Stock symbol") }, createToolHandler("stock-peers", (a) => ({ symbol: a.symbol as string })));

  server.tool("delisted_companies", "List companies delisted from US exchanges", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("delisted-companies"));

  server.tool("employee_count", "Get workforce information for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("employee-count", (a) => ({ symbol: a.symbol as string })));

  server.tool("historical_employee_count", "Get historical employee count data over time", { symbol: z.string().describe("Stock symbol") }, createToolHandler("historical-employee-count", (a) => ({ symbol: a.symbol as string })));

  server.tool("market_capitalization", "Get current market capitalization for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("market-capitalization", (a) => ({ symbol: a.symbol as string })));

  server.tool("batch_market_capitalization", "Get market cap for multiple companies at once", { symbols: z.string().describe("Comma-separated symbols (e.g., AAPL,MSFT,GOOG)") }, createToolHandler("market-capitalization-batch", (a) => ({ symbols: a.symbols as string })));

  server.tool("historical_market_cap", "Get historical market capitalization data", { symbol: z.string().describe("Stock symbol") }, createToolHandler("historical-market-capitalization", (a) => ({ symbol: a.symbol as string })));

  server.tool("shares_float", "Get share float and liquidity data for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("shares-float", (a) => ({ symbol: a.symbol as string })));

  server.tool("all_shares_float", "Get shares float data for all companies", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("shares-float-all"));

  server.tool("mergers_acquisitions_latest", "Get latest mergers and acquisitions data", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("mergers-acquisitions-latest"));

  server.tool("mergers_acquisitions_search", "Search mergers and acquisitions by company name", { name: z.string().describe("Company name to search") }, createToolHandler("mergers-acquisitions-search", (a) => ({ name: a.name as string })));

  server.tool("key_executives", "Get company executives: name, title, compensation, demographics", { symbol: z.string().describe("Stock symbol") }, createToolHandler("key-executives", (a) => ({ symbol: a.symbol as string })));

  server.tool("executive_compensation", "Get detailed executive compensation: salary, stock awards, total compensation", { symbol: z.string().describe("Stock symbol") }, createToolHandler("governance-executive-compensation", (a) => ({ symbol: a.symbol as string })));

  server.tool("compensation_benchmark", "Get average executive compensation by industry", {}, createToolHandler("executive-compensation-benchmark"));
}
