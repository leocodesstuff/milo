# Milo

A personal dashboard that runs in the browser: tasks, calendar, habits, duties, projects, plans, the store board, money, finals. No server, no build step. The page is a window; a Google Sheet holds the data.

Live: https://leocodesstuff.github.io/milo/

## The shape of it

Two pieces, and the split matters:

- **The Sheet is the store.** Everything you see comes from tabs in one Google Sheet. That Sheet is the only place the data really lives.
- **The page is a window on it.** It reads the tabs, shows them, and sends your changes back. If the page were deleted tomorrow the data would be untouched.

The Sheet is shared as "anyone with the link can view". It is never published to the web, and only the owner can write to it.

## What is in it

| Section | What it does |
| --- | --- |
| Overview | The day at a glance: what is committed for today, what is on today, and anything else due. |
| Inbox | Lines you send the assistant from the app. You write the message, the reply comes back here. |
| Calendar | Month grid and the day's plan, read from the Calendar tab. |
| Tasks | The list. Areas, priorities, due dates, a next step and an estimate per task. Waiting and parked are states, not separate lists. |
| Projects | Bigger things broken into steps, with progress. |
| Habits | The last seven days as a grid, a weekly count first and the streak second, with allowed misses per week. |
| Duties | Things that come back around, with a repeat interval and the next date worked out. |
| Plans | Goals for the week, the month and the year, with milestones. |
| INTL | Two sub-tabs. Board: the store launch board and a what-if calculator for price, cost and batch size. Media: a post log with views, likes, comments, saves and watch-through per post, and the totals on top. |
| Finances | Weekly budget, this week's spend, an eight-week chart, spending by category. |
| Finals | Papers with date, room, topics and the mark still needed. |
| Review | The Sunday pass: do, push, or kill. |
| Settings | Name, currency, weekly budget, the Apps Script link, and the theme. |

A pomodoro runs from the bar at the top: 25 minutes of focus, then a 5 minute break, counted per day. It is separate from a work session, and it stays on this device.

On a phone the menu becomes a bottom bar. `Ctrl K` (or `Cmd K`) opens quick jump. Every section has a link too: `#tasks`, `#calendar`, `#finances` and so on.

## Where the data lives

The Sheet has a tab per section. The page reads each tab as CSV (`export?format=csv&gid=…`) and maps columns by their header, so a tab can gain a column without breaking.

| Tab | Feeds |
| --- | --- |
| Settings | name, currency, weekly budget, reward |
| Tasks | the task list, including next step, estimate, waiting, parked |
| Habits | habits and their log |
| Projects | projects and their steps |
| Duties | repeating duties |
| Plans | goals and milestones |
| INTL | store board |
| Inbox | messages and replies |
| Calendar | events |
| Finances | spending |
| Sessions | work sessions and their checkpoints |
| Finals | papers, rooms, topics, marks |
| Media | the post log: views, likes, comments, saves, watch-through |

Reading is public. Writing is not: the page posts changes to a small Apps Script web app attached to the Sheet, which is the only thing allowed to write. Changes made while the script cannot be reached are queued in the browser and sent when it answers. The Settings screen shows which version of the script is answering.

The theme and a few interface choices are kept in the browser's local storage, not in the Sheet.

## Themes

Five, switched from Settings, Theme. Each is a block of CSS variables plus a handful of surface rules, so nothing is a recolour of another.

- **Graphite**: the original. Warm graphite, cocoa accent.
- **Sage**: grey page, sage green accent, birch text. Quiet.
- **Jarvis**: near-black glass, ice-blue hairlines, monospace readouts, cyan glow.
- **Ultron**: the Jarvis machine turned neon red, ember second accent, amber for warnings.
- **TARDIS**: deep console blue, roundel walls, two counter-rotating dial rings behind the page. The rings stop for anyone whose system asks for reduced motion.
- **Snicket**: the only light one. Aged paper, dark ink, red string, typewriter labels, red pins holding the sections down, and the eye in place of the mark.

`diamond` is the default: it is the app icon turned into a theme (the `#191A1C` tile, one white diamond, white and grey only), and it is what a visitor with no saved theme gets. Adding a theme is one line in `THEMES` in `app.js` (name, status-bar colour, three strip colours) plus its CSS block. The tiles in Settings are generated from that list, so the section grows on its own, and the browser tab icon is drawn from the same three colours, so it follows the theme you pick.

The home-screen icon is fixed at install time by the browser. A page cannot change it afterwards, so the one it installs with is the one it keeps.

## Offline

If the browser is offline, or the Sheet cannot be read, the app goes read-only: adding, editing, ticking, deleting and starting a session are disabled, and one line says so. Anything already typed stays typed. It comes back by itself when the connection does.

## Install it

Open the live link in Chrome on a phone, then menu, then **Add to Home screen**. It runs full screen with its own icon. A service worker is registered only so Chrome offers that; it caches nothing, so a reload always gets the current files.

## How it ships

There are no clicks in GitHub for a normal update.

1. The files live in a shared Drive folder.
2. `milo-apps-script.gs`, running inside the Sheet, holds a GitHub token in Script Properties.
3. A time-driven trigger calls `deployCheck()` every five minutes. It walks the Drive folder, compares each file's modified time with the last deploy, and pushes whatever changed to the repo through the GitHub contents API. The page can also ask for a deploy in its own request.
4. GitHub Pages serves the result. Each deploy is logged in the Sheet's **Deploys** tab, with what went and what failed.

So: edit a file in the Drive folder, wait up to five minutes, reload the app. Anything ending `.gs` and any Google-native file is skipped, which is why the script itself never ships.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. Sets the theme before the first paint so there is no flash. |
| `app.js` | Everything the app does: reading the Sheet, rendering, the write queue. |
| `styles.css` | Layout and every theme, including `diamond`. |
| `manifest.json` | Name, icons, colours for the installed app. |
| `sw.js` | Minimal service worker, network only. |
| `milo-apps-script.gs` | Lives in the Sheet, not on the site. Reads and writes the tabs, deploys the folder. |
| `icon-*.png` | App icons. |

## Running it locally

Serve the folder over HTTP (`python3 -m http.server` in this directory, then open `localhost:8000`). Opening `index.html` straight off disk works for the interface, but the Sheet read is blocked from a `file://` page, so it will sit in read-only.
