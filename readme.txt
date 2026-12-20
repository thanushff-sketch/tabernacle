TABERNACLE STUDY WEBSITE — DEPLOY & EDIT GUIDE
==============================================

WHAT'S IN THIS FOLDER
---------------------
index.html    Your original site, unchanged except 3 script tags added at the
              very bottom (just before </body>). Nothing existing was removed.
details.js    Full study notes for Topics 1–40 (Parts 1–7).
details2.js   Full study notes for Topics 41–80 (Parts 8–15).
enhance.js    All the new features: History tab, click-a-word glossary,
              verse text on hovering references, floating Back button,
              and the photo system.
images/       26 realistic photos — a full-size replica of the Tabernacle in
              Timna Park, Israel, classic paintings (MET, British Museum
              collections), a real Mount Sinai photo, the High Priest's
              garments and breastplate, Solomon's Temple and more.
              All from Wikimedia Commons (public domain / CC — safe to use).
README.txt    This file.

HOW TO UPLOAD TO NETLIFY (drag & drop)
---------------------------------------
1. Unzip this folder anywhere on your computer.
2. Open https://app.netlify.com → click your site (tabernacle-study.netlify.app).
3. Click the "Deploys" tab.
4. Drag the WHOLE unzipped folder onto the deploy area
   (the folder containing index.html — NOT the zip).
5. Wait 20–40 seconds for "Published".
6. Open the site and press Ctrl+F5 (hard refresh) to clear the old cached version.

Alternative: keep the zip and drag the ZIP file onto the same Deploys area —
Netlify accepts zips too.

HOW TO CHECK IT WORKED
----------------------
- Top nav now has a "History" button (చరిత్ర in Telugu mode):
  Israel → Egypt → 430 years → Moses → the 10 plagues → Passover & Red Sea →
  the God–Moses conversation at Sinai where the design was given → built and
  filled with glory → the comparison line (Eden → Jesus → heaven → torn veil
  → believer → church → Rev 21:3).
- Any topic page (e.g. Part 3 → Bronze Altar): the 8 study sections are now
  filled in — no more "Detailing is being written".
- Difficult words (tabernacle, atonement, mercy seat, cherubim, ephod, laver,
  scapegoat, cubit...) have a dotted gold underline — click for a 1–2 sentence
  meaning in English AND Telugu.
- Hover (or tap) any Bible reference — e.g. "Ex 25:8" — to read the verse
  (KJV + Telugu for key verses). Click the popup to open BibleGateway.
- A gold "← Back" button floats bottom-left on topic/part/History pages and
  returns to the real previous page (browser history back).
- Every topic has a realistic photo relevant to it.

WHAT WAS *NOT* CHANGED
----------------------
- The 3D Tabernacle, the plan, the camp diagram, the roadmap, the search, the
  language toggle, the notes feature, "mark as studied" — all exactly as before.
- If you ever want to undo the additions: delete the 3 script tags at the
  bottom of index.html and remove details.js / details2.js / enhance.js /
  images/. The original site returns to how it was.

EDITING THE CONTENT
--------------------
- To edit a topic's notes: open details.js or details2.js, find the topic
  number (e.g. 11:{ for the Bronze Altar), and edit the text inside quotes.
  Keep the HTML tags (<p>, <b>) as they are.
- To change a photo: replace the file in images/ keeping the same name,
  or edit the topic's entry at the top of enhance.js (PHOTOS section).
- To add a glossary word: add a line in enhance.js inside the GLOSS section:
  "word":["English meaning.","తెలుగు అర్థం."],
- To add a verse for hover: add a line in enhance.js inside VERSES:
  "Ex 25:8":["English verse.","తెలుగు వాక్యం."],
- To add History stages: add to the HIST list at the top of enhance.js.

PHOTO CREDITS (all Wikimedia Commons, public domain or CC licensed)
-------------------------------------------------------------------
Timna Park Tabernacle photos: Bgag, Hartmann Michael & others (CC BY-SA)
Brockhaus & Efron High Priest garments: public domain
Mount Sinai morning: Bernd Gehrmann (CC BY-SA 4.0)
Burning Bush, Plague of Hail, Garden of Eden: Metropolitan Museum (CC0)
Moses and the Tablets (Guido Reni), Passage of the Red Sea,
Fifth Plague (Turner): public domain
Solomon's Temple model: Avney Moreshet (CC BY 2.5)
Jerusalem Second Temple model: Berthold Werner (CC BY-SA)
Exodus painting: Zev Barkan (CC BY-SA 4.0)

TROUBLESHOOTING
---------------
- Blank page after upload → make sure ALL files (index.html + 3 .js files +
  the images folder) were uploaded together, and hard-refresh (Ctrl+F5).
- Photos missing → the images/ folder must be uploaded with everything else;
  photos are local files, not internet links, so they always load.
- Old version still showing → press Ctrl+F5, or try incognito mode.
