// Commerce capability scope templates.
//
// Lifecycle of a typical agent-mediated purchase, broken into the minimum
// set of scope strings every site verifying AgentPKI will recognize:
//
//   1. Discovery     — agent reads available products / availability
//   2. Quoting       — agent obtains a signed price
//   3. Checkout      — agent commits to a purchase (constrained by amount)
//   4. Receipt       — agent retrieves a signed work receipt
//
// Each constant is the canonical scope STRING that goes into a passport's
// `scope` claim. Each "pack" function returns a ready-to-use array.

export const READ_CATALOG       = 'read:catalog' as const;
export const READ_AVAILABILITY  = 'read:availability' as const;
export const READ_PRICING       = 'read:pricing' as const;
export const READ_REVIEWS       = 'read:reviews' as const;
export const READ_INVENTORY     = 'read:inventory' as const;

export const REQUEST_QUOTE      = 'request:quote' as const;
export const ACCEPT_QUOTE       = 'accept:quote' as const;

export const READ_RECEIPT       = 'read:receipt' as const;
export const READ_ORDER_STATUS  = 'read:order-status' as const;
export const CANCEL_ORDER       = 'cancel:order' as const;
export const REQUEST_REFUND     = 'request:refund' as const;

/** "Read-only" pack: agent can browse, quote, but not commit money. */
export const readOnly = [
  READ_CATALOG,
  READ_AVAILABILITY,
  READ_PRICING,
  READ_REVIEWS,
] as const;

/** Parameterized purchase scope. `purchase:<=Nusd` means agent is authorized
 *  to commit up to N USD, no more. Verifiers will reject any transaction
 *  exceeding the bound. */
export function purchaseUpTo(maxUsd: number, currency = 'usd'): string {
  if (!Number.isFinite(maxUsd) || maxUsd <= 0) {
    throw new Error('purchaseUpTo: maxUsd must be a positive finite number');
  }
  return `purchase:<=${maxUsd}${currency}` as string;
}

/** Full-checkout pack: agent can browse, quote, commit (bounded by maxUsd),
 *  and look up receipts / order status / request refunds. */
export function checkout(opts: { maxUsd: number; currency?: string }): string[] {
  return [
    ...readOnly,
    REQUEST_QUOTE,
    ACCEPT_QUOTE,
    purchaseUpTo(opts.maxUsd, opts.currency),
    READ_RECEIPT,
    READ_ORDER_STATUS,
    REQUEST_REFUND,
  ];
}

/** Subscription pack: agent can manage recurring billing (start/pause/cancel)
 *  up to maxUsd per period. */
export function subscriptionManagement(opts: { maxUsdPerPeriod: number; currency?: string }): string[] {
  const currency = opts.currency ?? 'usd';
  return [
    READ_CATALOG,
    READ_PRICING,
    'subscription:create',
    'subscription:pause',
    'subscription:resume',
    'subscription:cancel',
    `subscription:billing:<=${opts.maxUsdPerPeriod}${currency}-per-period`,
  ];
}
