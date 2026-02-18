import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerInstitutionalTools(server: McpServer): void {
  server.tool("institutional_ownership_latest", "Get latest SEC institutional ownership filings", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("institutional-ownership/latest"));

  server.tool("sec_filings_extract", "Extract detailed data from SEC institutional filings", {
    cik: z.string().describe("CIK number"),
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("institutional-ownership/extract"));

  server.tool("form_13f_dates", "Get Form 13F filing dates for an institutional investor", { cik: z.string().describe("CIK number") }, createToolHandler("institutional-ownership/dates", (a) => ({ cik: a.cik as string })));

  server.tool("filings_analytics_by_holder", "Get analytical breakdown of institutional filings for a stock", {
    symbol: z.string().describe("Stock symbol"),
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("institutional-ownership/extract-analytics/holder"));

  server.tool("holder_performance_summary", "Get institutional investor performance summary", {
    cik: z.string().describe("CIK number"),
    page: z.number().optional().describe("Page number"),
  }, createToolHandler("institutional-ownership/holder-performance-summary"));

  server.tool("holder_industry_breakdown", "Get industry breakdown for an institutional holder", {
    cik: z.string().describe("CIK number"),
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("institutional-ownership/holder-industry-breakdown"));

  server.tool("positions_summary", "Get institutional holdings summary for a stock", {
    symbol: z.string().describe("Stock symbol"),
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("institutional-ownership/symbol-positions-summary"));

  server.tool("industry_ownership_summary", "Get industry performance summary from institutional holdings", {
    year: z.number().describe("Year"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("institutional-ownership/industry-summary"));
}
