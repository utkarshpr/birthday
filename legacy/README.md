# A little birthday world

A small, responsive birthday website built with plain HTML, CSS, and JavaScript. No install step is needed.

## Personalize it

Open `app.js` and edit the `CONFIG` object at the top:

- `herName` and `yourName` set the names across the page.
- `birthday` uses `YYYY-MM-DD` and `timeZone` uses an IANA time zone such as `Asia/Kolkata`.
- `previewMode` is `false` by default so the countdown stays locked until the birthday. Set it to `true` only when previewing the birthday pages.
- The countdown unlocks at midnight in the selected time zone.
- Edit each entry in `memories`, `answers`, and `songs` to personalize the story, question cards, and soundtrack.
- Songs load in the on-page Spotify embed. To change a track, update its `spotifyId` in `app.js` with the ID from its Spotify track URL. Press play inside the embed to start audio.
- Replace the sample letter and birthday copy in `index.html`.
- Set `image` to a relative image path (for example `photos/first-date.jpg`) after adding that photo to the site folder.
- Replace `surpriseMessage` with your final surprise.

## Open the site

Open `index.html` in a browser, or publish the project files and `assets/cover.jpg` to a static web host. The site uses Google Fonts when a network connection is available and falls back to system fonts otherwise.

The unlock is a presentation gate for a personal greeting, not a security boundary: a static website's source can be inspected by someone with technical access to the files.
