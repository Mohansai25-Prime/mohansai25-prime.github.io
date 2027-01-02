<h1 align="center"><img src="portfolio-banner.webp" width="100%" alt="Mohan Sai Koppisetti · Developer portfolio"></h1>

<p align="center">
  <a href="https://mohansai25-prime.github.io/mohan-sai-portfolio/"><img src="btn-visit.svg" width="165" height="42" alt="Visit portfolio"></a>
  <a href="https://github.com/Mohansai25-Prime/mohan-sai-portfolio/raw/refs/heads/main/Mohan-Sai-Koppisetti-Resume.pdf"><img src="btn-resume.svg" width="183" height="42" alt="Download Resume (PDF)"></a>
  <a href="https://github.com/Mohansai25-Prime/mohan-sai-portfolio/archive/refs/heads/main.zip"><img src="btn-source.svg" width="151" height="42" alt="Download portfolio source ZIP"></a>
</p>

I build full-stack applications with **Java, Spring Boot and React**, and games with **Unity and C#**. Here you can follow a library loan, test a shopping cart across tabs or pilot a salvage ship through a field of planets.

<p align="center">
  <a href="#featured-projects">Projects</a> ·
  <a href="#orbit-salvage">Arcade</a> ·
  <a href="#implementation">How the site works</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#check-the-portfolio">Tests</a>
</p>

[![Portfolio homepage in dark mode on desktop and light mode on a phone, with a retro computer that launches Orbit Salvage.](portfolio-devices.webp)](https://mohansai25-prime.github.io/mohan-sai-portfolio/)

**Try the computer on the homepage.** Select its screen to launch Orbit Salvage. On larger desktop screens you can play inside the portfolio. On phones the game opens on its own page.

## Featured projects

Open **How it works** on any [project card](https://mohansai25-prime.github.io/mohan-sai-portfolio/#projects) to see the decisions behind the code and what I tested.

[![Portfolio project galleries showing the librarian’s approval queue and the ShopWaves cart with two sizes of the same shirt.](portfolio-projects.webp)](https://mohansai25-prime.github.io/mohan-sai-portfolio/#projects)

### Library Management System

During my internship at **Alpha Innovation**, I built a React catalogue and a Spring Boot API for readers and librarians. The API checks for duplicate loans and updates inventory in the same transaction as each approval or return.

**Try it** — Request *The Odyssey* as a reader, switch to **Librarian** and approve the loan. Return it to see the copy become available again. The browser demo uses sample data and requires no account. The full application supports H2 and MySQL.

<p>
  <a href="https://mohansai25-prime.github.io/library-management-system/"><img src="btn-live.svg" width="140" height="42" alt="Try the library demo"></a>
  <a href="https://github.com/Mohansai25-Prime/library-management-system"><img src="btn-github.svg" width="130" height="42" alt="Library Management System on GitHub"></a>
</p>

### ShopWaves

I led a four-person team building a 12-product sportswear store. I connected the catalogue, product pages and checkout with a JavaScript cart that uses **IndexedDB** transactions to keep changes from different tabs in sync.

**Try it** — Add the same shirt in two sizes, refresh the page and change the quantity of one size. Compare delivery costs at checkout. The store simulates orders without taking payments.

<p>
  <a href="https://mohansai25-prime.github.io/ShopWaves/"><img src="btn-live.svg" width="140" height="42" alt="Try ShopWaves"></a>
  <a href="https://github.com/Mohansai25-Prime/ShopWaves"><img src="btn-github.svg" width="130" height="42" alt="ShopWaves on GitHub"></a>
</p>

### Orbit Salvage

[![The sixth image in the portfolio’s Orbit Salvage gallery shows the Warden firing three lasers at a shielded ship.](portfolio-arcade.webp)](https://mohansai25-prime.github.io/mohan-sai-portfolio/#orbit-salvage)

I built a magnetic tether in **Unity and C#** and adapted the flight simulation for JavaScript and Canvas 2D. Swing cargo around planets and release it into moving docks. Across 18 sectors, earn up to 54 stars, unlock ships and powers, and turn the cargo swing against the Warden.

**Try it** — Steer with WASD or the arrow keys. Press Space near a crate to attach the tether, then press it again to release. On a phone, hold to steer and tap **Tether** or **Release**. The [six-image gallery](https://mohansai25-prime.github.io/mohan-sai-portfolio/#orbit-salvage) shows solar currents, timed deliveries, Hangar upgrades and the final battle.

<p>
  <a href="https://mohansai25-prime.github.io/OrbitSalvage/"><img src="btn-play.svg" width="140" height="42" alt="Play Orbit Salvage"></a>
  <a href="https://github.com/Mohansai25-Prime/OrbitSalvage"><img src="btn-github.svg" width="130" height="42" alt="Orbit Salvage on GitHub"></a>
</p>

## Implementation

The portfolio uses HTML, CSS and vanilla JavaScript. The [GitHub Pages workflow](.github/workflows/pages.yml) publishes the site on pushes to `main`.

| File | What it does |
| --- | --- |
| [index.html](index.html) | Organizes the project galleries, technical walkthroughs, experience and contact links. |
| [design.css](design.css) | Sets the responsive layout, light and dark themes, and reduced-motion styles. |
| [portfolio.js](portfolio.js) | Tracks the active section, remembers the theme when storage is available and handles gallery navigation. |
| [arcade.js](arcade.js) | Loads the hosted game on demand and removes its frame when you close the dialog. |

The site serves Manrope and Inter locally under the [SIL Open Font License](fonts.txt).

## Run locally

Clone the repository or [download the ZIP](https://github.com/Mohansai25-Prime/mohan-sai-portfolio/archive/refs/heads/main.zip). Python 3 is enough to serve the site.

```bash
git clone https://github.com/Mohansai25-Prime/mohan-sai-portfolio.git
cd mohan-sai-portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. If you downloaded the ZIP, run just the last command inside the extracted folder containing `index.html`. The project demos and embedded game need an internet connection. Press Ctrl+C to stop the server.

## Check the portfolio

Keep the server running. In a second terminal, open the repository folder and run the optional [browser checks](portfolio-checks.cjs) with Node.js 24 and npm.

```bash
npm install --no-save --package-lock=false playwright@1.66.1
npx playwright install chromium
node portfolio-checks.cjs
```

The tests cover navigation, all three galleries, the game launcher and the résumé download. They compare the downloaded PDF with the file in this repository and check for horizontal overflow at 15 viewport widths and three text sizes. They verify the addresses of external links. To check availability, open the live demos separately.
