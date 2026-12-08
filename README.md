# Nizwa Tamilar Sangamam website

A static site with no build step. Double-click `index.html` to open it, or upload the whole folder to any host.

## Pages
`index.html` (Home) · `about.html` · `events.html` · `news.html` · `gallery.html` · `contact.html`
The header, footer, language switch (தமிழ் / EN), countdown, news and events all come from two shared files: `assets/js/main.js` and `assets/css/style.css`.

## Weekly update: edit ONE file, `data/content.js`
- **News:** copy one `{ ... }` block inside `news: [ ... ]` and change the `date` (YYYY-MM-DD), `cat` (festival / meeting / kids / community / wishes), and the Tamil (`ta`, `bodyTa`) and English (`en`, `bodyEn`) text. The newest item appears first on its own, and the top six run in the moving ticker.
- **Events:** add a block to `events: [ ... ]`. Set `status: "upcoming"` for a future event, which also shows on Home, or `"past"` after it has happened.
- **Countdown:** set `nextFestival.date`, e.g. `"2027-01-14T16:00:00+04:00"` (Oman time).

## TODO before going live (please confirm; nothing below was invented)
1. `data/content.js` → `contact.email` and `contact.whatsapp` (international format without +, e.g. `9689XXXXXXX`). Once these are filled in, the Join and Wish forms open WhatsApp or e-mail with the message ready to send.
2. Confirm the Pongal Thiruvizha 2027 date, time and venue (`nextFestival` and the first event).
3. `about.html`: confirm the short history and add the committee names and photos (President, Secretary, Treasurer).
4. Photos: the gallery currently has designed placeholders. To use real photos, put them in `assets/img/` and replace a `<div class="ph ...">` in `gallery.html` with `<img src="assets/img/pongal-2026-1.jpg" alt="Pongal 2026">`. Use photos only with the families' consent, and be careful with children's photos.
5. The follower counts on Home (330+ / 180+) were taken on 6 Dec 2026. Update them now and then in `index.html` (`data-count`).

## Free hosting (any one)
- **Netlify Drop:** go to app.netlify.com/drop and drag the `website` folder in. It is live in a minute.
- **GitHub Pages:** create a repository, upload the files, then turn on Settings → Pages.
- **Cloudflare Pages:** upload the folder as a direct upload.
A custom domain such as `nizwatamilarsangamam.org` can be connected later.

## Design
Colours: Mocha Brown #5B4632 · Champagne Gold #F4D9A0 · Burnt Amber #C8792C on ivory #FBF6EC.
Fonts: Noto Serif Tamil, Catamaran and Cormorant Garamond (Google Fonts).
Animations: kolam drawing itself, floating diyas, sparks, counters, scroll reveals, card tilt, news ticker, countdown and lightbox. All motion is switched off for visitors who choose "reduce motion".
