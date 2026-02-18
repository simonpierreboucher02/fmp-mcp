import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerMarketHoursTools(server: McpServer): void {
  server.tool("exchange_market_hours", "Get trading hours for a specific exchange", { exchange: z.string().describe("Exchange name (e.g., NASDAQ, NYSE)") }, createToolHandler("exchange-market-hours", (a) => ({ exchange: a.exchange as string })));

  server.tool("holidays_by_exchange", "Get holiday schedule for a specific exchange", { exchange: z.string().describe("Exchange name") }, createToolHandler("holidays-by-exchange", (a) => ({ exchange: a.exchange as string })));

  server.tool("all_exchange_market_hours", "Get trading hours for all exchanges", {}, createToolHandler("all-exchange-market-hours"));
}
