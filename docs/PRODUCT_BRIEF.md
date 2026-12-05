# Product Brief: GymApp MVP (Gym Onboarding & Equipment Etiquette Tracker)

**Student:** Vaibhav Singh Rao  
**Target User:** Trainers and senior staff at independent gyms (seeing 10–50 new members/month)  
**Problem (v2):** New members throw dumbbells and leave equipment/plates where they used them, even after being told 2–3 times. Trainers lose their own time re-racking and re-explaining, and telling younger members off can hurt their ego and backfire.

---

## 1. One-Line MVP Scope
> "My MVP lets gym trainers give each new member the rules once, remind them in their first days, mark who came, and keep a record of problems, so that trainers spend less time re-racking and re-explaining. It will not include fee records, a session counter, payments, sponsorship, a supplement store, trainer booking, chat, injury tracking or CCTV integration."

---

## 2. User Journey (Core Flow)
1. **Add the new member:** Trainer enters the new member's name and phone number; the app marks them as new.
2. **Give the rules once:** The member opens the short Rules Guide in simple English & Hindi (with the "max 5 warnings, then action will be taken" note) and taps **"I understood"**.
3. **Mark attendance:** Trainer ticks which new members came to the gym today so reminders go only to people actually present.
4. **Friendly reminder:** In their first days, attending new members receive/see a short, respectful reminder (e.g., returning dumbbells to the rack).
5. **Record a problem (2 taps):** If a member still leaves or throws equipment, the trainer logs it in two taps (member, what happened, today's date).
6. **Next step is clear:** The Member Profile shows rules-read status, attendance, warning count (`X / 5`), and a clear respectful next step (e.g., *Friendly word* → *Friendly talk* → *Final warning*).

---

## 3. Must-Have Features (Strictly Scoped to 4)
| # | Must-Have Feature | Evidence Link (Assignment 2) |
|---|---|---|
| 1 | **Rules guide at joining** (simple English & Hindi + max 5 warnings note + "I understood" confirmation) | RK Meena [02:10], [03:10]; Chandu [03:00] |
| 2 | **Reminder in the first days** (short, respectful reminder for attending new members) | Chandu [01:25]; Rahul [02:10] |
| 3 | **Behaviour log** (2-tap logging, warning counter out of 5, respectful next step) | Rohit [01:00]; Adarsh [02:50], [03:10] |
| 4 | **Attendance of new members** (today's new members list with attendance tick) | Chandu [00:45]; Rohit [00:15]; Suresh (A1 Q4) |

**Explicitly Out of Scope (Won't Have Now):** Fee records, training/session counter, payments, sponsorship matching, supplement store, trainer booking/marketplace, in-app chat, injury tracking, CCTV integration.

---

## 4. Wireframe Screens (5 Screens from Assignment 3)
1. **Screen 1 — Add New Member:** Name, Phone, Save button.
2. **Screen 2 — Rules Guide (Member View):** Bilingual rules (English + Hindi), max 5 warnings note, "I understood" button.
3. **Screen 3 — Today's New Members:** List of new members with attendance checkboxes + first-days reminder action for attendees.
4. **Screen 4 — Log a Problem:** Pick member, pick/enter what happened, today's date, Save.
5. **Screen 5 — Member Profile:** Rules read status, attendance count, problems logged, warning counter (`X / 5`), Next Step, and Back / Forward navigation buttons (added from wireframe check feedback).

---

## 5. Tech Choice
- **Frontend:** React + Vite (mobile-first single-page web app, clean CSS).
- **Persistence:** Browser `localStorage` pre-seeded with realistic test data (no real user passwords, personal data, or API keys).
- **Hosting:** GitHub Pages (`https://vaibhavstudentaiuniversityxxx.github.io/GymApp-MVP/`) for instant mobile access.
