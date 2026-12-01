<p align="center"><img src="logo.png" width="120" alt="Nota bene logo"></p>

# Nota bene

A personal project manager that runs on your own machine. Each project is a board of **tools** you add yourself:

| Tool | What it's for |
|---|---|
| Message Board | Posts and announcements (Markdown: headings, **bold**, lists, `>` quotes, links) |
| To-dos | A checklist with due dates and notes. Completed items stay visible |
| List | A simple list for ideas, links and notes. Drag to reorder |
| Card Table | A kanban-style board. Drag cards between columns. Cards have tags, due dates, colours and notes. Mark a column with ✓ so its cards count as done |
| Docs & Files | Write docs and store files and images |
| Schedule | A calendar of events, plus every to-do and card due date in the project |

Add as many of each as you like with **＋ Add a tool**, and drag tiles to rearrange them.
Any web address you type (`https://…` or `www.…`) becomes a clickable link that opens in your browser.

## Settings, appearance and notifications
- **Settings** (gear icon, top right) has your name, theme (Light / Dark / System), notifications, the data folder, and backup export/import.
- The sun/moon button in the top bar quickly switches light and dark mode.
- The bell shows what's overdue, due today, and coming up in the next 3 days, across all projects. Notifications can be turned on or off in Settings.
- While Nota bene is open, it can show desktop reminders: one summary each morning (from 8am), and a heads-up 15 minutes before timed events. Allow pop-ups in Settings. No reminders arrive while the app window is closed.

## Running it
Requires [Node.js](https://nodejs.org/) (no other dependencies).

- **Windows:** double-click `Nota bene.vbs` (or a Desktop shortcut to it). It starts a small local server in the background and opens the app in its own window.
- **Any OS:** run `node server.js` and open http://localhost:4141.

The server only listens on `127.0.0.1`, so it is not reachable from other machines.

## Where your data lives
Everything is saved in a `data` folder next to `server.js`. It's created on first run and is **not** part of this repository.

| Path | What |
|---|---|
| `data/state.json` | All projects, tools, messages, to-dos, lists, cards, events and doc text |
| `data/files/<project>/` | Uploaded files and images, as normal files |
| `data/docs/<project>/` | A `.md` copy of every doc, updated automatically. Edit docs in the app, because edits to these copies aren't read back |
| `data/backups/` | One dated copy of `state.json` per day, last 30 kept |
| `data/server.log` | Server log, for troubleshooting |

Don't move or rename files inside `data/files` by hand. The app keeps track of them by path.

## Moving or stopping it
- To move it, move this whole folder, then point the Desktop shortcut at `Nota bene.vbs` in the new place.
- The server keeps running quietly after you close the window, so reopening is instant. To stop it, end the `node.exe` process in Task Manager, or restart the PC.
- After changing `server.js`, stop the server and reopen. After changing `index.html`, press Ctrl+R in the app window.

## Credits
- Font: [Work Sans](https://fonts.google.com/specimen/Work+Sans), bundled in `fonts/`, licensed under the SIL Open Font License 1.1.
- Built by Matthew Jackson with Claude.
