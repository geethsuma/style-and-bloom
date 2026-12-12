# Style & Bloom Decor – Website

Static party-decor website (no build step, no dependencies). Serving Reading and surrounding areas.

## Files
- `index.html` – page shell (header, footer, lightbox)
- `styles.css` – all styling
- `script.js` – **content configuration (top of file)** + page rendering/routing + privacy policy page
- `feedback.js` – customer feedback page (also saves feedback to the Google Sheet when `feedbackSheetURL` is set)
- `photos.js` – maps real photos onto the page, hero image, contact and Instagram links
- `assets/` – `logo.png`, the event photos listed in `photos.js`, and `hero-day.jpg`

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000

## Deploy (GitHub Pages)
Repo Settings → Pages → Deploy from branch → `main` / root.
File names are case-sensitive on GitHub Pages: the logo must be `assets/logo.png`.

## Editing content
Edit the `CONTENT CONFIGURATION` block at the top of `script.js`: packages, prices, services, backdrops, extras, FAQs, story.
- `draft:false` hides anything still containing [square brackets]. Set `draft:true` to preview every placeholder.
- An empty price shows "Price on request".
- Add a phone number by replacing `phone:"[Add telephone number]"`. Add WhatsApp with `whatsapp:` (digits only, e.g. 447700900123).
- Testimonials: with the Google Sheet set up (below) they appear automatically. You can also add fixed ones to `testimonials:[]` as `{q:"Their words",n:"First name",e:"Event type",r:5}`; `testimonial-helper.html` (keep it on your computer, not in the repo) builds that line from a feedback email. The section stays hidden while there are none.
- "Most popular" badge: set `popular:` to a package id (`"p1"` or `"p2"`) once it is true.
- Facebook: paste your page address into `FB` near the top of the contact section in `photos.js`.

## Forms (Web3Forms)
Both the enquiry and feedback forms send through Web3Forms using `web3formsKey` in `script.js`.
The key is public by design. In the Web3Forms dashboard, restrict it to your website address where your plan allows, and turn on spam protection. Both forms also include a hidden spam-trap field.

## Photos
Photo files and their descriptions are listed in `photos.js` (`PHOTOS`). Replace or add images in `assets/` and edit that list.

## Automatic testimonials (Google Sheet)
`feedback-sheet.gs` saves every feedback submission in a Google Sheet and shares only approved comments with the website.
One-time setup: follow the steps at the top of `feedback-sheet.gs`, then paste the Web app address into `feedbackSheetURL` in `script.js`.
After that, type `yes` in the **Approved** column of a row to show it on the website (only first name, event type, stars and comment are shared, and only if the person ticked permission). Remove the word to hide it. No more GitHub edits needed.
