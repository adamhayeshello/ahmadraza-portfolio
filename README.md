# Ahmad Raza — Web Developer Portfolio (`AR.`)

Complete, zero-dependency, **Vercel-ready** portfolio website built in pure HTML5, CSS3, ES6 JavaScript, and WebGL/WebGL2.

## Project Structure

```text
portfolio-website/
├── index.html
├── vercel.json
├── README.md
├── styles/
│   ├── tokens.css             # Local @font-face declarations, palette & typography tokens
│   ├── global.css             # Reset, typography presets, rolling hover, arrow slide, preloader
│   ├── sections.css           # Header, Hero, About, Main Services, More Services, Working Process
│   └── sections-complete.css  # Selected Work, Tech Stack, Testimonials, FAQ, Contact & Footer
├── scripts/
│   ├── shader.js              # WebGL Hero background smoke shader
│   ├── ghost-fibers.js        # WebGL2 GhostFibers fixed backdrop for Services sections
│   └── main.js                # Preloader, scroll reveals, accordions, process timeline, filters & form
└── assets/
    ├── fonts/                 # Creato Display .woff2 font weights
    └── images/                # Workstation previews, icons, portraits & studio mockups
```

## Deploy to Vercel (`vercel.app`)

1. Push this folder to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework Preset: **Other** (no build command needed; Output Directory `.`).
4. Click **Deploy**.

## Quick Customization Checklist

- **Hero Portrait:** Uncomment the `<img>` inside `.hero__portrait` in `index.html` with your portrait path.
- **CV Download:** Place your PDF resume at `assets/Ahmad-Raza-CV.pdf`.
- **Projects & Reviews:** Update project titles, images, and client testimonials in `#work` and `#testimonials`.
- **Contact Details:** Replace `hello@ahmadraza.dev`, `https://cal.id/rk-abir`, and social profile URLs in `index.html` and `scripts/main.js`.
