import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

/**
 * get_market_pulse — returns the latest Tucson market pulse snapshot
 * (median price, days on market, sale-to-list ratio, etc.) as published
 * by the app's public get-market-pulse edge function.
 */
export default defineTool({
  name: "get_market_pulse",
  title: "Get Tucson market pulse",
  description:
    "Fetch the latest Tucson / Pima County real estate market snapshot: median sale price, days on market, sale-to-list ratio, inventory, and editorial notes.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: true },
  handler: async () => {
    const projectRef =
      // biome-ignore lint/complexity/useLiteralKeys: env access
      (globalThis as any).process?.env?.SUPABASE_URL?.match(
        /https:\/\/([^.]+)\.supabase\.co/,
      )?.[1] ?? "sghuhlmsrmqryfvcbqqj";
    const url = `https://${projectRef}.supabase.co/functions/v1/get-market-pulse`;

    try {
      const res = await fetch(url, { method: "GET" });
      const text = await res.text();
      if (!res.ok) {
        return {
          content: [
            { type: "text", text: `Market pulse unavailable (HTTP ${res.status}).` },
          ],
          isError: true,
        };
      }
      let parsed: unknown = null;
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = { raw: text };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(parsed, null, 2) }],
        structuredContent: { pulse: parsed },
      };
    } catch (err) {
      return {
        content: [
          { type: "text", text: `Failed to fetch market pulse: ${String(err)}` },
        ],
        isError: true,
      };
    }
  },
});
