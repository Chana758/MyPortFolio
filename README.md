# Sam Channa: Developer Portfolio

My personal portfolio: who I am, my skills, the projects I have built, my education and certificates, and a contact form.

Built with **Vue 3** (Composition API), **Vite** and **Tailwind CSS 4**.

**Live:** [my-port-folio-ten-red.vercel.app](https://my-port-folio-ten-red.vercel.app)

![Portfolio home](docs/screenshot.jpg)

---

## Features

- Sections: About, Skills, Projects, Education & Certificates, Contact.
- **Projects** with a filter (All / Full-stack / Frontend), tech tags, live demo and code links.
- **Certificates** with a photo you can open in full size.
- **Contact form** that sends messages through [Web3Forms](https://web3forms.com), so no backend is needed.
- **Download CV** button.
- Light and dark mode, saved in the browser.
- Smooth scrolling, the active section is highlighted in the menu, and sections fade in on scroll.
- Responsive layout for phones, tablets and desktops.

---

## Edit the content

All text lives in `src/data/`, so you don't need to touch the components to update the site.

| File | Content |
|---|---|
| `profile.js` | Name, role, tagline, About text, contact links, CV path |
| `skills.js` | Skill groups |
| `projects.js` | Projects, tags, demo and code links |
| `experience.js` | Education timeline and certificates |

Images are in `src/assets/`. The CV file goes in `public/` (the path is `resumeUrl` in `profile.js`).

---

## Project structure

```
src/
├── components/       # Navbar, ProjectCard, SectionHeading, ThemeToggle, ui/ (Badge, Button, Card)
├── composables/      # useTheme, useReveal, useSmoothScroll, useIntersectionObserver
├── data/             # all the text and links (see above)
├── views/            # one file per section: Hero, About, Skills, Projects, Experience, Contact
├── App.vue
└── main.js
```

---

## Run locally

```bash
git clone https://github.com/Chana758/MyPortFolio.git
cd MyPortFolio
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
```

---

## Author

**Sam Channa**, ITE student at the Royal University of Phnom Penh

- GitHub: [@Chana758](https://github.com/Chana758)
- Telegram: [@CHANNA_SM](https://t.me/CHANNA_SM)
- Email: csam26176@gmail.com
