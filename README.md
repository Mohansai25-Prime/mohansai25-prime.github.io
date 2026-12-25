# Mohan Sai Koppisetti · Software Developer

[Visit my portfolio](https://mohansai25-prime.github.io/)

My portfolio brings together two web projects, my Java full-stack internship and my work with Unity and C#.

| Project | Explore the demo | Source |
| --- | --- | --- |
| Library Management System | [Request a book and approve it as a librarian](https://mohansai25-prime.github.io/library-management-system/) | [Java, Spring Boot, React and MySQL](https://github.com/Mohansai25-Prime/library-management-system) |
| ShopWaves | [Browse sportswear and try the cart](https://mohansai25-prime.github.io/ShopWaves/) | [HTML, CSS and JavaScript](https://github.com/Mohansai25-Prime/ShopWaves) |

The library demo uses sample data in the browser. ShopWaves simulates checkout without processing payments.

## Run locally

Run `python3 -m http.server 8000` in the repository root, then open [localhost:8000](http://localhost:8000). The website uses plain HTML, CSS and JavaScript. There is no build step.

## How it works

- `index.html` contains the content, project links and social preview metadata.
- `design.css` defines responsive layouts, light and dark themes, and reduced-motion behavior.
- `portfolio.js` saves the theme preference and handles copying the email address.
- `knot.js` renders the interactive trefoil with WebGL 2. A static image provides the same design on touch devices and when reduced motion is enabled or WebGL is unavailable.

GitHub Pages serves the root directory of the `main` branch. Manrope and Inter are self-hosted under the [SIL Open Font License](fonts.txt).
