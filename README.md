<p align="center"><img src="logo.png" width="120" alt="Nota bene logo"></p>

# Nota bene

A personal project manager that runs on your own Windows computer: message boards, to-do lists, kanban boards, docs & files, a calendar and code snippets. Your data stays on your machine.

---

## How to install it on Windows

**You don't need Git, and you don't need to clone anything.** You download one ZIP file, unzip it, and double-click a file. It takes about 5 minutes the first time.

### Step 1: Install Node.js (one time only)
Nota bene needs a free program called Node.js running quietly in the background.
1. Go to **<https://nodejs.org>**.
2. Click the big **LTS** download button.
3. Run the downloaded installer and click **Next** through it, keeping all the default options.

You never have to open Node.js yourself.

### Step 2: Download Nota bene
1. At the top of this GitHub page, click the green **`<> Code`** button.
2. Click **Download ZIP**. A file called **`NotaBene-main.zip`** downloads to your Downloads folder.

### Step 3: Unzip it to a permanent place
1. In your Downloads folder, **right-click `NotaBene-main.zip` → Properties**. If there's an **Unblock** tick-box at the bottom, tick it, then click **OK**. This stops Windows from warning you about every file.
2. **Right-click `NotaBene-main.zip` → Extract All…**
3. Click **Browse…** and choose a permanent place, for example your **Documents** folder, then click **Extract**.
   You'll get a folder called **`NotaBene-main`**. You can rename it to **Nota bene** if you like.

> Keep this folder somewhere permanent. Nota bene saves all your projects inside it, in a `data` folder.

### Step 4: Create the Desktop shortcut (one time only)
Open the folder you just extracted and **double-click `Create Desktop shortcut.vbs`**.
A message confirms it worked, and a **Nota bene** shortcut with the yellow book icon appears on your Desktop.

### Step 5: Open Nota bene
**Double-click the Nota bene shortcut on your Desktop.** The app opens in its own window.
The first time, it asks your name and shows a short welcome project you can delete later.

From now on, **that Desktop shortcut is all you need** to open Nota bene.

### If something goes wrong
| What you see | What to do |
|---|---|
| "Windows protected your PC" | Click **More info → Run anyway**. Windows shows this for scripts downloaded from the internet. |
| "Nota bene needs Node.js…" | Node.js isn't installed yet. Click **Yes**, install the LTS version (Step 1), then open Nota bene again. |
| Nothing happens when you double-click | Wait a few seconds and try again. If it still doesn't open, restart the PC and try once more. |
| The shortcut stopped working after moving the folder | Double-click `Create Desktop shortcut.vbs` again inside the folder's new location. |

### What's in the folder
| File | What it is |
|---|---|
| **`Create Desktop shortcut.vbs`** | Run once to put a Nota bene shortcut on your Desktop |
| **`Nota bene.vbs`** | Opens Nota bene (this is what the shortcut runs; you can double-click it directly too) |
| `index.html`, `server.js` | The app itself. Don't open these directly |
| `data\` | Your projects and files. Created automatically the first time you open the app |
| `fonts\`, `logo.png`, `nota-bene.ico` | Font, logo and icon |

---

## Your data
- **Everyone who installs Nota bene starts fresh.** Nothing from anyone else's computer is included, no projects, files or settings. Your data is created inside *your* Nota bene folder the first time you open it.
- Nothing is sent over the internet. Nota bene only runs on your own computer.
- In **Settings** (the gear icon, top right) you can open your data folder, and export or import a backup.

| Inside `data\` | What |
|---|---|
| `state.json` | All projects, to-dos, lists, cards, events and docs |
| `files\<project>\` | Uploaded files and images, as normal files |
| `docs\<project>\` | A `.md` copy of every doc, updated automatically |
| `backups\` | A dated copy of `state.json` each day, the last 30 kept |

**Updating to a newer version:** download the new ZIP and extract it, then copy your old `data` folder into the new folder.

---

## What you can do
- **Projects page:** all your projects as cards. Star ☆ the important ones and sort by Priority, Recent, A–Z or Newest. Notifications show on the right.
- **Tools:** each project is built from tools you add with **＋ Add a tool**:

| Tool | What it's for |
|---|---|
| Message Board | Posts and announcements (supports **bold**, lists, `>` quotes and links) |
| To-dos | A checklist with due dates and notes. Completed items stay visible |
| List | A simple list for ideas, links and notes. Drag to reorder |
| Card Table | A kanban-style board. Drag cards between columns; cards have tags, due dates, colours and notes |
| Docs & Files | Write docs and store files and images |
| Schedule | A calendar of events, plus every to-do and card due date in the project |
| Code Snippets | Paste in code and keep it exactly as it was (indentation, tabs and blank lines preserved), with line numbers, a language label, search, and a one-click **Copy** button |

- **Links:** any web address you type (`https://…` or `www.…`) becomes clickable.

## Settings, appearance and notifications
- **Settings** (gear icon) has your name, Light / Dark / System theme, notifications and backups. The sun/moon button in the top bar switches theme quickly.
- **Notifications** (the bell, and the panel on the Projects page) show what's overdue, due today and coming up in the next 3 days. Turn them on or off in Settings.
- While Nota bene is open it can show **desktop reminders**: a morning summary from 8am, and a heads-up 15 minutes before timed events. Allow pop-ups in Settings.

## Good to know
- Closing the window leaves a tiny background process running so Nota bene reopens instantly. To stop it, end **Node.js JavaScript Runtime** in Task Manager, or restart the PC.
- On macOS or Linux: install Node.js, download the ZIP, then in the folder run `node server.js` and open <http://localhost:4141>.

## License and credits
Nota bene was created by **Matthew Jackson** together with **Claude** (Anthropic). It's free for personal use, but it may not be sold, copied or redistributed. See [LICENSE](LICENSE). To share it, send people a link to this page.

The [Work Sans](https://fonts.google.com/specimen/Work+Sans) font in `fonts/` is licensed separately under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
