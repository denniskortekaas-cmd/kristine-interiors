# Kristine Interiors website

The website of Kristine Lepesko, a Dubai-based interior designer (Japandi style: Scandinavian minimalism meets Japanese calm). Live at **https://kristineinteriors.com**.

Kristine edits this site herself with Claude. She is a designer, not a developer: explain what you changed in plain words, show her the result before it goes live, and ask before anything that cannot easily be undone.

## How a change goes live

1. Edit the files and check the result locally (see below).
2. Commit to `main` and push. **Railway deploys every push to `main` automatically**, so a push is a live change within about two minutes.
3. Open https://kristineinteriors.com after the deploy and check the change on the real site, on desktop and phone width.

To undo a change that went live: `git revert <commit>` and push. The tag `hero-v0-static` holds the site as it was before the hero video, in case she ever wants the photo hero back.

## Run it locally

```bash
npm install
RESEND_API_KEY=re_test npm start   # http://localhost:3000
```

The server refuses to start without `RESEND_API_KEY`. A fake value is fine for looking at pages; the forms will then fail to send, which is expected. The real key lives only in Railway (Variables). Never write it into a file or a commit.

## Files

| File | What it is |
|------|------------|
| `index.html`, `style.css`, `script.js` | The public one-page site |
| `intake.html` | The private client questionnaire, served at `/intake` and `/intake/<client-name>` |
| `links.html` | Kristine's own link maker at `/links`: type a client name, get a personal intake link plus a WhatsApp message |
| `portfolio.html`, `portfolio.css`, `portfolio.js` | The portfolio at **portfolio.kristineinteriors.com** (also at `/portfolio` on the main domain) |
| `server.js` | Express server: serves the pages, sends form emails through Resend |
| `images/` | Site photos and the original project photos |
| `images/portfolio/` | Web-sized photos for the portfolio page, two sizes each |
| `video/` | Hero films, a wide and a portrait cut, plus their poster frames |

No build step: plain HTML, CSS and JavaScript.

## Portfolio page

`server.js` sends `portfolio.html` for the root of any host starting with `portfolio.`, so the subdomain and the main site share one codebase, one Railway service and the same images and `style.css`. The subdomain is a custom domain on that Railway service, with a CNAME record for `portfolio` at Namecheap.

Every project, photo, caption and description is in the `PROJECTS` list at the top of `portfolio.js`; the page is built from it. The comment above that list explains how to add a photo: two JPEG sizes, location data (EXIF) stripped, and a row of one photo, two photos, or one landscape plus one portrait. Never use the 5000-pixel originals directly.

## Every file in this folder is public

`server.js` serves the whole folder, so any file you add is readable at `kristineinteriors.com/<file>`. Never commit private notes, client data, reports or keys. Paths starting with a dot and the files in the `blocked` list in `server.js` are refused; add a file there if it has to be in the repo but must not be public.

## Look and feel

- Colours and spacing are CSS custom properties at the top of `style.css` (`--cream`, `--gold`, `--brown-dark`, …). Use them; do not hardcode new colours.
- Fonts: Playfair Display for headings (`--font-serif`), DM Sans for text (`--font-sans`).
- Calm, warm, a lot of air. When unsure, do less.

## Checks before every push

- Desktop and phone width (375 px): nothing sticks out sideways, every image loads.
- Fields and blocks that sit next to each other line up: measure their positions, do not judge by eye.
- Form fields keep `font-size: 16px` or more, or iPhones zoom in when they are tapped.
- Never invent testimonials, client names, numbers of projects or years of experience. The current testimonial (Anna & Mikhail, District One) is a placeholder waiting for a real review.

## Things that break easily

**Hero video.** The small inline script at the top of `<body>` in `index.html` chooses between the video and the photo before anything is drawn. Keep it there: moved into `script.js`, the photo flashes on screen first and gives away the room the film ends on. The film plays once on arrival and holds its last frame; anything that interrupts it jumps to that last frame. The script picks the wide or the portrait cut from `data-wide` / `data-tall` on the video tag. Scroll-driven playback was tried and dropped because it stuttered.

If a hero clip is ever re-cut: never speed a clip up with `setpts` (it drops frames), never start a zoom from a standstill (ease in), build zooms from the full-resolution source, and check smoothness per frame with ffmpeg `scdet`.

**Mobile menu.** `.nav-links` hangs below the nav bar; when closed it must move far enough up to leave the screen entirely, or a cream band shows across the top.

**Intake links.** `/intake/anna-petrova` greets "Your Space, Anna" and labels the email with her name; there is no database, the URL is the only state. Names with an apostrophe or hyphen (O'Brien, Anne-Marie) use the `?n=` form instead. `intake.html` and `links.html` are `noindex` and deliberately not linked from the site.

**Email.** Forms send through Resend from `info@kristineinteriors.com`, with replies going to `kristine.interiors.uae@gmail.com`. Mail *to* info@ is forwarded by Forward Email, configured by a TXT record on the domain. In the DNS at Namecheap:
- never remove the MX record on `send` or the DKIM record on `resend._domainkey`, or sending from her domain stops;
- never switch Namecheap's Mail Settings back to "Email Forwarding": it removes the custom MX records and info@ starts bouncing.

Only send a test through a form when Kristine agrees: it lands in her inbox.
