# Build Log: GymApp MVP

This log records each build session, the prompt/goal, what worked, what broke, and how it was fixed.

---

## Session 1 — Product Brief & Implementation Plan
- **Prompt / Goal:** Write a 1-page Product Brief and an Implementation Plan strictly scoped to Assignment 3's 4 Must-Have features and 5 screens before writing any code.
- **What worked:** Mapped every Must-Have feature directly to its Assignment 2 interview quote and Assignment 3 wireframe screen (`Add New Member`, `Rules Guide`, `Today's New Members`, `Log a Problem`, `Member Profile`), and explicitly listed all out-of-scope items.
- **What broke:** Nothing.
- **Commit:** `e3d49b3` (`docs: add 1-page product brief and implementation plan`)

---

## Session 2 — App Scaffold & `localStorage` Store
- **Prompt / Goal:** Initialize a mobile-first React + Vite web app with bottom navigation for the 5 screens and `localStorage` persistence using realistic sample test data.
- **What worked:** `vite build` succeeded cleanly in 444 ms with 0 vulnerabilities. Sample members (`Rohan Sharma`, `Aman Verma`, `Karan Patel`) load immediately so a stranger can test the app without setup.
- **What broke:** Nothing.
- **Commit:** `bd2e972` (`chore: scaffold React + Vite app shell and localStorage store`)

---

## Session 3 — Must-Have 1 (Part A): Screen 1 — Add New Member
- **Prompt / Goal:** Build Screen 1 (`AddMemberScreen.jsx`) with Name, Phone, and Save button, marking the member as new and routing to the Rules Guide.
- **What worked:** Form validation catches empty fields; saving adds the member to `localStorage`, selects them, and opens Screen 2 (`Rules Guide`) with a confirmation toast.
- **What broke:** Nothing.
- **Commit:** `8f520a8` (`feat: add Screen 1 Add New Member form and state persistence`)

---

## Session 4 — Must-Have 1 (Part B): Screen 2 — Rules Guide (Member View)
- **Prompt / Goal:** Build Screen 2 (`RulesGuideScreen.jsx`) with simple English & Hindi rules, the "maximum 5 warnings, then action will be taken" note (from Rahul's wireframe check), and an "I understood" button.
- **What worked:** Bilingual rules render clearly on mobile; tapping "I understood / मैं समझ गया" updates `rulesAccepted` for the selected member and displays a green confirmation badge.
- **What broke:** Nothing.
- **Commit:** `2120a81` (`feat: add Screen 2 Rules Guide with bilingual rules and 5-warning policy`)

---

## Session 5 — Must-Haves 4 & 2: Screen 3 — Today's New Members (Attendance + Reminders)
- **Prompt / Goal:** Build Screen 3 (`TodayMembersScreen.jsx`) so trainers can tick who came today and send a short, respectful first-days reminder only to attendees.
- **What worked:** Attendance checkbox toggles `attendanceDates` for today; "Send Friendly Reminder" appears only for present members, logs the reminder date, and copies a polite bilingual reminder to the clipboard.
- **What broke:** Nothing.
- **Commit:** `82a38cb` (`feat: add Screen 3 Today's New Members with attendance and reminders`)

---

## Session 6 — Must-Have 3: Screens 4 & 5 — Log a Problem & Member Profile
- **Prompt / Goal:** Build Screen 4 (`LogProblemScreen.jsx`) for 2-tap problem logging and Screen 5 (`MemberProfileScreen.jsx`) showing rules status, attendance, warning counter (`X / 5`), respectful Next Step, and Back/Forward buttons (from Rohit Sabal's wireframe check).
- **What worked:** Preset issue chips allow 2-tap logging and auto-redirect to the Member Profile where the warning counter and Next Step (*Friendly word* → *Friendly talk* → *Final warning*) update immediately.
- **What broke:** Nothing.
- **Commit:** `65eaed5` (`feat: add Screen 4 Log a Problem and Screen 5 Member Profile with Back/Forward`)

---

## Session 7 — Deployment to GitHub Pages
- **Prompt / Goal:** Deploy the built `dist/` folder to GitHub Pages so anyone can open the MVP on a phone.
- **What worked:** Deployed `dist/` to the `gh-pages` branch via `npx gh-pages -d dist` and enabled GitHub Pages at `https://vaibhavstudentaiuniversityxxx.github.io/GymApp-MVP/`.
- **What broke & how it was fixed:**
  1. Initial `git push` hung waiting for HTTPS credentials → fixed by running `gh auth setup-git`.
  2. Pushing `.github/workflows/deploy.yml` was rejected by GitHub because the OAuth token did not include the `workflow` scope → fixed by removing the workflow commit (`git reset --hard HEAD~1`) and deploying the production build directly to the `gh-pages` branch using `gh-pages`.
  3. Zsh failed on unquoted brackets in `gh api ... -f source[branch]=gh-pages` → fixed by quoting `'source[branch]=gh-pages'` and `'source[path]=/'`.
