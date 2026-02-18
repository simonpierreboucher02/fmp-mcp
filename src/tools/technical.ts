import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createToolHandler } from "../api/client.js";

const technicalParams = {
  symbol: z.string().describe("Stock symbol (e.g., AAPL)"),
  periodLength: z.number().describe("Period length for the indicator (e.g., 10, 14, 20)"),
  timeframe: z.string().describe("Timeframe: 1min, 5min, 15min, 30min, 1hour, 4hour, 1day, 1week, 1month"),
};

export function registerTechnicalTools(server: McpServer): void {
  server.tool("technical_sma", "Calculate Simple Moving Average (SMA) for a stock", technicalParams, createToolHandler("technical-indicators/sma"));

  server.tool("technical_ema", "Calculate Exponential Moving Average (EMA) for a stock", technicalParams, createToolHandler("technical-indicators/ema"));

  server.tool("technical_wma", "Calculate Weighted Moving Average (WMA) for a stock", technicalParams, createToolHandler("technical-indicators/wma"));

  server.tool("technical_dema", "Calculate Double Exponential Moving Average (DEMA) for a stock", technicalParams, createToolHandler("technical-indicators/dema"));

  server.tool("technical_tema", "Calculate Triple Exponential Moving Average (TEMA) for a stock", technicalParams, createToolHandler("technical-indicators/tema"));

  server.tool("technical_rsi", "Calculate Relative Strength Index (RSI) for a stock", technicalParams, createToolHandler("technical-indicators/rsi"));

  server.tool("technical_stddev", "Calculate Standard Deviation for a stock", technicalParams, createToolHandler("technical-indicators/standarddeviation"));

  server.tool("technical_williams", "Calculate Williams %R indicator for a stock", technicalParams, createToolHandler("technical-indicators/williams"));

  server.tool("technical_adx", "Calculate Average Directional Index (ADX) for a stock", technicalParams, createToolHandler("technical-indicators/adx"));
}
