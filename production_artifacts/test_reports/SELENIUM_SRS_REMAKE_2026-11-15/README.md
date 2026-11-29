# Selenium SRS remake

[Open the complete evidence report](../../../test/selenium/reports/srs-reviewed/index.html).

170 reviewed Excel case IDs. Latest execution per case: **115 PASSED / 37 FAILED / 18 BLOCKED / 0 SKIPPED**.

727 PNG evidence files and 2005 report links were checked. The runner has 11 passing framework/coverage integrity tests. Chrome and Edge desktop coverage is recorded in NFR_008.

The report combines full execution and explicit retests; each case retains its original run ID and links. An interrupted run was recovered through its fixture journal. No failed result is replaced unless that case has a newer real execution, including newer failures.

All 18 fixture journals have no resources left in CREATED/RESERVED state. Cleanup errors: 0. Historical classes refused by the API are closed and marked ARCHIVED, with IDs and retention reasons in the cleanup report. This does not claim physical deletion of historical records or media.

16 catalog cases need an approved oracle or fixture. Additional BLOCKED cases explain their prerequisites or manual review scope. FAILED UI waits need screenshot/API triage before being filed as confirmed product bugs.

Main entry: `node remake/run.js`; full resumable batches: `npm run test:all`; integrity checks: `npm run check:remake`. See `test/selenium/remake/README.md` for configuration and recovery.
