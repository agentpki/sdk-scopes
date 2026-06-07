// News / content capability scope templates.
// For research bots, summarizers, content-aware agents.

export const READ_ARTICLES     = 'read:articles' as const;
export const READ_PUBLIC_DATA  = 'read:public-data' as const;
export const READ_HEADLINES    = 'read:headlines' as const;
export const READ_METADATA     = 'read:metadata' as const;
export const READ_COMMENTS     = 'read:comments' as const;

/** Pack for a research / summarization bot — read article content,
 *  metadata, and public data feeds. No interaction with the site beyond
 *  reading. This is the most common scope set for AI agents browsing
 *  news / blog / Wikipedia-style sites. */
export const researchBot = [
  READ_ARTICLES,
  READ_HEADLINES,
  READ_METADATA,
  READ_PUBLIC_DATA,
] as const;

/** Pack for an aggregator / news index that also reads structured feeds. */
export const aggregator = [
  READ_HEADLINES,
  READ_METADATA,
  READ_PUBLIC_DATA,
  'read:rss',
  'read:sitemap',
] as const;
