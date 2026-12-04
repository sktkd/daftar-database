# Inner World

A private digital space: 3D mind map, tasks, habits, thoughts, diary, second brain, memories, health, money, and a local AI that reads your records.

## Do these in order. Stop after any step; it still works.

### 1. Put it online (10 minutes)
1. Create a GitHub repository, for example `inner-world`.
2. Upload every file in this folder.
3. Settings > Pages > Deploy from a branch > `main` / root.
4. Open `https://YOURNAME.github.io/inner-world/`.
5. iPhone / iPad: Safari > Share > Add to Home Screen. Mac Safari: File > Add to Dock.

The repository holds only code. **Never upload a backup, an Excel export, or your secret phrase to it.**

### 2. Sync devices with Google Sheets (15 minutes)
1. Make a new Google Sheet. Extensions > Apps Script. Paste `google-sheets/Code.gs`.
2. Change `SECRET` to a long private phrase. Do this in Apps Script only, not in GitHub.
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
4. In the app: Settings > Google Sheets. Paste the web app link and your phrase.

"Anyone" means anyone with the link can call the script; the phrase is what protects your data. Keep both private.
Excel: Settings > Export Excel gives one tab per kind of record.
After changing Code.gs, use Deploy > Manage deployments > Edit > New version.

### 3. Local AI on your MacBook (20 minutes)
1. Install Ollama from ollama.com, then in Terminal pull a small model: `ollama pull llama3.2`
2. Allow your page, then quit and reopen Ollama:
   `launchctl setenv OLLAMA_ORIGINS "https://YOURNAME.github.io"`
   (This resets after a restart of the Mac.)
3. Open the app in **Chrome** on the Mac (Safari blocks an https page from calling http://localhost).
4. Settings > Local AI > Find my models > Save.

### 4. Use that AI from iPhone and iPad
Your phone cannot see the Mac's `localhost`. Use Tailscale (a private network between your own devices):
1. Install Tailscale on all three, same account.
2. On the Mac: `tailscale serve --bg http://localhost:11434`
3. Put the `https://....ts.net` address it prints into Settings > Local AI on each device.
4. If you get error 403, Ollama is rejecting the forwarded host name. `launchctl setenv OLLAMA_HOST "0.0.0.0"` and restart Ollama usually fixes it, but that also exposes Ollama to your current Wi-Fi, so only do it on a network you trust.

Do not use `tailscale funnel`: that makes it public. The Mac must be awake.

### 5. Smartwatch (later)
Add a tab named `watch` to the Sheet with headers `date, sleep, water, steps, screen, heart, weight, energy`.
Build an iPhone Shortcut that reads Health samples and appends one row per day (the Google Sheets side can be a second small script or a Google Form). A manual entry in the app wins over the watch row for the same day.

## Limits of version 1
- Data lives in the browser until sync is set up. Download a backup weekly.
- No app lock yet. Anyone with your unlocked device can read it.
- The AI picks records by keyword and recency; it does not read everything at once.
- No photos or voice yet.
- This is a personal tracker, not medical care.
