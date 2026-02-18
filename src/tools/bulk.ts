import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerBulkTools(server: McpServer): void {
  server.tool("bulk_profiles", "Get bulk company profile data for all companies", {
    part: z.number().optional().describe("Part number for pagination"),
  }, createToolHandler("profile-bulk"));

  server.tool("bulk_ratings", "Get bulk financial ratings for all stocks", {}, createToolHandler("rating-bulk"));

  server.tool("bulk_dcf", "Get bulk DCF valuations for all listed companies", {}, createToolHandler("dcf-bulk"));

  server.tool("bulk_scores", "Get bulk financial scores and metrics for all symbols", {}, createToolHandler("scores-bulk"));

  server.tool("bulk_price_target_summary", "Get bulk price target summaries for all symbols", {}, createToolHandler("price-target-summary-bulk"));

  server.tool("bulk_etf_holders", "Get bulk ETF holder data", {
    part: z.number().optional().describe("Part number for pagination"),
  }, createToolHandler("etf-holder-bulk"));

  server.tool("bulk_upgrades_downgrades", "Get bulk analyst upgrades/downgrades consensus", {}, createToolHandler("upgrades-downgrades-consensus-bulk"));

  server.tool("bulk_key_metrics_ttm", "Get bulk TTM key metrics for all companies", {}, createToolHandler("key-metrics-ttm-bulk"));

  server.tool("bulk_ratios_ttm", "Get bulk TTM financial ratios for all stocks", {}, createToolHandler("ratios-ttm-bulk"));

  server.tool("bulk_stock_peers", "Get bulk stock peer companies for all stocks", {}, createToolHandler("peers-bulk"));

  server.tool("bulk_earnings_surprises", "Get bulk annual earnings surprises data", {
    year: z.number().optional().describe("Year"),
  }, createToolHandler("earnings-surprises-bulk"));

  server.tool("bulk_income_statement", "Get bulk income statement data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period: annual or quarter (e.g., Q1)"),
  }, createToolHandler("income-statement-bulk"));

  server.tool("bulk_income_statement_growth", "Get bulk income statement growth data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period"),
  }, createToolHandler("income-statement-growth-bulk"));

  server.tool("bulk_balance_sheet", "Get bulk balance sheet data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period"),
  }, createToolHandler("balance-sheet-statement-bulk"));

  server.tool("bulk_balance_sheet_growth", "Get bulk balance sheet growth data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period"),
  }, createToolHandler("balance-sheet-statement-growth-bulk"));

  server.tool("bulk_cash_flow", "Get bulk cash flow statement data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period"),
  }, createToolHandler("cash-flow-statement-bulk"));

  server.tool("bulk_cash_flow_growth", "Get bulk cash flow growth data", {
    year: z.number().optional().describe("Year"),
    period: z.string().optional().describe("Period"),
  }, createToolHandler("cash-flow-statement-growth-bulk"));

  server.tool("bulk_eod", "Get bulk end-of-day stock price data", {
    date: z.string().optional().describe("Date (YYYY-MM-DD)"),
  }, createToolHandler("eod-bulk"));
}
