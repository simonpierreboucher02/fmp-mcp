import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerDividendsEarningsTools(server: McpServer): void {
  server.tool("dividends", "Get dividend data for a company: record dates, payment dates, yields", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("dividends", (a) => ({ symbol: a.symbol as string })));

  server.tool("dividends_calendar", "Get dividend events calendar for all stocks", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("dividends-calendar"));

  server.tool("earnings", "Get earnings report data: dates, EPS estimates, revenue projections", { symbol: z.string().describe("Stock symbol") }, createToolHandler("earnings", (a) => ({ symbol: a.symbol as string })));

  server.tool("earnings_calendar", "Get upcoming and past earnings announcements calendar", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("earnings-calendar"));

  server.tool("ipo_calendar", "Get upcoming IPOs: dates, company names, pricing, exchanges", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("ipos-calendar"));

  server.tool("ipo_disclosures", "Get IPO disclosure filings from SEC", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("ipos-disclosure"));

  server.tool("ipo_prospectus", "Get IPO prospectus details: offering prices, discounts, proceeds", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("ipos-prospectus"));

  server.tool("stock_splits", "Get stock split details for a company: dates and ratios", { symbol: z.string().describe("Stock symbol") }, createToolHandler("splits", (a) => ({ symbol: a.symbol as string })));

  server.tool("splits_calendar", "Get upcoming stock splits calendar", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("splits-calendar"));

  server.tool("earning_transcripts_latest", "Get latest earnings call transcripts", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("earning-call-transcript-latest"));

  server.tool("earning_transcript", "Get full earnings call transcript for a specific quarter", {
    symbol: z.string().describe("Stock symbol"),
    year: z.number().describe("Year (e.g., 2024)"),
    quarter: z.number().describe("Quarter (1-4)"),
  }, createToolHandler("earning-call-transcript"));

  server.tool("earning_transcript_dates", "Get earnings call transcript dates for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("earning-call-transcript-dates", (a) => ({ symbol: a.symbol as string })));
}
