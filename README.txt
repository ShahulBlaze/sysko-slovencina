Sysko's Slovenčina
==================

A Duolingo-style Slovak course built from the textbook
Krížom-krážom: Slovenčina A1 (Lessons 1-10). English interface.

This repository makes two things:
1. The website (GitHub Pages): index.html, course.js, fonts.css, sw.js,
   manifest.json and the icons in the main folder.
2. The Android app (Sysko.apk): built automatically by GitHub from the
   android folder every time you change the repository.

The Android app uses the phone's own Slovak voice for reading words aloud
and the phone's own speech recognition for the speaking exercises, and it
works offline (speech recognition may need internet).

Upload to GitHub (from a computer)
----------------------------------
1. Unzip this file.
2. Open your repository on github.com > "Add file" > "Upload files".
3. Open the unzipped "sysko-slovencina" folder and select EVERYTHING in it,
   including the "android" folder and the ".github" folder, and drag it
   into the upload box. Files with the same name replace the old ones.
4. Click "Commit changes".

Can't see the .github folder? It is hidden on Mac (press Cmd + Shift + .
in Finder to show it). Or create it by hand: "Add file" > "Create new
file", name it  .github/workflows/build-android.yml  and paste in the
contents of that file.

Get the app on your phone
-------------------------
1. On github.com open your repository's "Actions" tab. "Build Android app"
   runs by itself after you commit; it takes about 5 minutes. Wait for the
   green tick.
2. On your phone, open your repository's "Releases" page
   (github.com/<your-name>/<your-repo>/releases) and tap Sysko.apk under
   the newest release.
3. Open the downloaded file. If Android asks, allow your browser to
   "install unknown apps", then tap Install. If Play Protect warns about an
   unknown app, choose "Install anyway" (it is your own app).
4. The first speaking exercise asks for microphone permission. Allow it.

Updating later
--------------
Upload the changed files again. GitHub builds a new Sysko.apk; install it
over the old one and your progress stays.

If words sound wrong
--------------------
In the app open Settings (gear icon). If no Slovak voice is installed,
tap "Install Slovak voice", choose Slovak and download it. You can also
pick between Slovak voices there and make the speech slower.

Note on the signing key
-----------------------
android/app/sysko.keystore signs the app so every new build can update
the installed one. It is fine for a personal app; don't reuse it for an
app you publish on Google Play.
