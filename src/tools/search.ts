import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerSearchTools(server: McpServer): void {
  server.tool("search_symbol", "Search for stock ticker symbols across multiple global markets", { query: z.string().describe("Search query (e.g., AAPL)") }, createToolHandler("search-symbol", (a) => ({ query: a.query as string })));

  server.tool("search_name", "Search for ticker symbols and company names for equity securities and ETFs", { query: z.string().describe("Company or asset name to search") }, createToolHandler("search-name", (a) => ({ query: a.query as string })));

  server.tool("search_cik", "Retrieve the Central Index Key (CIK) for publicly traded companies", { cik: z.string().describe("CIK number (e.g., 320193)") }, createToolHandler("search-cik", (a) => ({ cik: a.cik as string })));

  server.tool("search_cusip", "Search financial securities by CUSIP number", { cusip: z.string().describe("CUSIP number (e.g., 037833100)") }, createToolHandler("search-cusip", (a) => ({ cusip: a.cusip as string })));

  server.tool("search_isin", "Search financial securities by ISIN number", { isin: z.string().describe("ISIN number (e.g., US0378331005)") }, createToolHandler("search-isin", (a) => ({ isin: a.isin as string })));

  server.tool("stock_screener", "Filter stocks by market cap, price, volume, beta, sector, country and more", {
    marketCapMoreThan: z.number().optional().describe("Minimum market cap"),
    marketCapLessThan: z.number().optional().describe("Maximum market cap"),
    priceMoreThan: z.number().optional().describe("Minimum price"),
    priceLessThan: z.number().optional().describe("Maximum price"),
    volumeMoreThan: z.number().optional().describe("Minimum volume"),
    volumeLessThan: z.number().optional().describe("Maximum volume"),
    betaMoreThan: z.number().optional().describe("Minimum beta"),
    betaLessThan: z.number().optional().describe("Maximum beta"),
    dividendMoreThan: z.number().optional().describe("Minimum dividend"),
    dividendLessThan: z.number().optional().describe("Maximum dividend"),
    sector: z.string().optional().describe("Sector filter"),
    industry: z.string().optional().describe("Industry filter"),
    country: z.string().optional().describe("Country filter (e.g., US)"),
    exchange: z.string().optional().describe("Exchange filter (e.g., NASDAQ)"),
    limit: z.number().optional().describe("Number of results"),
  }, createToolHandler("company-screener"));

  server.tool("search_exchange_variants", "Find all exchanges where a stock symbol is listed", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("search-exchange-variants", (a) => ({ symbol: a.symbol as string })));

  server.tool("stock_list", "Get comprehensive list of all stock symbols from global exchanges", {}, createToolHandler("stock-list"));

  server.tool("financial_statement_list", "List companies with available financial statements", {}, createToolHandler("financial-statement-symbol-list"));

  server.tool("cik_list", "Get database of CIK numbers for SEC-registered entities", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("cik-list"));

  server.tool("symbol_changes", "Track stock symbol changes from mergers, acquisitions, splits, and name changes", {}, createToolHandler("symbol-change"));

  server.tool("etf_list", "List all Exchange Traded Funds (ETFs)", {}, createToolHandler("etf-list"));

  server.tool("actively_trading_list", "List all actively trading companies and financial instruments", {}, createToolHandler("actively-trading-list"));

  server.tool("earnings_transcript_list", "List companies with available earnings transcripts", {}, createToolHandler("earnings-transcript-list"));

  server.tool("available_exchanges", "List all supported stock exchanges", {}, createToolHandler("available-exchanges"));

  server.tool("available_sectors", "List all industry sectors", {}, createToolHandler("available-sectors"));

  server.tool("available_industries", "List all industries where stock symbols are available", {}, createToolHandler("available-industries"));

  server.tool("available_countries", "List all countries where stock symbols are available", {}, createToolHandler("available-countries"));
}
