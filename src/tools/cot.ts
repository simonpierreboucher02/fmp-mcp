import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerCotTools(server: McpServer): void {
  server.tool("cot_report", "Get Commitment of Traders (COT) report: long/short positions by sector", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("commitment-of-traders-report"));

  server.tool("cot_analysis", "Get COT report analysis: market sentiment and dynamics", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
  }, createToolHandler("commitment-of-traders-analysis"));

  server.tool("cot_list", "Get list of available COT reports by commodity/futures contract", {}, createToolHandler("commitment-of-traders-list"));
}
