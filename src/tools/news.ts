import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerNewsTools(server: McpServer): void {
  server.tool("fmp_articles", "Get latest articles from Financial Modeling Prep", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("fmp-articles"));

  server.tool("general_news", "Get latest general news articles from various sources", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/general-latest"));

  server.tool("press_releases_latest", "Get latest company press releases", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/press-releases-latest"));

  server.tool("stock_news_latest", "Get latest stock market news", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/stock-latest"));

  server.tool("crypto_news_latest", "Get latest cryptocurrency news", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/crypto-latest"));

  server.tool("forex_news_latest", "Get latest forex market news", {
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/forex-latest"));

  server.tool("press_releases_search", "Search press releases by stock symbol", {
    symbols: z.string().describe("Stock symbol(s) (e.g., AAPL)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/press-releases"));

  server.tool("stock_news_search", "Search stock news by ticker symbol", {
    symbols: z.string().describe("Stock symbol(s)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/stock"));

  server.tool("crypto_news_search", "Search cryptocurrency news by coin/token symbol", {
    symbols: z.string().describe("Crypto symbol(s)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/crypto"));

  server.tool("forex_news_search", "Search forex news by currency pair", {
    symbols: z.string().describe("Forex pair symbol(s)"),
    page: z.number().optional().describe("Page number"),
    limit: z.number().optional().describe("Results per page"),
  }, createToolHandler("news/forex"));
}
