import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerInsiderTradingTools(server: McpServer): void {
  server.tool("insider_trading_latest", "Get latest insider trading activity", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("insider-trading/latest"));

  server.tool("insider_trading_search", "Search insider trading by company or symbol", {
    symbol: z.string().optional().describe("Stock symbol"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("insider-trading/search"));

  server.tool("insider_trading_by_name", "Search insider trading by reporting person name", { name: z.string().describe("Person name (e.g., Zuckerberg)") }, createToolHandler("insider-trading/reporting-name", (a) => ({ name: a.name as string })));

  server.tool("insider_transaction_types", "Get list of all insider transaction types", {}, createToolHandler("insider-trading-transaction-type"));

  server.tool("insider_trade_statistics", "Get insider trading statistics for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("insider-trading/statistics", (a) => ({ symbol: a.symbol as string })));

  server.tool("acquisition_ownership", "Track stock ownership changes during acquisitions", { symbol: z.string().describe("Stock symbol") }, createToolHandler("acquisition-of-beneficial-ownership", (a) => ({ symbol: a.symbol as string })));
}
