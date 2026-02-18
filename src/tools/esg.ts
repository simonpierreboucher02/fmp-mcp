import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerEsgTools(server: McpServer): void {
  server.tool("esg_disclosures", "Get ESG disclosures for a company: environmental, social, governance data", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("esg-disclosures", (a) => ({ symbol: a.symbol as string })));

  server.tool("esg_ratings", "Get ESG ratings for a company", { symbol: z.string().describe("Stock symbol") }, createToolHandler("esg-ratings", (a) => ({ symbol: a.symbol as string })));

  server.tool("esg_benchmark", "Compare ESG performance of companies within an industry", {
    year: z.number().optional().describe("Year"),
  }, createToolHandler("esg-benchmark"));
}
