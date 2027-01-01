# life

A small dashboard app that lives on your own GitHub. Nine sections in a side menu: Overview, Calendar, Tasks, Projects, Habits, Duties, Plans, INTL, Finances. It runs in the browser, keeps your entries in that browser, and needs no server.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. Open it and the app runs. |
| `styles.css` | All the colours and layout. |
| `app.js` | Everything the app does. |
| `data.json` | Starting sample rows. Nothing personal goes in here. |
| `README.md` | This file. |

Open `index.html` on your computer and it works straight away. The first time it shows the sample rows (the same ones that are in `data.json`). After that it remembers your own data in the browser.

## Put it on GitHub Pages

1. Go to github.com, click **New repository**.
2. Name it `life`, choose **Public**, click **Create repository**. It must be public for free Pages.
3. On the empty repo page click **uploading an existing file**.
4. Drag in all five files from this folder. Drag the files, not the folder.
5. Click **Commit changes**.
6. Go to **Settings**, then **Pages** on the left.
7. Under **Source** pick **Deploy from a branch**. Branch: `main`. Folder: `/ (root)`. Click **Save**.
8. Wait a minute or two, then reload the page. GitHub shows your link:
   `https://<your-username>.github.io/life/`

## Put it on your phone

1. Open that link in Chrome on your phone.
2. Menu (three dots), then **Add to Home screen**.
3. Open it from the home screen. It fills the screen like an app.

On a phone the menu collapses into the ☰ button in the top bar.

## Where your data lives

Your entries are saved in the browser's localStorage. That means:

- They stay on the device you typed them on. The phone and the laptop each keep their own.
- Nothing is uploaded anywhere. The repo stays empty of personal data, which is why it is safe to keep it public.
- Clearing the browser's site data wipes the entries. **Export my data** in the sidebar downloads a JSON backup. Do that now and then.

**Load data file** in the sidebar reads a `.json` file and merges it into what you already have. Rows with the same id are updated, new rows are added, and your own rows stay. That is how new content from me gets in without touching what you typed.

## How an update reaches you

I cannot push to your repo, so updates arrive as files you drop in.

1. Open the file on GitHub (for example `app.js`).
2. Click the pencil icon.
3. Select everything, delete it, paste the new version, click **Commit changes**.
4. On your phone, pull down to reload the page. If it looks stale, close the tab and open it again.

When an update comes with new rows for `data.json`, replace that file the same way, then open the app, go to **Load data file**, and pick the new `data.json`. The new rows appear next to yours.

## What each section does

- **Overview**: the day at a glance. Today's events, tasks that are due or coming up, habits you can tick from here, and how much of the week's budget is gone.
- **Calendar**: a month grid. Tap any day to see it in the panel on the right and add an event with a start and end time.
- **Tasks**: add a task with a due date, area and priority. Tick it off, filter by area or by done. The bar at the top tracks how much of the list is finished.
- **Projects**: bigger things with steps inside. Each step ticks off and the card shows progress. Tasks can point at a project.
- **Habits**: the last seven days as a grid. Tap a square to tick it. Streaks and the weekly count are worked out for you.
- **Duties**: things that come back around. Set how often, press Done when you do it, and it works out the next date.
- **Plans**: goals sorted into this week, this month, this year. Each goal holds milestones you tick off.
- **INTL**: the store launch board. Cards move left and right between To do, Doing and Done. Below it is a what-if calculator for price, cost and batch size.
- **Finances**: weekly budget, this week's spend, an eight-week bar chart, spending by category, and the list you add to.

Each section has its own link too: add `#calendar`, `#tasks`, `#intl` and so on to the address.

`Ctrl K` (or `Cmd K`) opens the quick jump box. Type a section name to jump, or type anything and press Enter to add it as a task for today.

## Three things to decide before the real build

1. **One device or several?** Right now each browser keeps its own copy. If you want the phone and the laptop to share one list, the app needs a small sync account. That is the biggest fork in the road.
2. **How much detail in INTL?** It can stay a simple board, or it can hold the real numbers: designs live, samples, cost per piece, units sold, and what is still open from the launch plan.
3. **What happens to the other tools?** If this becomes the place you look every morning, the calendar reminders, the deadline list and the budget check can all read from it instead of living in three places. Worth deciding before it fills up.
