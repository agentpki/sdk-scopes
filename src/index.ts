// @agentpki/scopes — pre-built capability scope templates.
//
// Standardizes scope strings so issuers, agents, and verifiers all speak
// the same language. Use these instead of inventing your own strings —
// every site verifying AgentPKI tokens will recognize them.
//
//   import { Scopes } from '@agentpki/scopes';
//
//   // Mint a passport with a pre-built scope pack:
//   const token = await client.mint({
//     sub: 'agent:mybot/v1',
//     scope: Scopes.commerce.checkout({ maxUsd: 100 }),
//   });
//
//   // Or just reference individual scope strings:
//   const readAvail = Scopes.commerce.READ_AVAILABILITY;  // 'read:availability'

export * as commerce   from './commerce.js';
export * as scheduling from './scheduling.js';
export * as news       from './news.js';
export * as medical    from './medical.js';
export * as financial  from './financial.js';

import * as commerce   from './commerce.js';
import * as scheduling from './scheduling.js';
import * as news       from './news.js';
import * as medical    from './medical.js';
import * as financial  from './financial.js';

/** Convenience namespace re-exporting every category. */
export const Scopes = {
  commerce,
  scheduling,
  news,
  medical,
  financial,
} as const;

// ─── Helpers ─────────────────────────────────────────────────────────

/** Combine multiple scope arrays into one (deduplicated, sorted). */
export function union(...scopeLists: ReadonlyArray<string>[]): string[] {
  return Array.from(new Set(scopeLists.flat())).sort();
}

/** True if a passport's scope list satisfies every required scope. */
export function satisfies(passportScopes: ReadonlyArray<string>, required: ReadonlyArray<string>): boolean {
  const have = new Set(passportScopes);
  return required.every((s) => have.has(s));
}

/** Parse a parameterized scope like "purchase:<=100usd" into structured form. */
export interface ParsedScope {
  raw: string;
  action: string;
  resource: string | null;
  constraints: Record<string, string>;
}
export function parse(scope: string): ParsedScope {
  // Format: action[:resource][:constraint=value][:constraint2=value2]
  // Or:     action:<=Nunit (legacy shorthand)
  const parts = scope.split(':');
  const action = parts[0] ?? '';
  const rest = parts.slice(1);
  const constraints: Record<string, string> = {};
  let resource: string | null = null;
  for (const segment of rest) {
    const eq = segment.indexOf('=');
    if (eq > 0) {
      constraints[segment.slice(0, eq)] = segment.slice(eq + 1);
    } else if (segment.startsWith('<=') || segment.startsWith('>=') || segment.startsWith('<') || segment.startsWith('>')) {
      const m = segment.match(/^([<>]=?)(\d+(?:\.\d+)?)([a-z]+)?$/);
      if (m) {
        constraints[m[3] || 'amount'] = m[1] + m[2];
      } else {
        if (!resource) resource = segment;
      }
    } else {
      if (!resource) resource = segment;
    }
  }
  return { raw: scope, action, resource, constraints };
}
