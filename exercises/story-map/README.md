# Photo story map template

A scrolling web page for a photo essay: each photo is a chapter, and as the reader scrolls, the map flies to where the
photo was taken. This is your Week 4 portfolio piece (Days 26 and 27).

You only edit **`story.js`** (the words, photos and map positions) and put photos in **`images/`**. The page itself,
`index.html`, builds everything from those.

## See it

Double-click `index.html`. It opens in your browser with three example chapters in Brussels. Scroll to watch the map move.

You need an internet connection: the map tiles and the map library load from the web.

## Make it yours

1. **Plan on paper first:** 6–10 photos, in order. For each: where, one or two sentences, and what the map should show.
2. **Prepare the photos:** export JPEGs about 1,600 pixels wide, named in order (`01.jpg`, `02.jpg`, …), into `images/`.
   Strip location data from any photo where your ethics policy says so (Week 3, Day 19): the map will show the
   location you choose, so the file doesn't need to carry it.
3. **Edit `story.js`:** title, subtitle and byline at the top, then one `{ ... },` block per chapter. Copy any chapter
   block, comma included, and paste it where you want the new chapter. Save and reload the page after every chapter,
   so a mistake is easy to find.
4. **Describe each photo** in its `alt` field: what the photo shows, for readers using screen readers. Don't repeat
   the caption; say what someone who can't see the image needs to know.
5. **Map positions:** `center` is `[longitude, latitude]`, longitude first, with a **dot** for decimals:
   `[4.3525, 50.8467]`. Two traps for Brussels:
   - Google Maps, OpenStreetMap and often QGIS show **latitude first** when you copy coordinates. Swap the numbers.
   - With French or Dutch settings, QGIS may show decimal **commas** (`4,3525`). Change them to dots.

   If a location is wrong, a yellow note appears under that chapter. `zoom`, `bearing` and `pitch` are explained in `story.js`.

## Change the look

At the top of `index.html`, under `:root`, you can change the colours and the share of the screen the map takes
(`--map-width`). For a different base map, change `mapStyle` in `story.js`.

## If something goes wrong

| What you see | Likely cause | Fix |
| --- | --- | --- |
| The title says story.js has a mistake | A missing comma or quote, or a word without quotes, in `story.js` | Open the browser console (F12, or Cmd+Option+I on a Mac); it names the line |
| A yellow note under a chapter | Its location isn't two numbers with dots for decimals | Write it as `[4.3525, 50.8467]` |
| A photo doesn't show | The file name in `image` doesn't match exactly (`.JPG` and `.jpg` are different online) | Copy the file name exactly |
| The map flies to the sea off Africa | `[latitude, longitude]` instead of `[longitude, latitude]` | Swap the two numbers |
| A message where the map should be | The map library couldn't load: no internet, or a blocked connection | Check the connection and reload |
| The map is grey | The base map couldn't load, or a typo in `mapStyle` | Check the connection and the address |

## Publish

Drag the whole `story-map` folder onto **Netlify Drop** (app.netlify.com/drop). With a free account the site stays up,
and you can drag a new version onto the same site to update it.

Before publishing, check: credits for every photo, the "how this was made" line at the end, and the page on a phone.

## How it works (optional)

`index.html` reads the `STORY` object from `story.js`, builds a section per chapter, and uses MapLibre to draw the map.
An `IntersectionObserver` notices when a chapter scrolls into the middle of the screen and calls `map.flyTo` with that
chapter's location. The map is set to `interactive: false`, so scrolling the page never gets caught by the map.
