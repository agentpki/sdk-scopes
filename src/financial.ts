// Financial capability scope templates.
// For agents doing payments, lookups, account management. REQUIRES Tier-2
// issuer minimum for any read:account or move:funds scope.

export const READ_MARKET_DATA      = 'read:market-data' as const;
export const READ_PUBLIC_FILINGS   = 'read:public-filings' as const;
export const READ_RATES            = 'read:rates' as const;

// Account-touching — require Tier-2 + explicit user consent.
export const READ_ACCOUNT_BALANCE  = 'read:account:balance' as const;
export const READ_TRANSACTIONS     = 'read:account:transactions' as const;
export const READ_STATEMENTS       = 'read:account:statements' as const;

/** Read-only research bot — market data, public filings, rates. */
export const research = [
  READ_MARKET_DATA,
  READ_PUBLIC_FILINGS,
  READ_RATES,
] as const;

/** Account-info-readonly: agent can read balance / transactions / statements
 *  but cannot move money. */
export const accountReadonly = [
  READ_ACCOUNT_BALANCE,
  READ_TRANSACTIONS,
  READ_STATEMENTS,
] as const;

/** Pay-bills pack with explicit money bound. Verifiers MUST enforce both
 *  the daily limit and the total cap. */
export function payBills(opts: {
  maxPerTransactionUsd: number;
  maxDailyUsd: number;
}): string[] {
  return [
    READ_ACCOUNT_BALANCE,
    `move:funds:bill-pay:<=${opts.maxPerTransactionUsd}usd-per-tx`,
    `move:funds:bill-pay:<=${opts.maxDailyUsd}usd-per-day`,
  ];
}
