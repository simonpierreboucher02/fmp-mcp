import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

export function registerQuoteTools(server: McpServer): void {
  server.tool("quote", "Get real-time stock quote: price, change, volume", { symbol: z.string().describe("Stock symbol (e.g., AAPL)") }, createToolHandler("quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("quote_short", "Get quick snapshot of stock quote: price, volume, change", { symbol: z.string().describe("Stock symbol") }, createToolHandler("quote-short", (a) => ({ symbol: a.symbol as string })));

  server.tool("aftermarket_trade", "Get after-hours trading data: prices, sizes, timestamps", { symbol: z.string().describe("Stock symbol") }, createToolHandler("aftermarket-trade", (a) => ({ symbol: a.symbol as string })));

  server.tool("aftermarket_quote", "Get after-hours quotes: bid/ask prices, volume", { symbol: z.string().describe("Stock symbol") }, createToolHandler("aftermarket-quote", (a) => ({ symbol: a.symbol as string })));

  server.tool("stock_price_change", "Get price change percentages over various periods (1D, 5D, 1M, 3M, 6M, YTD, 1Y, 3Y, 5Y, 10Y, max)", { symbol: z.string().describe("Stock symbol") }, createToolHandler("stock-price-change", (a) => ({ symbol: a.symbol as string })));

  server.tool("batch_quote", "Get real-time quotes for multiple stocks at once", { symbols: z.string().describe("Comma-separated symbols (e.g., AAPL,MSFT)") }, createToolHandler("batch-quote", (a) => ({ symbols: a.symbols as string })));

  server.tool("batch_quote_short", "Get short-form quotes for multiple stocks", { symbols: z.string().describe("Comma-separated symbols") }, createToolHandler("batch-quote-short", (a) => ({ symbols: a.symbols as string })));

  server.tool("batch_aftermarket_trade", "Get aftermarket trade data for multiple stocks", { symbols: z.string().describe("Comma-separated symbols") }, createToolHandler("batch-aftermarket-trade", (a) => ({ symbols: a.symbols as string })));

  server.tool("batch_aftermarket_quote", "Get aftermarket quotes for multiple stocks", { symbols: z.string().describe("Comma-separated symbols") }, createToolHandler("batch-aftermarket-quote", (a) => ({ symbols: a.symbols as string })));

  server.tool("exchange_quotes", "Get real-time quotes for all stocks on a specific exchange", { exchange: z.string().describe("Exchange name (e.g., NASDAQ, NYSE)") }, createToolHandler("batch-exchange-quote", (a) => ({ exchange: a.exchange as string })));

  server.tool("mutual_fund_quotes", "Get real-time quotes for all mutual funds", {}, createToolHandler("batch-mutualfund-quotes"));

  server.tool("etf_quotes", "Get real-time quotes for all ETFs", {}, createToolHandler("batch-etf-quotes"));

  server.tool("commodity_quotes_batch", "Get real-time quotes for all commodities", {}, createToolHandler("batch-commodity-quotes"));

  server.tool("crypto_quotes_batch", "Get real-time quotes for all cryptocurrencies", {}, createToolHandler("batch-crypto-quotes"));

  server.tool("forex_batch_quotes", "Get real-time quotes for all forex pairs", {}, createToolHandler("batch-forex-quotes"));

  server.tool("index_quotes_batch", "Get real-time quotes for all stock market indexes", {}, createToolHandler("batch-index-quotes"));
}
