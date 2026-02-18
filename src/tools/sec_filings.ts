import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerSecFilingsTools(server: McpServer): void {
  server.tool("sec_filings_8k", "Get latest 8-K SEC filings: material events, mergers, leadership changes", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("sec-filings-8k"));

  server.tool("sec_filings_latest", "Get most recent SEC filings: 10-K, 10-Q, 8-K and more", {
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("sec-filings-financials"));

  server.tool("sec_filings_by_form_type", "Search SEC filings by form type (10-K, 10-Q, 8-K, etc.)", {
    formType: z.string().describe("Form type (e.g., 10-K, 10-Q, 8-K)"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("sec-filings-search/form-type"));

  server.tool("sec_filings_by_symbol", "Search SEC filings by stock symbol", {
    symbol: z.string().describe("Stock symbol"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("sec-filings-search/symbol"));

  server.tool("sec_filings_by_cik", "Search SEC filings by CIK number", {
    cik: z.string().describe("CIK number"),
    from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
    to: z.string().optional().describe("End date (YYYY-MM-DD)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("sec-filings-search/cik"));

  server.tool("sec_filings_by_name", "Search SEC filings by company name", { company: z.string().describe("Company name") }, createToolHandler("sec-filings-company-search/name", (a) => ({ company: a.company as string })));

  server.tool("sec_company_search_symbol", "Find SEC company info by stock symbol", { symbol: z.string().describe("Stock symbol") }, createToolHandler("sec-filings-company-search/symbol", (a) => ({ symbol: a.symbol as string })));

  server.tool("sec_company_search_cik", "Find SEC company info by CIK number", { cik: z.string().describe("CIK number") }, createToolHandler("sec-filings-company-search/cik", (a) => ({ cik: a.cik as string })));

  server.tool("sec_company_profile", "Get full SEC company profile: business description, executives, contact info", { symbol: z.string().describe("Stock symbol") }, createToolHandler("sec-profile", (a) => ({ symbol: a.symbol as string })));

  server.tool("industry_classification_list", "Get list of SIC codes and industry classifications", {}, createToolHandler("standard-industrial-classification-list"));

  server.tool("industry_classification_search", "Search industry classifications by symbol, CIK, or SIC code", {
    symbol: z.string().optional().describe("Stock symbol"),
    cik: z.string().optional().describe("CIK number"),
    sic: z.string().optional().describe("SIC code"),
  }, createToolHandler("industry-classification-search"));

  server.tool("all_industry_classification", "Get all industry classification data for all companies", {}, createToolHandler("all-industry-classification"));
}
