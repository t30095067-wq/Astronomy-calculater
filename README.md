# ⚛ PhysicsCalc — Advanced Physics Calculator

A modern, step-by-step physics problem solver for high school and university students.
Enter the quantities you know, leave one blank (or press **ƒx**), and PhysicsCalc finds the
unknown — showing the **formula**, the **substitution**, every intermediate step, and the
**final answer** with full unit conversion.

> Deployable on **Vercel** out of the box (Next.js static site — no server, no database,
> all math runs in the browser).

## Topics covered (121 formulas, 414 rearrangements)

| # | Topic | Examples |
|---|-------|----------|
| 🏃 | **Linear motion** | `v = u + at`, `s = ut + ½at²`, `v² = u² + 2as`, average velocity, deceleration, uniform motion |
| 🔄 | **Angular motion** | `ω = ω₀ + αt`, `θ = ω₀t + ½αt²`, `ω² = ω₀² + 2αθ`, `v = rω`, `τ = Iα` |
| 🍎 | **Free fall & vertical motion** | `v = u + gt`, `h = ut + ½gt²`, `v² = u² + 2gh`, drop from rest, max height, time to apex (adjustable *g*) |
| 🚀 | **Projectile motion** | time of flight, max height, range, position & speed at time *t* |
| ⚙️ | **Newton's laws & force** | `F = ma`, weight, friction `f = μN`, Hooke `F = kx`, `F = mΔv/Δt`, pressure `P = F/A` |
| 🔋 | **Work, energy & power** | `W = Fd cosθ`, kinetic & potential energy, work–energy theorem, `P = W/t`, `P = Fv`, energy conservation, spring energy |
| 💥 | **Momentum & impulse** | `p = mv`, `J = FΔt`, impulse–momentum, conservation of momentum, elastic collisions, coefficient of restitution |
| 🌀 | **Circular motion** | `T = 2πr/v`, `f = 1/T`, `ω = 2πf`, centripetal acceleration & force (`v²/r`, `ω²r`) |
| 🌍 | **Gravitation** | `F = GMm/r²`, `g = GM/r²`, orbital speed & period, escape speed |
| 🌊 | **Waves & oscillations** | `v = fλ`, `T = 1/f`, mass–spring & pendulum periods, `v_max = Aω`, oscillator energy, wave number |
| 🔊 | **Sound & acoustics** | speed of sound (wave & temperature), intensity, decibels, beats, Doppler effect (approaching/receding), open & closed pipes |
| 🌡️ | **Heat & thermodynamics** | `Q = mcΔT`, latent heat, thermal expansion, ideal gas law, combined gas law, first law, Carnot efficiency, heat conduction |
| 🔌 | **Electricity & circuits** | Ohm's law, `P = VI = I²R = V²/R`, series & parallel resistors, `Q = It`, Coulomb's law, capacitors, electric fields, resistivity |
| 🧲 | **Magnetism & EM** | `F = BIL sinθ`, `F = qvB sinθ`, flux `Φ = BA cosθ`, Faraday's law, solenoids, transformers, cyclotron radius, motor torque |
| 🔍 | **Optics & light** | Snell's law, critical angle, `n = c/v`, lens/mirror equation, magnification, lens power, Young's fringes, diffraction grating |
| ⚛️ | **Modern physics** | `E = mc²`, photon energy `E = hf = hc/λ`, photoelectric effect, de Broglie wavelength, radioactive decay, half-life, activity |

## Features

- **Automatic unknown detection** — fill everything but one value and hit *Solve*; or click **ƒx** on any quantity to designate it explicitly.
- **Step-by-step solutions** — *Given → unit conversions → formula → substitution → working → answer*, exactly the way it should be shown in homework.
- **Real unit system** — 40+ units across 30 dimensions (SI base conversions, temperature with offsets, °C/°F/K, deg/rad, km/h ↔ m/s, dB, dioptres…), converted automatically before every calculation.
- **Physical guard rails** — friendly messages for √ of negatives, sin⁻¹/cos⁻¹ out of range, zero denominators, unreachable heights, etc.
- **Search** across all formulas, a **constants panel** (g, c, h, e, G, kₑ, R, μ₀, …), and a clean responsive UI that works on phones.

## Install as a PWA

PhysicsCalc can be installed from its HTTPS deployment as a Progressive Web App. In a supported browser, use **Install app** in the header or the browser's **Install app / Add to Home Screen** menu. On iPhone or iPad, open the site in Safari, tap **Share**, then choose **Add to Home Screen**. The service worker caches the app shell and its Next.js assets for basic offline relaunch after the app has loaded.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build (fully static)
npm start        # serve the production build
npm test         # 448 engine checks: rearrangements, units, error paths
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
3. Framework preset is detected automatically as **Next.js** — nothing to configure.
4. Click **Deploy**. 🎉

(Or `npx vercel` from the project directory.)

## Project structure

```
app/                  Next.js app router (layout, page, global CSS)
components/           PhysicsApp, FormulaCard, ConstantsModal (client UI)
lib/solver.ts         step-by-step solution engine
lib/units.ts          dimensions, units & conversions
lib/formulas/         one file per topic — declarative formula catalog
scripts/test-engine.mts  engine test suite (npm test)
```

## License

MIT — free to use for teaching and learning.
