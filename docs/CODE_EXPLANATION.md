# Plain-Language Code Explanation

Use this guide to answer *"what does this part do?"* during your assignment review.

---

- **`index.html`**: The single HTML page that loads the app in the browser and sets the mobile viewport and page title.
- **`vite.config.js`**: Configures Vite (the build tool) and sets `base: '/GymApp-MVP/'` so all links and assets work properly when hosted on GitHub Pages.
- **`src/main.jsx`**: The entry point that mounts the React `App` component into the page.
- **`src/index.css`**: Mobile-first styling (max width 540 px, sticky header, fixed bottom navigation bar, cards, badges, and buttons) so it feels like a phone app.
- **`src/data/store.js`**:
  - Holds the sample test members (`Rohan Sharma`, `Aman Verma`, `Karan Patel`), the 4 bilingual gym rules (`GYM_RULES`), and the 5 quick problem options (`ISSUE_PRESETS`).
  - `getNextStep(warningCount)` decides the respectful next action based on how many warnings (`0` to `5+`) a member has.
  - `loadMembers()`, `saveMembers()`, and `resetDemoData()` save and load data in the browser's `localStorage` so changes persist across refreshes without needing a backend server.
- **`src/App.jsx`**: The main container that holds the list of members, tracks which screen (`Add`, `Rules`, `Today`, `Log Issue`, `Profile`) and which member is currently selected, and passes update functions down to each screen.
- **`src/screens/AddMemberScreen.jsx` (Screen 1)**: A simple form with Name and Phone inputs. When saved, it creates a new member marked as present today and opens their Rules Guide.
- **`src/screens/RulesGuideScreen.jsx` (Screen 2)**: Displays the 4 rules in English and Hindi plus the "Maximum 5 warnings, then action will be taken" notice. Tapping **"I understood"** marks `rulesAccepted = true` for that member.
- **`src/screens/TodayMembersScreen.jsx` (Screen 3)**: Lists all new members with a **"Came today"** checkbox. For members who came today, it shows a **"Send Friendly Reminder"** button that marks them as reminded and copies a polite bilingual message to the clipboard.
- **`src/screens/LogProblemScreen.jsx` (Screen 4)**: Lets the trainer pick a member, tap a preset equipment issue (or type a note), and save it with today's date in two taps, then jumps straight to that member's profile.
- **`src/screens/MemberProfileScreen.jsx` (Screen 5)**: Displays the member's rules status, attendance count, warning counter (`X / 5`), the recommended **Next Step**, their full incident list, and **Back / Forward** buttons to switch between members.
