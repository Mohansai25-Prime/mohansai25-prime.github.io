# Mohan Sai Koppisetti · Software Developer

[Visit my portfolio](https://mohansai25-prime.github.io/)

I build full-stack web apps and 2D games. This portfolio includes a walkthrough of each web project, a summary of my Java internship and an original browser game.

## Featured projects

| Project | Interactive demo | Source |
| --- | --- | --- |
| Library Management System | [Request a book and approve the loan](https://mohansai25-prime.github.io/library-management-system/) | [Java, Spring Boot, React and MySQL](https://github.com/Mohansai25-Prime/library-management-system) |
| ShopWaves | [Try the shopping cart and checkout](https://mohansai25-prime.github.io/ShopWaves/) | [HTML, CSS and JavaScript](https://github.com/Mohansai25-Prime/ShopWaves) |

The library demo uses sample data in the browser. ShopWaves simulates checkout without processing payments.

## Play Pixel Hop

Select the retro monitor or the **Play Pixel Hop** button under About. Start the game, then use Space, the up arrow or a tap to jump over the spikes. Each obstacle earns a point. Use the pause button to take a break or press Escape to close the game.

## Run locally

Run `python3 -m http.server 8000` in the repository root and open [localhost:8000](http://localhost:8000). No build step or package installation is needed.

## Implementation

- `index.html` contains the project descriptions, galleries, experience and contact links.
- `design.css` handles layout, the light and dark palettes, entry animations and reduced-motion preferences.
- `portfolio.js` manages navigation, the circular theme transition, gallery controls and copying the email address.
- `arcade.js` draws the monitor and game with Canvas 2D. It uses a timed update loop for jumping, obstacle collisions and scoring. The computer model is pre-rendered in `studio.webp` so the homepage works without WebGL.

GitHub Pages serves the root directory of the `main` branch. This site saves the theme and best score locally in the browser. Manrope and Inter are self-hosted under the [SIL Open Font License](fonts.txt).

## Check the portfolio

With the local server running, use a second terminal in the repository root. These optional checks require Node.js and Playwright.

```bash
npm install --no-save --package-lock=false playwright@1.56.1
npx playwright install chromium
node portfolio-checks.cjs
```

The checks verify section navigation, expected external URLs, the downloaded PDF, both galleries and the game controls. They also check for horizontal scrolling at 15 widths and three text sizes. Open external links separately to confirm the destination sites are available.
