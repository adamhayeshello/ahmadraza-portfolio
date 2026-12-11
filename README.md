# Ahmad Raza — Web Developer Portfolio (AR.)

Complete, zero-dependency, **Vercel-ready** portfolio website built in pure
HTML5, CSS3, ES6 JavaScript, and WebGL/WebGL2. Dark premium visual identity
with smooth modern animations (ReactBits-inspired, implemented in vanilla
CSS/JS — no build step).

Live: https://ahmadrazaa.vercel.app/

## Project Structure

```
ahmadraza-portfolio/
├── index.html                  # Home (hero to footer)
├── about.html / services.html  # Inner pages, same visual identity
├── work.html / contact.html    # Projects + contact form (inquiry to Gmail)
├── vercel.json                 # Clean URLs + asset caching
├── README.md
├── styles/
│   ├── tokens.css              # Fonts, palette & design tokens
│   ├── global.css              # Reset, typography, preloader, header
│   ├── sections.css            # Hero, About, Main Services, Approach
│   ├── sections-complete.css   # Work, Stack, Testimonials, FAQ, Contact, Footer
│   ├── enhancements.css        # Animation layer + upgraded footer
│   └── pages.css               # Inner-page layouts
├── scripts/
│   ├── shader.js               # WebGL hero background smoke shader
│   ├── ghost-fibers.js         # WebGL2 backdrop for Services
│   ├── main.js                 # Preloader, reveals, accordions, filters, form
│   ├── enhancements.js         # Scroll progress, spotlight, magnetic, marquee
│   └── form.js                 # Contact form -> Gmail inbox via FormSubmit
└── assets/
    ├── fonts/                  # Creato Display .woff2 weights
    └── images/                 # Portraits, project & service images
```

## Animations included

- Preloader curtain, WebGL hero shader, ghost-fibers backdrop
- Hero title line reveal with blur-in + gradient shine
- Scroll-triggered word/char reveals, counters, approach timeline
- Staggered fade-up reveals, spotlight hover glow on cards
- Magnetic buttons, skills marquee, scroll progress bar
- Work filters, services & FAQ accordions, rolling link text
- `prefers-reduced-motion` respected

## Deploy to Vercel

Push to GitHub — Vercel auto-deploys. Framework Preset: **Other**,
no build command, Output Directory: `.`

## Customization checklist

- [ ] Real email: replace `hello@ahmadraza.dev` in `index.html` + `scripts/main.js`
- [ ] Socials: add real LinkedIn / Instagram URLs (GitHub is already linked)
- [ ] Projects & testimonials: confirm names, images and reviews are real
- [ ] CV: add `assets/Ahmad-Raza-CV.pdf` and a download button if wanted
