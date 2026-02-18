import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerGovernmentTools(server: McpServer): void {
  server.tool("senate_latest", "Get latest U.S. Senate financial disclosures", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("senate-latest"));

  server.tool("house_latest", "Get latest U.S. House financial disclosures", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("house-latest"));

  server.tool("senate_trades", "Get Senate trading activity for a stock", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("senate-trades", (a) => ({ symbol: a.symbol as string })));

  server.tool("senate_trades_by_name", "Search Senate trades by senator name", { name: z.string().describe("Senator name") }, createToolHandler("senate-trades-by-name", (a) => ({ name: a.name as string })));

  server.tool("house_trades", "Get House member trading activity for a stock", { symbol: z.string().describe("Stock symbol") }, createToolHandler("house-trades", (a) => ({ symbol: a.symbol as string })));

  server.tool("house_trades_by_name", "Search House trades by representative name", { name: z.string().describe("House member name") }, createToolHandler("house-trades-by-name", (a) => ({ name: a.name as string })));
}
