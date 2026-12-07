# Vikas & Twinkle Wedding Invitation

A responsive React wedding invitation built with Vite. The same static build can
be deployed to Vercel or served on your own host with PM2.

## Pages

- `/?pages=wedding` — wedding, bride, and groom (default)
- `/?pages=reception` — reception, bride, and groom
- `/?pages=wedding,reception` — wedding, reception, bride, and groom
- `/groom` and `/bride` — individual profile pages

Use the comma-separated `pages` query parameter to choose the event sections
and matching navigation links. Its only values are `wedding` and `reception`;
the bride and groom sections are always included. Without the parameter, the
home page defaults to wedding, bride, and groom.

Each event's **RSVP by email** link opens a prefilled response with that event's
name and `dateVenue` details. When both events are selected, each event has its
own RSVP draft. The main **Celebrate with us** button includes every event
selected by the current `pages` URL parameter.

## Add your photos and video

Place media in `public/resources`, which is published at `/resources`:

| Purpose | File |
| --- | --- |
| Main invitation image | `images/wedding-hero.png` |
| Wedding event image | `images/wedding-invitation.png` |
| Reception event image | `images/wedding-reception.png` |
| Groom portrait and family photo | `images/groom-portrait.png`, `images/groom-family.png` |
| Bride portrait and family photo | `images/bride-portrait.png`, `images/bride-family.png` |
| Thank-you sticker | `sticker/Thank_You_Wedding_Invitation_Sticker.png` |
| Wedding video | `videos/wedding-film.mp4` |
| Reception video | `videos/reception-film.mp4` |
| Combined wedding and reception video | `videos/combined-wedding-reception-film.mp4` |

A temporary illustration is shown when a photo is missing. One shared video
preview appears after the selected event sections: `?pages=wedding` uses the
wedding video, `?pages=reception` uses the reception video, and
`?pages=wedding,reception` uses the combined video.

The wedding and reception invitation images fit without cropping. Select
**View full image** on either one to open its full-size version.
The thank-you sticker appears below the contact section heading.

## Local development

```sh
npm install
npm run dev
```

Create a production build and serve it locally:

```sh
npm run build
npm start
```

## Deploy to Vercel

Import the repository into Vercel. The checked-in `vercel.json` configures the
Vite build (`npm run build`), the `dist` output directory, and SPA rewrites.

## Deploy with PM2

Install dependencies and build on the server, then start the static server:

```sh
npm ci
npm run build
pm2 start ecosystem.config.cjs --env production
pm2 save
```

The PM2 app serves the `dist` directory on port `3000`. Put a reverse proxy such
as Nginx in front of it for HTTPS and domain routing. After deploying changes,
run `npm run build` and `pm2 restart vik-twik-wed`. To launch it after a server
reboot, run `pm2 startup` once and follow the command PM2 prints.

Update event details in `src/data/wedding.js`: set `dateVenue`, `startsAt`,
`journeyStartsAt` (for an activity before the main event, such as the baraat),
`endsAt`, `googleMapsUrl`, and `note` for each event. These are ISO date/times
including the event's timezone and control the countdown and event status.
Add schedule entries to each event's `schedule` list. Set `baraatTrackingUrl`
to the Google Maps live-location share link when it is available; live tracking
cannot appear until a valid share link is added. Each event also has an
**Add to calendar** download. After both events end, the page displays a thank-you
message and the combined event video. The wedding's Haldi
& Mehndi at-home details are configured in `homeCelebration`, including its
address and Google Maps URL. Optional map links and notes are hidden when their
values are empty. Add comma-separated addresses to `contactEmail` and numbers
to `contactNumber`; each is displayed as a separate email or phone link. The
phone list stays hidden while empty.
