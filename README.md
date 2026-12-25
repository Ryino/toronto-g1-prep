# Toronto G1 test prep

**Use it here: https://ryino.github.io/toronto-g1-prep/**

A free web app for studying for Ontario's G1 knowledge test, in English and French. It runs in the browser: no download, no sign-up, no tracking.

*Préparation gratuite au test G1 de l'Ontario, en français et en anglais, directement dans le navigateur.*

![Toronto G1 test prep](share.png)

## What it does

- 113 original practice questions (55 on signs and signals, 58 on rules) with explanations
- A 40-question mock test that needs 16/20 in both signs and rules
- A road sign gallery with a self-quiz mode
- The key numbers and rules on one page, including Toronto topics such as streetcars
- Progress and mistakes saved in the visitor's own browser
- Works offline after the first visit and can be added to a phone's home screen

## Put it online with GitHub Pages

1. Create a public repository named `toronto-g1-prep` and upload everything in this folder, including `fonts`.
2. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the site is live at `https://ryino.github.io/toronto-g1-prep/`.

Add `?lang=fr` to the address to open it in French.

## Run it on your computer

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Edit the questions

| File | Contents |
| --- | --- |
| `index.html` | Layout, sign drawings, English text and app code |
| `fr.js` | French text, matched to the English by id |

If you change a question in `index.html`, change the entry with the same id in `fr.js`.

## Accuracy

Rules were checked against ontario.ca in December 2026. This is an independent study aid, not affiliated with DriveTest or the Government of Ontario. The [official handbook](https://www.ontario.ca/document/official-mto-drivers-handbook) always takes priority. Please open an issue if you find a mistake.

The Overpass font is included under the SIL Open Font License (`fonts/OFL.txt`).
