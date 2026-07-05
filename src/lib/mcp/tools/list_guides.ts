import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

/**
 * list_guides — returns the slugs and public URLs of the free bilingual
 * Tucson real estate guides published on kasandraprietorealtor.com.
 * Kept as a static list so the tool stays import-safe (no DB, no I/O
 * at module load) and cheap to call.
 */
const GUIDE_SLUGS: readonly string[] = [
  "first-time-buyer-guide",
  "selling-for-top-dollar",
  "understanding-home-valuation",
  "cash-offer-guide",
  "inherited-probate-property",
  "cash-vs-traditional-sale",
  "sell-now-or-wait",
  "life-change-selling",
  "military-pcs-guide",
  "divorce-home-sale-arizona",
  "va-home-loan-tucson",
  "first-time-buyer-programs-pima-county",
  "itin-loan-guide",
  "fha-loan-pima-county-2026",
  "down-payment-assistance-tucson",
  "bad-credit-home-buying-tucson",
  "tucson-market-update-2026",
  "tucson-neighborhoods",
  "tucson-suburb-comparison",
  "relocating-to-tucson",
  "pima-county-property-taxes",
  "capital-gains-home-sale-arizona",
  "cost-to-sell-tucson",
  "how-long-to-sell-tucson",
  "sell-or-rent-tucson",
  "home-prep-staging",
  "pricing-strategy",
  "senior-downsizing",
  "divorce-selling",
  "distressed-preforeclosure",
  "buying-home-noncitizen-arizona",
  "arizona-first-time-buyer-programs",
  "arizona-real-estate-glossary",
  "move-up-buyer",
];

const SITE = "https://kasandraprietorealtor.com";

export default defineTool({
  name: "list_guides",
  title: "List Tucson real estate guides",
  description:
    "List the free bilingual Tucson real estate guides published on kasandraprietorealtor.com. Optionally filter guide slugs by a case-insensitive keyword.",
  inputSchema: {
    filter: z
      .string()
      .trim()
      .optional()
      .describe("Optional case-insensitive substring to filter guide slugs."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ filter }) => {
    const needle = filter?.toLowerCase();
    const matches = needle
      ? GUIDE_SLUGS.filter((slug) => slug.includes(needle))
      : GUIDE_SLUGS;
    const items = matches.map((slug) => ({
      slug,
      url: `${SITE}/guides/${slug}`,
    }));
    return {
      content: [
        {
          type: "text",
          text:
            items.length === 0
              ? "No guides matched."
              : items.map((g) => `- ${g.slug} — ${g.url}`).join("\n"),
        },
      ],
      structuredContent: { count: items.length, guides: items },
    };
  },
});
