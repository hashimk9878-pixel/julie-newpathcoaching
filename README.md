# A New Path — Life & Grief Coaching

Website for **Julie Foster, A New Path Life & Grief Coaching** (Hanover, Massachusetts): grief coaching, life transitions coaching, groups and workshops.

This is the full rebuild of anewpathcoaching.com, built from the approved design. All 15 pages are here, matching the design canvas pixel for pixel at desktop width and laid out for phones.

## Stack

The same stack Lovable uses, so the project can move into Lovable as is:

- [Vite](https://vitejs.dev) + [React 18](https://react.dev) + TypeScript
- [React Router](https://reactrouter.com) for pages
- [Tailwind CSS](https://tailwindcss.com) with the brand colours set up as utilities
- [GSAP](https://gsap.com) + ScrollTrigger for the home page animation

## Run it

Needs Node 18 or newer.

```sh
npm install
npm run dev       # http://localhost:8080
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the built site
```

## Pages

| Page | Route | File |
| --- | --- | --- |
| Home | `/` | `src/pages/Home.tsx` |
| About | `/about` | `src/pages/About.tsx` |
| Coaching | `/coaching` | `src/pages/Coaching.tsx` |
| Life Transitions Coaching | `/life-transitions-coaching` | `src/pages/LifeTransitions.tsx` |
| Grief Coaching | `/grief-coaching` | `src/pages/GriefCoaching.tsx` |
| Groups & Organizations | `/groups` | `src/pages/Groups.tsx` |
| Workshops & Events | `/events` | `src/pages/Events.tsx` |
| Resources | `/resources` | `src/pages/Resources.tsx` |
| Blog | `/blog` | `src/pages/Blog.tsx` |
| Gift Certificates | `/gift-certificates` | `src/pages/GiftCertificates.tsx` |
| Book a Discovery Call | `/book` | `src/pages/BookCall.tsx` |
| Contact | `/contact` | `src/pages/Contact.tsx` |
| Privacy Policy | `/privacy-policy` | `src/pages/PrivacyPolicy.tsx` |
| Terms & Conditions | `/terms` | `src/pages/Terms.tsx` |
| Page not found | any other URL | `src/pages/NotFound.tsx` |

## Project structure

```
public/
  images/                 photos, logos, book covers, BOSS award seal
  favicon.png
src/
  App.tsx                 routes
  main.tsx                entry point
  components/
    Header.tsx            logo, navigation, Book a free call, phone menu
    Footer.tsx            newsletter signup, links, contact details
    PostList.tsx          blog post cards
    ScrollToTop.tsx       new pages start at the top (or at a #section)
  data/
    posts.ts              blog posts and topics
  lib/
    assets.ts             img(): image URLs that respect the base path
  hooks/
    usePageTitle.ts       sets the browser tab title per page
  pages/                  one file per page
  styles/
    brand.css             the design system: colour tokens, type, buttons, cards, 3D books
    home.css              home page only
    life-transitions.css  Life Transitions page only
  index.css               Tailwind
```

## Brand

| Colour | Hex | Used for |
| --- | --- | --- |
| Signature Teal | `#3B9AA0` | Main brand colour: page heroes, the One step at a time section |
| Deep Ocean | `#235B60` | Headings, footer, dark sections, button hover |
| Muted Terracotta | `#D68C72` | Buttons, with a dark label |
| Soft Honey | `#E9C985` | Small details: path dots, stones, bullets |
| Warm Sand | `#E7DED2` | Alternating section backgrounds |
| Soft Ivory | `#F8F5EF` | Page background, cards, header |
| Charcoal Teal | `#263D3E` | Body text |

Three extra shades keep text readable to WCAG AA: `#16292A` for small text on teal and for button labels, `#4F6162` for secondary text, and `#DDD3C5` for divider lines. Every text and background pair on every page passes WCAG AA.

- **CSS variables** live at the top of `src/styles/brand.css` (`--color-primary`, `--color-primary-dark`, `--color-accent`, ...).
- **Tailwind utilities** use the same colours: `bg-teal`, `text-ocean`, `bg-terracotta`, `bg-sand`, `bg-ivory`, `text-charcoal`, `text-muted`, plus `font-serif` and `font-sans`.
- **Fonts:** Cormorant Garamond for headings and Nunito Sans for body text, loaded from Google Fonts in `index.html`.

Tailwind's base reset (preflight) is switched off in `tailwind.config.ts`, so the hand-built styles look exactly like the design. Tailwind utility classes still work everywhere.

### Motion

- **Every page hero** (`src/hooks/useHeroMotion.ts`): the words rise in one after another, photo heroes ease out of a slow zoom, the path drawings draw themselves while the stepping stones pop in and then drift gently, and side pictures slide in. Plays once on page load.
- **Home, One step at a time:** a dotted path draws itself and the three stepping stones appear in turn, once, when the section scrolls into view (GSAP ScrollTrigger).
- **Life Transitions:** illustrated footprints walk up into the beach photo, one step at a time, when they scroll into view.
- **Grief Coaching:** 3D books (CSS) that turn slightly on hover.

All of this is skipped for visitors who have reduced motion turned on, and the home page animation is skipped on phones.

## Before launch

These parts are designed but not connected yet:

- [ ] **Book a call:** the Acuity Scheduling calendar goes in the box on `/book` (`#scheduler`).
- [ ] **Contact form** (`/contact`) and **newsletter signup** (footer): connect them to the email or CRM tool Julie uses.
- [ ] **Gift certificates:** the "Buy" buttons need a checkout link (Square, Stripe or the store Julie uses).
- [ ] **In the media** (Home and About): replace the `#media` links with links to each article and podcast.
- [ ] **Resources:** replace the `#resources` links with each organization's website.
- [ ] **Workshops & events:** add upcoming events (the page shows an empty state for now).
- [ ] **Privacy Policy and Terms:** carry over the full text from the current site, review it with Julie and update the dates.
- [ ] **Blog:** add posts to `src/data/posts.ts`. The page shows placeholder cards until the list has posts, and the topic filters already work.

## Moving into Lovable

Lovable can't import an existing GitHub repository directly. Connecting a Lovable project to GitHub always creates a new repository, and commits pushed to that repository sync back into Lovable. So:

1. Create a new, blank project in Lovable.
2. In the project, connect GitHub. Lovable creates a new repository for it.
3. Clone that new repository, replace its contents with the files from this repository, then commit and push to its default branch.
4. Lovable picks up the push, and from then on Lovable and GitHub stay in sync.

## Preview on GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds the site and publishes it to GitHub Pages on every push to `main`. It can also be run by hand from the Actions tab.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The site is then at:

**https://hashimk9878-pixel.github.io/julie-newpathcoaching/**

The workflow builds for that sub-folder (`BASE_PATH=/<repo-name>/`). Image paths go through `img()` in `src/lib/assets.ts` and the router uses the same base, so the site works in a sub-folder or at the root of a domain.

## Hosting elsewhere

`npm run build` outputs a static site to `dist/`, which runs on any static host (Netlify, Vercel, Cloudflare Pages and others). The pages use client-side routing, so set the host to serve `index.html` for every route. On Netlify that's a `_redirects` file with `/* /index.html 200`.
