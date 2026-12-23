# Praat · Dutch practice

## Publish for free with GitHub Pages

1. Unzip the download. Create a free account at https://github.com if necessary.
2. Create a public repository named praat. Choose “uploading an existing file” or Add file → Upload files.
3. Upload the files inside the extracted folder together. Make sure index.html sits at the repository root. Commit the changes to main.
4. Open Settings → Pages. Under Build and deployment choose Deploy from a branch, select main and / (root), then Save.
5. Wait a few minutes. Open the published HTTPS address shown in Pages, usually https://YOUR-USERNAME.github.io/praat/.

The repository and site are public. Keep personal questions out of the uploaded files. For isolation, use an account where you trust all sites on the same github.io hostname, since browser storage is shared by origin.

## Install on your iPhone

Open the published link in Safari. Tap Share (sometimes under More), then Add to Home Screen. If missing, use Edit Actions to add it. Enable Open as Web App if offered, then tap Add. Launch Praat from its icon while online and let it load before going offline. Opening index.html directly from Files won't install the app.

## Add your own list after installation

Open My questions from the Home Screen app. Replace the sample text, then tap Save list. For example,

    [Daily life]
    Hoe laat sta je op?
    Wat eet je vandaag?

    [Travel]
    Waar is de bushalte?

One question per line. Headings are optional. Lines before a heading go into General. Identical questions within a category appear once. Editing the list keeps learned marks for unchanged category and question pairs. Restart goes back to the first question and preserves marks. Tap Learned to undo a mark.

Keep a copy of your list in Notes. Progress and edits stay in local browser storage. Safari and the installed app can have separate storage. Removing the app, clearing site data or device storage cleanup can erase progress. There is no account or sync.

## Speech and offline use

Tap Listen and then Replay as often as needed. The app requests nl-NL through browser speech synthesis and prefers an installed Dutch voice. Available voices, network use and pronunciation depend on iOS. For offline speech, download a Netherlands Dutch voice in Settings → Accessibility → Read & Speak (or Spoken Content) → Voices → Dutch, then test in airplane mode. Check media volume and Silent Mode if audio is quiet.

## Maintenance

No build step, backend, database, external scripts or API key. To update the published app, increment the cache version in sw.js and upload the changed files. Close all open copies and reopen online to activate the update.
