# AstroCalc — Astronomy & Physics Learning Lab

AstroCalc puts the Solar System first. Students can explore eight planets, compare gravity, estimate weight on another world, calculate orbital periods, and see escape speeds. Step-by-step physics solvers remain available from the slide-out menu.

## Astronomy dashboard

- **Planet explorer** — choose Mercury through Neptune and update the widgets for that world.
- **Weight on a planet** — enter a mass and compare the resulting weight in newtons.
- **Orbit calculator** — estimate an orbital year from distance in astronomical units using Kepler’s third law.
- **Escape speed** — calculate the speed needed to escape a planet using its mass and radius.
- **Gravity comparison** — view and select among the planets in an interactive bar chart.
- **Student profile** — save a display name and study level locally on the current device.

Planet values are rounded reference estimates. The calculations are educational approximations, not mission-navigation values.

## Physics workshop

Tap the three-line menu at the top to open the right-side panel. Astronomy widgets are listed first, followed by the existing physics topics: motion, forces, energy, momentum, circular motion, gravitation, waves, thermodynamics, circuits, magnetism, optics, and modern physics. The physics solver shows step-by-step calculations and unit conversions.

## Install as a PWA

AstroCalc is configured as an installable Progressive Web App. After the HTTPS Vercel site is live, use **Install app** in the header or your browser’s **Install app / Add to Home Screen** command. On iPhone or iPad, open the site in Safari, tap **Share**, then choose **Add to Home Screen**. The service worker caches the app shell and its Next.js assets for basic offline relaunch after the app has loaded.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # physics-engine and astronomy calculation checks
npm run build    # optimized static export to out/
```

The app is a static Next.js export with no application server or database. Planet calculations run in the browser. The optional student name and study level are saved in local storage on that device.

## Deploy to Vercel

Connect the GitHub repository to a Vercel project. Vercel builds the static export from the repository’s production branch and redeploys when new commits are pushed.
