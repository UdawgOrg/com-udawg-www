---
"com-udawg-www": minor
---

🛡️ I added `AUDIT_STATUS_URL` and `UDAWG_V2_AUDIT_NOTICE` in `src/lib/token.ts`, with a unit test verifying no file in `src/` claims an audit. While UDAWG v2 is deferred (D17), the home page leaves out the v2 audit notice and notes that v2 is planned for later while keeping the warning that any token calling itself UDAWG v2 is not ours.
