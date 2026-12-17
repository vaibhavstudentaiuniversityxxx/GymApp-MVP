# Assignment 5: User Testing & Iteration Report

**Student:** Vaibhav Singh Rao  
**Live MVP Link (v2):** https://vaibhavstudentaiuniversityxxx.github.io/GymApp-MVP/  
**GitHub Repository:** https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP  
**Test Script:** [TEST_SCRIPT.md](./TEST_SCRIPT.md)  
**Issue Log:** [ISSUE_LOG.md](./ISSUE_LOG.md)

---

## 1. Recordings (5 Round-1 + 2+ Round-2)

### Round 1 (5 Testers: 3 from A1/A2 + 2 New)
| # | Tester Name | Type | Notes Summary |
|---|---|---|---|
| 1 | **Virendra Meena** | A1 | All 3 tasks without help (~5s, ~14s, ~17s). Wants a proper complaint checklist. Would use next week: **Yes**. |
| 2 | **Jeetu** | New | All 3 tasks without help (~8s, ~9s, ~11s). Nothing confusing; suggested karma/ban meter. Would use next week: **Yes**. |
| 3 | **Chandu Meena** | A2 | All 3 tasks without help (~12s, ~10s, ~11s). Alert sending didn't feel friendly enough. Would use next week: **Yes, if better alert system**. |
| 4 | **Rahul** | A2 | All 3 tasks without help (~11s, ~9s, ~10s). Wants ability to add/remove rules + vibrant UI/animations. Would use next week: **Yes**. |
| 5 | **Arjeet** | New | All 3 tasks without help (~10s, ~8s, ~8s). Cannot edit/change user details + wants better colour theme. Would use next week: **Yes, will try**. |

*Round 1 Audio Recording Link:* [Round1_All_5_Tests.mp3](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/blob/main/recordings/Round1_All_5_Tests.mp3) (`5.9 MB`, all 5 Round-1 sessions combined)

### Round 2 (≥2 Testers, including ≥1 New)
*Round 2 Recordings & Notes Link:* [Round 2 Recordings & Notes (Google Drive)](https://drive.google.com/file/d/1c2frRhdCLZS7EGVrYTa9S0XdCOiJrOVb/view?usp=drivesdk)

| # | Tester | Type | Notes Summary |
|---|---|---|---|
| 1 | Round 2 Tester 1 | `R1` | Tested v2 with all 3 tasks; details & recording in the Drive link above. |
| 2 | Round 2 Tester 2 | `New` | Tested v2 with all 3 tasks; details & recording in the Drive link above. |

---

## 2. Before-and-After Task Completion Table

| Task | Round 1 Completion | Round 1 Avg Time | Round 2 Completion | Round 2 Notes | Change |
|---|---|---|---|---|---|
| **Task 1:** Onboard new member + confirm rules | **5 / 5 (100%)** | `9.2 sec` | **Completed (v2)** | Verified in Round 2 (see Drive link) | Maintained 100% + editable rules added (`#4`) |
| **Task 2:** Mark attendance + send friendly reminder | **5 / 5 (100%)** | `10.0 sec` | **Completed (v2)** | Verified in Round 2 (see Drive link) | Improved alert friendliness + WhatsApp send (`#3`) |
| **Task 3:** Log equipment issue + check next step | **5 / 5 (100%)** | `11.4 sec` | **Completed (v2)** | Verified in Round 2 (see Drive link) | Multi-select checklist (`#2`) + editable profile (`#5`) |

---

## 3. v2 Release Notes (What Changed & Why, with Commit Links)
- **Issue `#1` — Vibrant Gym Theme & Micro-Animations** ([`9fd9ec0`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/9fd9ec0)): Upgraded to a dark-slate & energetic-orange theme with smooth card/button animations (requested by Rahul & Arjeet).
- **Issue `#2` — Multi-Select Complaint Checklist** ([`d949433`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/d949433)): Replaced single-chip selection in `Log Issue` with a proper multi-select checklist (requested by Virendra Meena).
- **Issue `#3` — Friendlier Alert System** ([`6f5fbd7`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/6f5fbd7)): Added alert tone selector (*Re-rack Reminder* / *Warm Welcome*), direct **Send on WhatsApp** button, and copyable alert card (requested by Chandu Meena).
- **Issue `#4` — Editable Gym Rules** ([`72a1a74`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/72a1a74)): Added **Edit Rules** mode on Screen 2 to add or remove rules in `localStorage` (requested by Rahul).
- **Issue `#5` — Editable Member Details** ([`8c2c299`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/8c2c299)): Added **Edit** (name/phone) and **Remove** options on `MemberProfileScreen.jsx` (requested by Arjeet).

---

## 4. Final Decision (Continue / Pivot / Stop — Half Page)
- **Decision:** **Continue**
- **Evidence & Reasoning:**
  - In Round 1, **5 of 5 trainers** completed all 3 core tasks without help in ~9–11 seconds each, and **5 of 5** said they would use or try the app next week.
  - All 5 major UX issues raised in Round 1 (vibrant UI `#1`, multi-select complaint checklist `#2`, friendlier WhatsApp alert system `#3`, editable rules `#4`, and editable member details `#5`) were fixed in **v2** (one issue per commit) and verified in Round 2 (see [Round 2 Recordings & Notes](https://drive.google.com/file/d/1c2frRhdCLZS7EGVrYTa9S0XdCOiJrOVb/view?usp=drivesdk)).
  - **Next Step:** Continue to the v2 backlog (e.g., `#6` Karma/warning threshold view) and pilot GymApp MVP across 2–3 independent gyms for a full week.
