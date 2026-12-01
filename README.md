<p align="center"><img src="logo.png" width="120" alt="Nota bene logo"></p>

# Nota bene

A personal project manager that runs on your own computer. Message boards, to-do lists, kanban boards, docs & files and a calendar, all in one place. Your data never leaves your machine.

## Getting started (Windows)

You only need to do steps 1–4 once.

1. **Install Node.js.** Go to <https://nodejs.org>, download the **LTS** version, and run the installer with the default options. Nota bene uses it in the background. You don't have to open it.
2. **Download Nota bene.** On this page, click the green **Code** button, then **Download ZIP**.
3. **Unblock and unzip it.**
   - Right-click the downloaded `NotaBene-main.zip`, choose **Properties**, tick **Unblock** at the bottom (if it's there), and click **OK**. This stops Windows warning you about every file.
   - Right-click the zip, choose **Extract All…**, and extract it somewhere permanent, for example `Documents\Nota bene`. Don't run it from inside the zip or from Downloads, because this folder is where your data will be saved.
4. **Make a Desktop shortcut.** In the extracted folder, double-click **`Create Desktop shortcut.vbs`**. A **Nota bene** shortcut with the logo appears on your Desktop.
5. **Open Nota bene.** Double-click the Desktop shortcut. The first time, it asks your name and shows a short welcome project.

> If Windows shows "Windows protected your PC", click **More info → Run anyway**. This happens with scripts downloaded from the internet.
> If Node.js isn't installed, Nota bene tells you and offers to open the download page.

### Other systems (macOS / Linux)
Install Node.js, download the code, then in the folder run `node server.js` and open <http://localhost:4141> in your browser.

## Your data
- Everything is saved in a **`data` folder inside the Nota bene folder**. It's created the first time you open the app, and each person who installs Nota bene gets their own.
- Nothing is sent over the internet. The app only listens on your own computer (`127.0.0.1:4141`).
- You can open the data folder, export a backup, or import one from **Settings** (the gear icon, top right).

| Path | What |
|---|---|
| `data/state.json` | All projects, tools, messages, to-dos, lists, cards, events and doc text |
| `data/files/<project>/` | Uploaded files and images, as normal files |
| `data/docs/<project>/` | A `.md` copy of every doc, updated automatically (edit docs in the app; edits to these copies aren't read back) |
| `data/backups/` | One dated copy of `state.json` per day, last 30 kept |

Don't move or rename files inside `data/files` by hand. The app keeps track of them by path.

**Updating to a newer version:** download the new ZIP, then copy your old `data` folder into the new Nota bene folder (or extract the new files over the old folder).

## What's inside

| Tool | What it's for |
|---|---|
| Message Board | Posts and announcements (Markdown: headings, **bold**, lists, `>` quotes, links) |
| To-dos | A checklist with due dates and notes. Completed items stay visible |
| List | A simple list for ideas, links and notes. Drag to reorder |
| Card Table | A kanban-style board. Drag cards between columns. Cards have tags, due dates, colours and notes. Mark a column with ✓ so its cards count as done |
| Docs & Files | Write docs and store files and images |
| Schedule | A calendar of events, plus every to-do and card due date in the project |

- **Dashboard:** the home page shows totals, your projects (star ☆ the important ones, and sort by Priority, Recent, A–Z or Newest), and a notifications panel.
- Add as many tools to a project as you like with **＋ Add a tool**, and drag the tiles to rearrange them.
- Any web address you type (`https://…` or `www.…`) becomes a clickable link.
- **Settings:** your name, Light / Dark / System theme (also the sun/moon button in the top bar), notifications, and backups.
- **Notifications:** the bell and the dashboard show what's overdue, due today, and coming up in the next 3 days. While Nota bene is open it can also show desktop reminders: a morning summary from 8am, and a heads-up 15 minutes before timed events. You can turn them on or off in Settings.

## Good to know
- Closing the window leaves a tiny background process running so Nota bene reopens instantly. To stop it, end **Node.js JavaScript Runtime** in Task Manager, or restart the PC.
- If you move the Nota bene folder, run `Create Desktop shortcut.vbs` again.

## License and credits
Nota bene was created by **Matthew Jackson** together with **Claude** (Anthropic). It's free for personal use, but it may not be sold, copied or redistributed. See [LICENSE](LICENSE). To share it, share a link to this repository.

The [Work Sans](https://fonts.google.com/specimen/Work+Sans) font in `fonts/` is licensed separately under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
