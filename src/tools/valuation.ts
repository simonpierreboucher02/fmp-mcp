import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerValuationTools(server: McpServer): void {
  server.tool("dcf", "Get Discounted Cash Flow (DCF) valuation for a company", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("discounted-cash-flow", (a) => ({ symbol: a.symbol as string })));

  server.tool("levered_dcf", "Get Levered DCF valuation incorporating debt impact", { symbol: z.string().describe("Stock symbol") }, createToolHandler("levered-discounted-cash-flow", (a) => ({ symbol: a.symbol as string })));

  server.tool("custom_dcf", "Run custom DCF analysis with tailored assumptions", { symbol: z.string().describe("Stock symbol") }, createToolHandler("custom-discounted-cash-flow", (a) => ({ symbol: a.symbol as string })));

  server.tool("custom_levered_dcf", "Run custom levered DCF analysis with tailored assumptions", { symbol: z.string().describe("Stock symbol") }, createToolHandler("custom-levered-discounted-cash-flow", (a) => ({ symbol: a.symbol as string })));
}
