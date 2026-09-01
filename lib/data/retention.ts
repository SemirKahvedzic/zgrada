/** How long inquiries are kept, as published in the privacy policy.
 *
 *  Lives here rather than in lib/server/store.ts because the privacy page is a
 *  client component and store.ts is `server-only`. Enforced by
 *  purgeExpiredInquiries() in lib/server/store.ts. */
export const INQUIRY_RETENTION_MONTHS = 24;
