# Mohan Sai Koppisetti · Software Developer

I build full-stack web applications with Java, Spring Boot and React. My portfolio shows how I prevent two readers from borrowing the last copy of a book and keep a shopping cart in sync across tabs. The retro computer on the homepage also runs **Pixel Hop**, my JavaScript game.

[![Visit my portfolio](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/visit-portfolio.svg)](https://mohansai25-prime.github.io/) [![Download Resume](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/download-resume.svg)](https://github.com/Mohansai25-Prime/mohansai25-prime.github.io/raw/refs/heads/main/Mohan-Sai-Koppisetti-Resume.pdf)

[![Open the portfolio featuring Pixel Hop on a retro computer](preview.png)](https://mohansai25-prime.github.io/)

## Featured projects

Open **How it works** under either project in the [portfolio gallery](https://mohansai25-prime.github.io/#projects) for a technical walkthrough.

### Library Management System

I built this lending system during my internship at Alpha Innovation. It pairs a React catalogue with a Spring Boot API and supports both H2 and MySQL. The API prevents duplicate loans and updates the available copy count in the same transaction as each approval or return.

In the **live demo**, request *The Odyssey* as a reader, switch to **Librarian** and approve the request. Return the book to see the copy become available again. Both roles use sample data in your browser tab, with no sign-up.

[![Library Management System on GitHub](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/github.svg)](https://github.com/Mohansai25-Prime/library-management-system) [![Library Management System live demo](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/live-demo.svg)](https://mohansai25-prime.github.io/library-management-system/)

### ShopWaves

I led a four-person team building a 12-product sportswear store with HTML, CSS and JavaScript. I connected the product pages to a cart that uses IndexedDB transactions to preserve changes from multiple tabs.

In the **live demo**, add the red T-shirt in two sizes, refresh the cart and change the quantity of just one size. Compare delivery costs at checkout. The store simulates orders without taking payments.

[![ShopWaves on GitHub](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/github.svg)](https://github.com/Mohansai25-Prime/ShopWaves) [![ShopWaves live demo](https://github.com/Mohansai25-Prime/Mohansai25-Prime/raw/main/live-demo.svg)](https://mohansai25-prime.github.io/ShopWaves/)

## Play Pixel Hop

Select the retro monitor on the homepage or **Play Pixel Hop** in [About](https://mohansai25-prime.github.io/#about). Choose **Start game** and help the fox clear the spikes. Each obstacle earns one point.

- Tap the game screen or press `Space` or `↑` to jump.
- Select **Pause** or **Resume**. Switching to another tab pauses the game automatically.
- Press `Esc` or use the close button to exit.

## Run locally

[Download the source ZIP](https://codeload.github.com/Mohansai25-Prime/mohansai25-prime.github.io/zip/refs/heads/main) and extract it, or use an existing clone. Open a terminal in the folder containing `index.html` and start a local server with Python 3.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in your browser. No build step or package installation is required to view the site. Press `Ctrl+C` to stop the server.

## Implementation

- [index.html](index.html) contains the screenshot galleries, project walkthroughs, experience and contact links.
- [design.css](design.css) defines the responsive layout, light and dark themes, animations and reduced-motion styles.
- [portfolio.js](portfolio.js) handles navigation, theme transitions, gallery controls and copying the email address.
- [arcade.js](arcade.js) uses Canvas 2D for the monitor’s title screen and the game. The computer artwork comes from `studio.webp`.

GitHub Pages serves the site from the root of `main`. The browser saves the theme and best score when local storage is available. The site hosts Manrope and Inter locally under the [SIL Open Font License](fonts.txt).

## Check the portfolio

Keep the local server running. For these optional checks, open a second terminal in the repository root with Node.js 24 LTS and npm installed.

```bash
npm install --no-save --package-lock=false playwright@1.66.1
npx playwright install chromium
node portfolio-checks.cjs
```

[The Playwright checks](portfolio-checks.cjs) exercise navigation, both galleries and the game controls. They compare the downloaded résumé with the PDF in this repository and check for horizontal scrolling at 15 screen widths and three text sizes.

The tests compare external link addresses with their expected values. Open the links separately to check that the destination sites are online.
