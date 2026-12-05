# Implementation Plan & Task List: GymApp MVP

This plan strictly implements the **4 Must-Have features** and **5 screens** defined in Assignment 3. No Should-have, Could-have, or Won't-have features are included.

---

## Architecture & Data Model
All data is stored in `localStorage` under a single versioned key (`gymapp_mvp_v1`) with realistic sample test members so the app works immediately on first load.

- **Member object:**
  - `id`: string
  - `name`: string
  - `phone`: string (test/masked numbers only)
  - `joinedDate`: ISO date string (`YYYY-MM-DD`)
  - `rulesAccepted`: boolean
  - `rulesAcceptedAt`: ISO timestamp or null
  - `attendanceDates`: string[] (`YYYY-MM-DD`)
  - `reminderSentDates`: string[] (`YYYY-MM-DD`)
  - `incidents`: `{ id: string, type: string, note: string, date: string }[]`

- **Next Step Logic (Respectful Escalation out of 5 warnings):**
  - `0` warnings: *"All good — keep encouraging"*
  - `1` warning: *"Friendly word (remind respectfully)"*
  - `2–3` warnings: *"Friendly talk (sit down & explain)"*
  - `4` warnings: *"Final warning (explain 5-warning policy)"*
  - `5+` warnings: *"Action required (membership review)"*

---

## Feature-by-Feature Task List (1 Feature = 1 Commit)

1. **Task 1 — Project Docs & Plan (`docs/PRODUCT_BRIEF.md`, `docs/IMPLEMENTATION_PLAN.md`)**
   - Document the 1-page brief, user journey, 4 Must-haves, and task list.
2. **Task 2 — App Scaffold & Navigation Shell**
   - Initialize React + Vite project in `GymApp-MVP/`.
   - Build mobile-first layout, bottom/top navigation bar for the 5 screens, and `localStorage` store with sample test data.
3. **Task 3 — Must-Have 1 & Screen 1: Add New Member**
   - Form to add a new member (Name + Phone + Save).
   - Marks member as new and navigates directly to their Rules Guide or Member Profile.
4. **Task 4 — Must-Have 1 & Screen 2: Rules Guide (Member View)**
   - Bilingual (simple English & Hindi) gym equipment etiquette rules.
   - Explicit note: **"Maximum 5 warnings, then action will be taken."**
   - **"I understood"** button that records confirmation for the selected member.
5. **Task 5 — Must-Have 4 & 2 & Screen 3: Today's New Members (Attendance + First-Days Reminders)**
   - Checklist of new members with one-tap **"Came today"** attendance toggle.
   - Respectful first-days reminder banner/action for members who attended today (with previewable English/Hindi reminder message & one-tap WhatsApp/copy/mark-sent option).
6. **Task 6 — Must-Have 3 & Screens 4 & 5: Log a Problem & Member Profile**
   - **Screen 4 (Log a Problem):** Two-tap logging — pick member, tap quick issue chip (e.g., *Left dumbbells on floor*, *Threw weights/barbell*, *Did not re-rack plates*, *Lifted too heavy unsafely*) or custom note, auto-filled today's date, Save.
   - **Screen 5 (Member Profile):** Shows rules-read badge, attendance count, problems logged list, warning counter (`X / 5`), clear **Next Step**, and **Back / Forward** buttons to cycle between members (per Assignment 3 wireframe check).
7. **Task 7 — GitHub Pages Deployment & Verification**
   - Add GitHub Actions workflow to build and deploy `dist/` to GitHub Pages.
   - Verify live URL works on mobile & desktop viewports end-to-end.
8. **Task 8 — Build Log, Feature Checklist & Code Explanation**
   - Write `docs/BUILD_LOG.md`, `docs/FEATURE_CHECKLIST.md`, and `docs/CODE_EXPLANATION.md`.
