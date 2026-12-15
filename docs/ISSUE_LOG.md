# Assignment 5: Usability Issue Log

**Live MVP:** https://vaibhavstudentaiuniversityxxx.github.io/GymApp-MVP/  
**Repository:** https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP

Each row logs one usability problem observed during **Round 1** (5 testers: Virendra Meena, Jeetu, Chandu Meena, Rahul, Arjeet).  
**Prioritisation rule:** Fix all **Blocker** issues first, then **Major** issues hit by 2 or more testers (plus high-impact usability fixes). Park remaining items in the v2 backlog. One issue per commit, referencing the issue number (`#1`, `#2`, ...).

| Issue # | Screen / Area | What Happened | Testers Hit (Count) | Severity | Planned Fix | Status | Fix Commit |
|---|---|---|---|---|---|---|---|
| `#1` | Global UI / Theme | UI/UX felt plain and boring; requested a more vibrant colour theme and subtle animations. | 2 (Rahul, Arjeet) | **Major** | Upgrade to an energetic gym colour palette with smooth micro-animations on cards, buttons, and screen transitions. | **Fixed (v2)** | [`9fd9ec0`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/9fd9ec0) |
| `#2` | Screen 4 (`Log Issue`) | Adding a complaint felt slow/unclear; requested a proper checklist with complaints. | 1 (Virendra Meena) | **Major** | Replace single chip selection with a clear multi-select complaint checklist. | **Fixed (v2)** | [`d949433`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/d949433) |
| `#3` | Screen 3 (`Today` / Alerts) | Friendly reminder / alert sending system did not feel friendly or complete enough. | 1 (Chandu Meena) | **Major** | Add direct **Send on WhatsApp** button, tone selector (Re-rack Reminder / Warm Welcome), and clearer alert card. | **Fixed (v2)** | [`6f5fbd7`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/6f5fbd7) |
| `#4` | Screen 2 (`Rules Guide`) | No way to add, remove, or edit gym rules inside the app. | 1 (Rahul) | **Major** | Add **Edit Rules** mode on Screen 2 to add or remove rules (persisted in `localStorage`). | **Fixed (v2)** | [`72a1a74`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/72a1a74) |
| `#5` | Screen 5 (`Member Profile`) | Cannot edit or change a member's details after adding them. | 1 (Arjeet) | **Major** | Add **Edit Member** (name/phone) and **Remove** option on `MemberProfileScreen.jsx`. | **Fixed (v2)** | [`8c2c299`](https://github.com/vaibhavstudentaiuniversityxxx/GymApp-MVP/commit/8c2c299) |
| `#6` | Screen 5 (`Member Profile`) | Requested a karma meter where members who fall below a threshold get banned. | 1 (Jeetu) | **Minor** | Automated banning parked in **v2 Backlog** to avoid scope creep beyond the 5-warning Next Step flow. | **Parked (v2 Backlog)** | — |

## v2 Backlog
- `#6` Automated ban/suspension workflow tied to Karma meter (parked for v2 after Round 2 validation).
