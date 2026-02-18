import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerCrowdfundingTools(server: McpServer): void {
  server.tool("crowdfunding_latest", "Get latest crowdfunding campaigns", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("crowdfunding-offerings-latest"));

  server.tool("crowdfunding_search", "Search crowdfunding campaigns by company name or platform", { name: z.string().describe("Search query") }, createToolHandler("crowdfunding-offerings-search", (a) => ({ name: a.name as string })));

  server.tool("crowdfunding_by_cik", "Get crowdfunding campaigns for a specific company", { cik: z.string().describe("CIK number") }, createToolHandler("crowdfunding-offerings", (a) => ({ cik: a.cik as string })));

  server.tool("equity_offerings_latest", "Get latest equity offerings and exempt offerings", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("fundraising-latest"));

  server.tool("equity_offerings_search", "Search equity offerings by company name or symbol", { name: z.string().describe("Company name or symbol") }, createToolHandler("fundraising-search", (a) => ({ name: a.name as string })));

  server.tool("equity_offerings_by_cik", "Get equity offerings for a specific company", { cik: z.string().describe("CIK number") }, createToolHandler("fundraising", (a) => ({ cik: a.cik as string })));
}
