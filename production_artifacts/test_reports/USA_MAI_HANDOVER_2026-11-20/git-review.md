# MAI-03 — Truy vết Git và review

HEAD ec5f9caed7c86cdba93fd2f7e8e31c2ebace2e3a là merge của [PR323](https://github.com/hotung9108/EnglishHub/pull/323) về develop. PR liên kết FE-86 và Trello https://trello.com/c/7bufAgr7; review commit 941c454 là parent thứ hai của merge. Nguồn: prs-head.json, pr-323-reviews.json và commit-history.txt.

API reviews thu được một APPROVED của hotung9108. Roster ghi hotung9108 là PM/DevOps, Zawn-Tsu là Tester. PR body gọi Zawn-Tsu review nhưng không phải review APPROVED. Chưa có nguồn xác nhận ngoại lệ hoặc review Tester khác. Do đó MAI-03 NOT VERIFIED; không khẳng định toàn bộ lịch sử thiếu QA.

Rulesets đang active được lưu trong rulesets.json; chi tiết PROTECT-develop và IMMUTABLE-CORE-BRANCHES có trong hai file ruleset-*-details.json. Đây là cấu hình đọc ở thời điểm kiểm tra, không phải bằng chứng lịch sử PR323 đã tuân thủ mọi gate.
