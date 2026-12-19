import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { DW_CODES, DW_TOONS, ROBLOX_GAME_URL, calculateIchorGrind } from '../data/dw-data';

export const SITE_MCP_QUERIES: string[] = [
  "What are the active Dandy's World Roblox codes for free Ichor in 2026?",
  "Calculate how many runs and hours are needed to unlock Vee, Pebble, Shelly, or Astro in Dandy's World",
  "Compare Dandy's World Toon stats, tiers, and best Trinket combos",
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'get_dandys_world_codes',
    description:
      "Retrieve verified 2026 active and expired Dandy's World (Roblox) Ichor codes with rewards, verification dates, and official redemption instructions.",
    inputSchema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['all', 'active', 'expired'],
          description: 'Filter codes by active, expired, or all (default: active).',
        },
      },
      additionalProperties: false,
    },
    handler: async (args: Record<string, unknown>) => {
      const status = String(args?.status || 'active').toLowerCase();
      const filtered =
        status === 'all'
          ? DW_CODES
          : DW_CODES.filter((c) => c.status === (status === 'expired' ? 'expired' : 'active'));
      return {
        source: SITE.url,
        gameUrl: ROBLOX_GAME_URL,
        filter: status,
        count: filtered.length,
        codes: filtered,
      };
    },
  },
  {
    name: 'calculate_ichor_grind',
    description:
      "Calculate exact Dandy's World Ichor runs, hours required, and Twisted Research encounters (with or without Rodger 2x passive) to unlock a target Toon.",
    inputSchema: {
      type: 'object',
      properties: {
        toonSlug: {
          type: 'string',
          description: 'Optional Toon slug (pebble, vee, shelly, astro, sprout, goob, glisten, rodger, tisha, boxten, poppy).',
        },
        currentIchor: {
          type: 'number',
          description: 'Current Ichor balance (default: 0).',
        },
        targetIchor: {
          type: 'number',
          description: 'Optional custom target Ichor if toonSlug is not provided.',
        },
        ichorPerRun: {
          type: 'number',
          description: 'Estimated Ichor earned per run (default: 420).',
        },
        minsPerRun: {
          type: 'number',
          description: 'Estimated minutes per run (default: 30).',
        },
        hasRodger: {
          type: 'boolean',
          description: 'Whether farming Research with Rodger 2x passive (default: true).',
        },
        currentResearchPct: {
          type: 'number',
          description: 'Current Twisted Research percentage 0-100 (default: 0).',
        },
      },
      additionalProperties: false,
    },
    handler: async (args: Record<string, unknown>) => {
      const slug = String(args?.toonSlug || '').toLowerCase().trim();
      const toon = DW_TOONS.find((t) => t.slug === slug);
      const targetIchor = toon ? toon.ichorCost : Number(args?.targetIchor || 4500);
      const result = calculateIchorGrind({
        targetIchor,
        currentIchor: Number(args?.currentIchor || 0),
        ichorPerRun: Number(args?.ichorPerRun || 420),
        minsPerRun: Number(args?.minsPerRun || 30),
        hasRodger: args?.hasRodger !== false,
        currentResearchPct: Number(args?.currentResearchPct || 0),
      });
      return {
        source: `${SITE.url}/calculator/`,
        toon: toon
          ? {
              name: toon.name,
              tier: toon.tier,
              role: toon.role,
              ichorCost: toon.ichorCost,
              researchReq: toon.researchReq,
              masteryReq: toon.masteryReq,
            }
          : null,
        estimate: result,
      };
    },
  },
];
