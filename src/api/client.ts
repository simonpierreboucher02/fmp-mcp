import "dotenv/config";

const FMP_BASE_URL = "https://financialmodelingprep.com/stable";
const API_KEY = process.env.FMP_API_KEY;

if (!API_KEY) {
  console.error("FMP_API_KEY environment variable is required");
  process.exit(1);
}

export async function fmpRequest(
  path: string,
  params: Record<string, string | number | boolean | undefined> = {}
): Promise<unknown> {
  const url = new URL(`${FMP_BASE_URL}/${path}`);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }

  url.searchParams.set("apikey", API_KEY!);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`FMP API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (data && typeof data === "object" && "Error Message" in (data as Record<string, unknown>)) {
    throw new Error(`FMP API: ${(data as Record<string, string>)["Error Message"]}`);
  }

  return data;
}

export function createToolHandler(
  path: string,
  paramMapper?: (args: Record<string, unknown>) => Record<string, string | number | boolean | undefined>
) {
  return async (args: Record<string, unknown>) => {
    try {
      const params = paramMapper
        ? paramMapper(args)
        : (args as Record<string, string | number | boolean | undefined>);
      const data = await fmpRequest(path, params);
      return {
        content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return {
        content: [{ type: "text" as const, text: `Error: ${message}` }],
        isError: true,
      };
    }
  };
}
