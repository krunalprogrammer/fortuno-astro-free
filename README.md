# Fortuno — Finance & Consulting Astro Theme

Fortuno is a multi-page marketing theme for finance, investment and consulting businesses, built with [Astro 7](https://astro.build). It includes a home page with an animated hero slider, plus About, Services, Careers and Contact pages. Scroll-in animations use GSAP, and the carousels use Swiper.

## Pages

| Route | Contents |
| :-- | :-- |
| `/` | Hero slider, intro + services carousel, stats, industry tabs, features, accordion, testimonial + logo marquee, call to action |
| `/about` | Hero, company story, rotating "core values", leadership, clients marquee, join-the-team CTA |
| `/service` | Services list with a sticky in-page menu (scroll-spy), industries, testimonial |
| `/careers` | Hero, mission, culture tabs, open positions |
| `/contact` | Enquiry form, address / phone / email, social links |

Every page shares the same navbar (with a slide-over menu on tablet and mobile) and footer.

## Getting started

```sh
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Preview the production build locally |

Requires Node.js 22.12 or newer.

## Tech stack

- **Astro 7**: static output, one `.astro` component per section, no UI framework
- **GSAP + ScrollTrigger**: scroll reveals, hero slide intros, marquee, word loop, accordion and menu motion
- **Swiper**: hero slider and services carousel
- **@astrojs/sitemap**: generates `sitemap-index.xml` at build time
- Plain CSS (no Tailwind); fonts are Outfit (Google Fonts) and Satoshi (self-hosted)

## Project structure

```text
public/
  images/            All theme images (logos, photos, icons)
  fonts/             Satoshi variable font
src/
  layouts/
    BaseLayout.astro SEO/meta tags, fonts, navbar + footer, global scripts
  pages/             One file per route (index, about, service, careers, contact)
  components/
    Navbar.astro, Footer.astro, Testimonial.astro, TrustedBy.astro,
    PlayButton.astro (video modal), MissionWidget.astro, ArrowIcon.astro
    home/ about/ service/ careers/ contact/   Page sections
  scripts/
    reveal.js        Scroll-in animations driven by utility classes
    animations.js    Shared GSAP helpers (rotating badge, link underline)
    tabs.js          Accessible tabs
  styles/
    global.css       Imports the files below in order
    normalize.css    CSS reset
    base-framework.css  Layout/utility framework (containers, nav, tabs, buttons)
    fortuno.css      Theme styles: colours, typography, every section
    site.css         Styles for the interactive pieces (sliders, accordion, modal…)
```

## Customising

- **Site URL**: set `site` in `astro.config.mjs` to your domain. Canonical URLs, Open Graph tags and the sitemap use it.
- **Page titles, descriptions and social images**: pass `title`, `description` and `image` to `BaseLayout` at the top of each page in `src/pages/`.
- **Colours and fonts**: edit the CSS variables in the `:root` block at the top of `src/styles/fortuno.css` (`--colors--blue`, `--colors--heading`, `--fonts--heading`, …).
- **Navigation**: edit the `links` array in `src/components/Navbar.astro`, and the link columns in `src/components/Footer.astro`.
- **Content**: text lives directly in the section components. Repeated items (hero slides, service cards, logos, core values) are data arrays in each component's frontmatter.
- **Scroll animations**: add a class such as `fade-in-200-ms`, `slide-in-from-bottom-300-ms`, `slide-in-from-left-200-ms` or `slide-in-from-right-200-ms` to any element. The number is the delay in ms.
- **Contact form**: the form is static and shows a success message on submit. To make it live, add an `action` attribute pointing at your form service (for example Formspree, Netlify Forms or your own endpoint) in `src/components/contact/ContactForm.astro`.
- **Video**: change `videoId` on `<PlayButton />` to any YouTube video ID.

All people, companies, phone numbers and addresses in the demo content are placeholders. Emails use `example.com`.

## License

Theme code is released under the [MIT License](./LICENSE). Photos and illustrations are for demo purposes; replace them with your own before launch.
