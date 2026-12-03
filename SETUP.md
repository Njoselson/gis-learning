# Day 0: setup (about 2½ hours)

Do this before Week 1, so Day 1 starts with maps rather than installers. Everything here is free and works on
Mac and Windows.

> [!TIP]
> **Mac and Windows differences in this plan:** where a keyboard shortcut says Ctrl, use Cmd on a Mac.
> QGIS's *Settings → Options* is under *QGIS → Preferences* on a Mac. "Terminal" means the Terminal app on a Mac
> and Command Prompt on Windows (search for "cmd"; both are already installed). On Windows, prefer Command Prompt
> over PowerShell for this plan: PowerShell's `>` saves files in an encoding QGIS reads badly.

## 1. Get the plan onto your computer (15 min)

You'll work inside a copy of this plan's folder: the course data, your journal and your QGIS projects all go in it.

1. Make a free account at github.com. If the plan's repository is private, you'll get an email inviting you to it:
   accept it.
2. Install **GitHub Desktop** (desktop.github.com, free) and sign in with that account.
3. *File → Clone repository*, pick `gis-learning` from the list (or paste the plan's GitHub address in the *URL* tab),
   and set *Local path* to a folder that isn't synced to the cloud. On many computers the Documents folder syncs to
   iCloud Drive or OneDrive, and syncing can corrupt QGIS files while they're open. Your home folder is safe: the one
   with the house icon in Finder on a Mac, or `C:\Users\<your name>` on Windows.
4. Open the new `gis-learning` folder: `data/`, `journal/`, `work/` and the rest are inside.

**At the end of each day,** type a one-line summary in GitHub Desktop (bottom left) and click *Commit to main*. Each
commit is a saved version of the whole folder that you can go back to. Downloads in `data/` and large files such as
`.tif` rasters are left out: you can download or remake them. Commits stay on your computer. If you've been invited to
the repository, *Push origin* also copies them to GitHub, where its owner can see them.

**To get fixes to the plan,** click *Fetch origin*, then *Pull origin* if it appears.

**If you'd rather not use git:** on the plan's GitHub page, click *Code → Download ZIP* and unzip it into your home
folder. Everything else works the same, but fixes won't reach you, and on Day 26 you'll save a copy of the folder
instead of committing.

## 2. QGIS (30 min)

The main tool for all six weeks.

| | Mac | Windows |
| --- | --- | --- |
| Download | <https://qgis.org/download/>, the macOS installer | <https://qgis.org/download/>, the standalone installer |
| Version | The **LTR** (long-term release). As of December 2026 that's **3.44** | Same |
| First launch | If macOS says it can't check the app, open *System Settings → Privacy & Security*, scroll down and click *Open Anyway* | If Windows warns you, click *More info*, then *Run anyway* |

Why the LTR: QGIS 4.0 came out in March 2026, but the project treats the early 4.x releases as being for early
adopters, and the course you'll follow shows 3.x screens. If the download page has since named a 4.x release as the
LTR, take that one.

Check: open QGIS, *Help → About*, and note the version in `journal/day-00.md`.

**Language:** QGIS follows your computer's language. This plan and the course use the English menus, so if QGIS opens
in French or Dutch, switch it: *Settings → Options → General*, tick *Override system locale*, choose English for the
interface and for the locale, and restart QGIS. The English locale also shows decimals with dots, which web maps need
in Week 6.

## 3. Course data (20 min)

The worked examples use the free **Spatial Thoughts** course *Introduction to QGIS* and its data package. Unlike
OpenStreetMap, the package doesn't change from day to day, so your answers can be checked exactly. (The checks in this
plan were made with the package downloaded in December 2026. The course updates it now and then, so if one of your
numbers is far off, that's one thing to rule out.)

1. Download the data package: <https://github.com/spatialthoughts/courses/releases/download/data/introduction_to_qgis.zip> (31 MB)
2. Unzip it into `data/raw/`. The zip holds a folder called `introduction_to_qgis`, so you should end up with
   `data/raw/introduction_to_qgis/significant_earthquakes_2000_2020.tsv`, `nynta2010.shp` next to it, and a
   `solutions` folder. Windows' *Extract All* adds a folder of its own: if you get
   `introduction_to_qgis\introduction_to_qgis\`, move the inner folder up one level.
3. Bookmark the course: <https://courses.spatialthoughts.com/introduction-to-qgis.html>
4. Do the course's **Configuration and Setup** section: it switches on the toolbars the course uses and installs two
   plugins, QuickMapServices and QuickOSM.

## 4. Photo metadata: ExifTool and a test export (30 min)

This checks that location data survives the trip from your camera or phone to your computer.

**Install ExifTool:**

- **Mac:** the `.pkg` installer from <https://exiftool.org/>. If macOS says it can't check the file for malware,
  open *System Settings → Privacy & Security* and click *Open Anyway*.
- **Windows:** in Command Prompt, type `winget install OliverBetz.ExifTool` (a packaged version of the same program),
  then open a new Command Prompt window. If that doesn't work, follow the "Windows Executable" steps on exiftool.org.

Check in the terminal: `exiftool -ver` prints a version number.

**Test your export path.** Take a photo with location turned on, move it to the computer the way you normally would,
then run `exiftool -GPSPosition yourphoto.jpg`. If you see coordinates, you're set. If not:

- **iPhone:** *Settings → Camera → Formats → Most Compatible* saves JPEGs, which QGIS reads more reliably than HEIC.
  AirDrop and "Export Unmodified Original" keep location; many messaging apps remove it.
- **A camera without GPS:** most camera makers' phone apps can add your phone's location over Bluetooth. Otherwise,
  record a GPX track on your phone and add locations afterwards (Week 1, Day 5 stretch).
- **Lightroom or Capture One exports:** check that the export settings don't remove location information.

## 5. Folders (5 min)

These are already in the plan's folder. Keep your files in them, so every path in the plan works:

```text
data/raw/          downloads, exactly as they came (never save outputs here)
data/processed/    files you make from them
work/week-1/ ...   one QGIS project (.qgz) per week
journal/           copy TEMPLATE.md to day-00.md, day-01.md, ...
```

## 6. Accounts and installs for later weeks (30 min)

You can do these now or when you reach them.

| When | What | Mac | Windows |
| --- | --- | --- | --- |
| Week 3 | **Datawrapper** account (free) | datawrapper.de | Same |
| Week 2 | **LibreOffice** (free), for cleaning tables | libreoffice.org | Same |
| Week 3 | **Copernicus Data Space** account (free), for satellite images | dataspace.copernicus.eu | Same |
| Week 4 | **Google Earth Pro** (free desktop app) | google.com/earth/versions/ | Same |
| Week 5 | **QField** (phone app, free) | On your phone: App Store (iPhone) or Play Store (Android) | Same |
| Week 5 | **QFieldCloud** account (free Community plan, optional): the easiest way to move a project to your phone and back | app.qfield.cloud | Same |
| Week 5 | **DuckDB** command-line tool | `brew install duckdb` if you use Homebrew; otherwise the download on duckdb.org | `winget install DuckDB.cli` in Command Prompt, or the download on duckdb.org |
| Week 5 | **Miniforge** (free Python distribution) + JupyterLab | Installer from github.com/conda-forge/miniforge (Apple Silicon or Intel) | Installer from the same page; afterwards use the "Miniforge Prompt" app |
| Week 6 | **Netlify** account (free), for publishing pages | app.netlify.com/drop | Same |
| Any time | **Anki** (free flashcards, optional) | apps.ankiweb.net | Same |

## 7. Free AI helpers (15 min)

The plan uses free AI plans only: you never need a credit card. What each tool is for, and the rules for using AI
without skipping the learning, are in [learning with free AI](reference/learning-with-ai.md).

- **A free AI chat account** for explanations: Claude (claude.ai), ChatGPT or Gemini. The Python course in Week 5
  recommends Claude's free plan.
- **VS Code** (code.visualstudio.com, free) with **GitHub Copilot Free**: in VS Code's Copilot panel, sign in with
  the GitHub account from section 1; accounts without a paid plan get Copilot Free. You'll use its agent mode in Weeks 5 and 6, so
  save the limited monthly allowance for then.
- **Later, if you need them:** Google Antigravity's free Individual plan, or OpenAI Codex with a free ChatGPT account,
  when Copilot's allowance runs out; Google Colab's Learn Mode for Python practice.

If a tool asks for payment details, stop: nothing in this plan needs them.

## Day 0 checklist

- [ ] The plan's folder on your computer (cloned with GitHub Desktop, or unzipped), outside any cloud-synced folder
- [ ] QGIS opens; version noted; menus in English
- [ ] Course data unzipped, with `data/raw/introduction_to_qgis/significant_earthquakes_2000_2020.tsv` where it should be
- [ ] The course's Configuration and Setup done (toolbars, QuickMapServices, QuickOSM)
- [ ] `exiftool -ver` works, and a test photo shows coordinates with `exiftool -GPSPosition`
- [ ] Datawrapper and Copernicus accounts made (or noted for later)
- [ ] Read [learning with free AI](reference/learning-with-ai.md); free AI chat account made; VS Code signed in with GitHub
- [ ] `journal/day-00.md` written: what you already know about maps, and what you want to be able to make
