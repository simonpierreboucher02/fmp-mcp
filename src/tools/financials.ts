import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerFinancialTools(server: McpServer): void {
  server.tool("income_statement", "Get income statement data: revenue, expenses, net income", {
    symbol: z.string().describe("Stock symbol (e.g., AAPL)"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("income-statement"));

  server.tool("balance_sheet", "Get balance sheet: assets, liabilities, shareholder equity", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("balance-sheet-statement"));

  server.tool("cash_flow_statement", "Get cash flow statement: operations, investments, financing", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("cash-flow-statement"));

  server.tool("latest_financial_statements", "Get most recent financial statements across all companies", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("latest-financial-statements"));

  server.tool("income_statement_ttm", "Get trailing twelve months income statement", { symbol: z.string().describe("Stock symbol") }, createToolHandler("income-statement-ttm", (a) => ({ symbol: a.symbol as string })));

  server.tool("balance_sheet_ttm", "Get trailing twelve months balance sheet", { symbol: z.string().describe("Stock symbol") }, createToolHandler("balance-sheet-statement-ttm", (a) => ({ symbol: a.symbol as string })));

  server.tool("cash_flow_statement_ttm", "Get trailing twelve months cash flow statement", { symbol: z.string().describe("Stock symbol") }, createToolHandler("cash-flow-statement-ttm", (a) => ({ symbol: a.symbol as string })));

  server.tool("key_metrics", "Get financial key metrics: revenue, net income, P/E ratio and more", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("key-metrics"));

  server.tool("financial_ratios", "Get financial ratios: profitability, liquidity, efficiency", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("ratios"));

  server.tool("key_metrics_ttm", "Get TTM key performance metrics: profitability, capital efficiency, liquidity", { symbol: z.string().describe("Stock symbol") }, createToolHandler("key-metrics-ttm", (a) => ({ symbol: a.symbol as string })));

  server.tool("ratios_ttm", "Get TTM financial ratios: profitability, liquidity, efficiency", { symbol: z.string().describe("Stock symbol") }, createToolHandler("ratios-ttm", (a) => ({ symbol: a.symbol as string })));

  server.tool("financial_scores", "Get financial health scores: Altman Z-Score, Piotroski Score", { symbol: z.string().describe("Stock symbol") }, createToolHandler("financial-scores", (a) => ({ symbol: a.symbol as string })));

  server.tool("owner_earnings", "Get owner earnings: cash available to shareholders", { symbol: z.string().describe("Stock symbol") }, createToolHandler("owner-earnings", (a) => ({ symbol: a.symbol as string })));

  server.tool("enterprise_values", "Get enterprise value: market cap plus debt", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("enterprise-values"));

  server.tool("income_statement_growth", "Get income statement growth metrics over time", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("income-statement-growth"));

  server.tool("balance_sheet_growth", "Get balance sheet growth metrics over time", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("balance-sheet-statement-growth"));

  server.tool("cash_flow_growth", "Get cash flow growth metrics over time", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("cash-flow-statement-growth"));

  server.tool("financial_growth", "Get comprehensive financial statement growth metrics", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("financial-growth"));

  server.tool("financial_reports_dates", "Get available financial report dates for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("financial-reports-dates", (a) => ({ symbol: a.symbol as string })));

  server.tool("financial_reports_json", "Get annual 10-K report data in JSON format", {
    symbol: z.string().describe("Stock symbol"),
    year: z.number().describe("Year (e.g., 2024)"),
    period: z.string().describe("Period (e.g., FY, Q1, Q2, Q3, Q4)"),
  }, createToolHandler("financial-reports-json"));

  server.tool("financial_reports_xlsx", "Get 10-K report in XLSX format", {
    symbol: z.string().describe("Stock symbol"),
    year: z.number().describe("Year"),
    period: z.string().describe("Period"),
  }, createToolHandler("financial-reports-xlsx"));

  server.tool("revenue_product_segmentation", "Get revenue breakdown by product line", { symbol: z.string().describe("Stock symbol") }, createToolHandler("revenue-product-segmentation", (a) => ({ symbol: a.symbol as string })));

  server.tool("revenue_geographic_segmentation", "Get revenue breakdown by geographic region", { symbol: z.string().describe("Stock symbol") }, createToolHandler("revenue-geographic-segmentation", (a) => ({ symbol: a.symbol as string })));

  server.tool("income_statement_as_reported", "Get income statement as reported in official filings", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("income-statement-as-reported"));

  server.tool("balance_sheet_as_reported", "Get balance sheet as reported in official filings", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("balance-sheet-statement-as-reported"));

  server.tool("cash_flow_as_reported", "Get cash flow statement as reported in official filings", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("cash-flow-statement-as-reported"));

  server.tool("full_financial_as_reported", "Get complete financial statements as reported", {
    symbol: z.string().describe("Stock symbol"),
    period: z.string().optional().describe("Period: annual or quarter"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("financial-statement-full-as-reported"));
}
