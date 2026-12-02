MOKI CAT ($MOKICAT) — WEBSITE
==============================
Static site: plain HTML + CSS + JS. No build step, no dependencies.
Deploy anywhere: drag the whole folder into Netlify / Cloudflare Pages / Vercel,
or push it to GitHub Pages. Entry file: index.html

HOW TO ADD X, TELEGRAM AND THE CONTRACT ADDRESS LATER
-----------------------------------------------------
Open config.js in any text editor and fill in the quoted values:

  x: "yourhandle",                      // or "https://x.com/yourhandle"
  telegram: "yourgroup",                // or "https://t.me/+InviteLink"
  contractAddress: "PASTE_CA_HERE",     // shows in the hero + copy button
  buyUrl: "https://...",                // optional: turns "Stay Ready" into "Buy $MOKICAT"
  chartUrl: "", explorerUrl: ""         // optional footer links

Save, then re-upload / redeploy. That's it.

While a value is empty ("") the site shows a clean "Coming Soon — Stay Ready"
state: social buttons show a toast, and the CA bar reads
"COMING SOON — LAUNCHING FEB 20, 2027". Once the countdown hits zero the
status pill switches to "LIVE NOW".

Other things in config.js:
  launchDate: "2027-02-20T00:00:00Z"    // countdown target (UTC)

FILES
-----
index.html  styles.css  app.js  config.js
assets/moki-pfp.webp/.jpg      official PFP (hero, nav, community, footer)
assets/moki-pfp-original.png   untouched original PFP
assets/favicon-*.png, apple-touch-icon.png, og-image.jpg   icons + social card
assets/teaser.mp4, warzone.mp4, chancla.mp4 + poster-*.jpg  videos + thumbnails
assets/logo.svg, favicon.svg   neon 6-petal flower (secondary brand accent)

COLORS
------
Neon green (sampled from teaser video type): #0FEE09
Flower petal green (from teaser final frame): #81E72D
Jet black #0A0A0A, white #FFFFFF
(change --neon / --lime at the top of styles.css)

LIVE SITE
---------
https://moki-cat.vercel.app

og:image and twitter:image already use that absolute URL so X/Telegram previews work.
If you move the site to a custom domain, update those two meta tags in index.html
and the og:url tag, then redeploy.
