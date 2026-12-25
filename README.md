# Lucky Draw

A lucky draw for any event. Organisers register, make their own events, and each event has its own link for the stage screen. A superadmin page shows every event and user. Plain HTML, CSS and JavaScript, no build step.

## Run on your computer

    python3 mockup/serve.py

Then open http://127.0.0.1:8947/login

Each stage screen has its own link: `site/organiser/event`. On GitHub Pages, `404.html` opens these links.

## Live site

GitHub Pages serves the `main` branch. Every push to `main` updates the site.

## Limits of this demo

- Data stays in the browser. Admin and the public screen must be open in the same browser on the same computer.
- Login is only a mockup: passwords are not checked, and there is no server yet.
- Photo sources are in `mockup/photos/credits.txt`.
