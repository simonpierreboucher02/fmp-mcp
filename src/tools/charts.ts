import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerChartTools(server: McpServer): void {
  server.tool("chart_light", "Get basic stock chart data: date, price, volume", {
    symbol: z.string().describe("Stock symbol (e.g., AAPL)"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/light"));

  server.tool("chart_full", "Get full stock price data: OHLC, volume, change, VWAP", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/full"));

  server.tool("chart_unadjusted", "Get stock price data without split adjustments", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/non-split-adjusted"));

  server.tool("chart_dividend_adjusted", "Get dividend-adjusted stock price data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-price-eod/dividend-adjusted"));

  server.tool("chart_intraday_1min", "Get 1-minute interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1min"));

  server.tool("chart_intraday_5min", "Get 5-minute interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/5min"));

  server.tool("chart_intraday_15min", "Get 15-minute interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/15min"));

  server.tool("chart_intraday_30min", "Get 30-minute interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/30min"));

  server.tool("chart_intraday_1hour", "Get 1-hour interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/1hour"));

  server.tool("chart_intraday_4hour", "Get 4-hour interval intraday stock data", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("historical-chart/4hour"));
}
