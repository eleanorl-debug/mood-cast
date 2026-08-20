# 🎭 Mood Cast

Pick an emotion, meet a famous fictional character who embodies it. Feeling
happy? Here comes Mary Poppins.

A zero-dependency static site: plain HTML, CSS and JavaScript. No build step,
no framework, no install.

## Files

| File            | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| `index.html`    | Page shell and markup                                |
| `styles.css`    | All styling, including the per-emotion color washes   |
| `characters.js` | The data — 15 emotions, ~90 characters                |
| `app.js`        | Picker rendering, random selection, theming, deep links |

## Run locally

Either open `index.html` directly in a browser, or serve it:

```bash
npx serve .
```

## Deploy

The repo is a static site, so Vercel needs no configuration:

1. Push this folder to a GitHub repository.
2. At [vercel.com/new](https://vercel.com/new), import that repository.
3. Leave Framework Preset as **Other** and both the build command and output
   directory blank.
4. Deploy. Every later push to `main` redeploys automatically.

## Adding a character

Open `characters.js`, find the emotion, and add an entry to its `characters`
array:

```js
{
  name: "Character Name",
  source: "Book, Film or Show",
  emoji: "🎈",
  line: "One original sentence about how they hold this feeling.",
}
```

To add a whole new emotion, copy an existing block and give it an `id`, `label`,
`emoji`, `tagline`, a `theme` (two gradient colors plus a dark `ink` color) and
at least two characters. The picker, counts and deep links all pick it up
automatically.

## A note on rights

Character names and the works they come from are referenced descriptively and
belong to their respective creators. No copyrighted artwork or text is included
— the portraits are emoji and every description was written for this project.
