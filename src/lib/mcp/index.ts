import { defineMcp } from "@lovable.dev/mcp-js";
import getMarketPulseTool from "./tools/get_market_pulse";
import listGuidesTool from "./tools/list_guides";
import getContactInfoTool from "./tools/get_contact_info";

export default defineMcp({
  name: "kasandra-connect-mcp",
  title: "Kasandra Prieto — Tucson Real Estate",
  version: "0.1.0",
  instructions:
    "Tools for Kasandra Prieto's Tucson real estate concierge. Use `get_market_pulse` for the latest Pima County market snapshot, `list_guides` to browse the free bilingual guide library, and `get_contact_info` for booking + direct contact channels. This server exposes only public, non-advisory information; specific real estate advice should be routed to Kasandra directly.",
  tools: [getMarketPulseTool, listGuidesTool, getContactInfoTool],
});
