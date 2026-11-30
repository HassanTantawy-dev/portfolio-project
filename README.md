# Hassan Tantawy — Portfolio

My personal portfolio: who I am, what I build, and where to find me.

**Live:** https://hassantantawy-dev.github.io/portfolio-project/

## What's inside

| Section | Content |
| :--- | :--- |
| Hero | Name, role and a short intro |
| Work | Six shipped projects with live and repository links |
| About | Background, focus and education |
| Skills | The stack I use day to day |
| Experience | Internships and training, plus education |
| Contact | Email, phone, GitHub, LinkedIn — and a working form |

The CV linked from the header and footer is a one-page, ATS-friendly PDF served from this repository.

## Built with

- **HTML5** with semantic markup and no framework
- **CSS3** — one hand-written stylesheet, custom properties, light and dark themes via `data-theme`
- **Vanilla JavaScript** — theme persistence, scroll progress, active-section nav, reveal-on-scroll and form validation
- **EmailJS** for the contact form, **Google Fonts** for Inter / Sora / JetBrains Mono

No build step, no bundler, no dependencies to install.

## Run it locally

```bash
git clone https://github.com/HassanTantawy-dev/portfolio-project.git
cd portfolio-project
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

```
index.html                  the whole page
Hassan_Tantawy_CV.pdf       one-page CV
css/site.css                all styles — tokens, layout, components, responsive
js/site.js                  theme, nav, scroll, reveal and contact form
img/                        portrait and project previews
```

## Notes

- Deployed with **GitHub Pages** from `main` — every push to `main` goes live.
- The theme follows the operating system on first visit and remembers the visitor's choice afterwards.
- The site respects `prefers-reduced-motion`.

---

**Hassan Tantawy** · [GitHub](https://github.com/HassanTantawy-dev) · [LinkedIn](https://www.linkedin.com/in/hassan-tantawy-39ab27363) · eng.hassantantawy@gmail.com
