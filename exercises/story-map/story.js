// story.js: everything on the story page comes from this file.
// Edit it, save, and reload index.html in your browser.
//
// Rules that prevent most problems:
//   1. Text goes inside "double quotes". A word without quotes (like image: images/01.jpg) breaks the page.
//      To use a double quote inside text, type \" instead.
//   2. Every line inside { } ends with a comma, and so does every chapter's closing },
//      so you can copy a chapter block and paste it anywhere in the list.
//   3. Coordinates are [longitude, latitude], longitude first: for Brussels, about [4.35, 50.85].
//      Many tools show latitude first (Google Maps, OpenStreetMap, often QGIS): swap the two numbers.
//   4. Decimals use a dot, not a comma: 4.3525, not 4,3525.
//
// If the page shows a message instead of your story, open the browser console
// (F12 on Windows, Cmd+Option+I on a Mac): it names the line with the mistake.

var STORY = {
  title: "Your story's title",
  subtitle: "One sentence: what will the reader understand by the end?",
  byline: "Photographs and map by Your Name · Brussels, 2027",

  // The base map. Other free OpenFreeMap styles: "https://tiles.openfreemap.org/styles/liberty"
  // and "https://tiles.openfreemap.org/styles/bright".
  mapStyle: "https://tiles.openfreemap.org/styles/positron",

  chapters: [
    {
      title: "Example chapter: the Grand-Place",
      // To start a new paragraph, type \n\n inside the text, as in this example.
      text: "Replace this with one or two sentences about the photo: what we're looking at, and why it matters to the story.\n\nThis is a second paragraph.",
      image: "",            // e.g. "images/01.jpg" (put the file in the images folder; the name must match exactly)
      alt: "",              // describe what the photo shows, for people using screen readers
      caption: "",          // e.g. "Grand-Place, 8:10 on 3 March 2027"
      credit: "",           // e.g. "Photo: Your Name"
      // zoom: about 12 for the whole city, 15 for a neighbourhood, 17 for a street.
      // bearing: which way the map faces, in degrees (0 = north up; try your photo's compass direction).
      // pitch: tilt, from 0 (flat) to 60 (looking towards the horizon).
      location: { center: [4.3525, 50.8467], zoom: 17, bearing: 0, pitch: 0 },
    },
    {
      title: "Example chapter: Mont des Arts",
      text: "Each chapter moves the map. Try a bearing that matches the direction you were facing when you took the photo.",
      image: "",
      alt: "",
      caption: "",
      credit: "",
      location: { center: [4.3568, 50.8441], zoom: 17, bearing: 300, pitch: 45 },
    },
    {
      title: "Example chapter: the Atomium",
      text: "Zoom out when the story moves across the city, so the reader can see where they are.",
      image: "",
      alt: "",
      caption: "",
      credit: "",
      location: { center: [4.3415, 50.8949], zoom: 13, bearing: 0, pitch: 0 },
    },
  ],

  // Shown at the end of the page. Say where everything came from.
  howMade: "How this was made: base map © OpenStreetMap contributors, styled by OpenFreeMap. Photographs and text by Your Name. Built with MapLibre.",
};
