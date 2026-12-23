# Strict rolling 30-day exam-alert retention
Approved 23 December 2026: delete any Exam Alert older than 720 hours by created_at, including drafts and active deadlines. No new backups; no content snapshots. Identifiers only in RLS-protected tombstones to prevent rediscovery. Null timestamps do not qualify; report if encountered.

1. Run 020 against staging in a transaction with the fixture, then roll back. Run 021 to schedule midnight IST only once validated and approved. The dry-run function defaults to true. Confirm the candidate count before deleting.
2. Install 020 before releasing the updated scraper, so tombstone lookup remains available. Apply the same query for initial cleanup, then activate 021. GMT/UTC is required (18:30 UTC). Monitor cron.job_run_details.
3. Sitemap and public detail both read published rows; deleted URLs return not found, while incomplete notices remain noindex/follow. No canonical changes to surviving pages. Source-specific reviews remain distinct from the retention policy. No Auth or AdSense changes. No paid extraction cron. Existing backups untouched; daily backup workflow is disabled.
4. Actual deleted content is not recoverable from tombstones. A reused official URL requires manual investigation before publishing again.

Staging tested dry run, age boundary, active deadlines, draft removal, missing source, unrelated blogs, private access, idempotence, atomic tombstones, rollback and cron schedule. Production release requires latest full build success.
