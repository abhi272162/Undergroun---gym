# Underground Gym & Fitness PWA
Static site, no build step. Deploy the folder root to Cloudflare Pages.

- Replace `gallery/gym-1.jpg ... gym-6.jpg` with real photos (square, ~800px, under 200 KB each).
- Run `python3 tools/make_icons.py your-logo.png` to rebuild icons from your logo.
- After any change, bump `CACHE = 'ug-gym-v1'` in service-worker.js to v2, v3...
