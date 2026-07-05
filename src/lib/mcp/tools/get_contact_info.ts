import { defineTool } from "@lovable.dev/mcp-js";

/**
 * get_contact_info — publish Kasandra's public contact + booking links so
 * an assistant can point users to the right next step.
 */
export default defineTool({
  name: "get_contact_info",
  title: "Get Kasandra's contact info",
  description:
    "Return Kasandra Prieto's public contact channels and booking link (bilingual Tucson REALTOR®, Corner Connect | Realty Executives Arizona Territory).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: "Kasandra Prieto",
      title: "Associate Broker, REALTOR®",
      brokerage: "Corner Connect | Realty Executives Arizona Territory",
      phone: "(520) 349-3248",
      site: "https://kasandraprietorealtor.com",
      book: "https://kasandraprietorealtor.com/book",
      contact: "https://kasandraprietorealtor.com/contact",
      languages: ["English", "Spanish"],
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
