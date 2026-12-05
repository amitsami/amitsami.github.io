# Amit Hasan Sami | Interactive 3D Portfolio

An interactive 3D (React Three Fiber) portfolio of **Amit Hasan Sami**, a student working on Explainable AI,
network intrusion detection, cybersecurity and cloud security.

- GitHub: https://github.com/amitsami
- LinkedIn: https://www.linkedin.com/in/amit-hasan-sami-5128bb2a1

## Credits and license

This site is built on top of the open-source **portfolio-itom** project by **Tomasz "ITom" Szmajda**
(https://github.com/ITomPoland/portfolio-itom). The code is MIT licensed, see [LICENSE](LICENSE), and the
original copyright notice must stay in the repository.

The original author states that his personal assets (3D textures, images, sounds, avatar artwork and copywriting)
are **not** licensed for reuse without his explicit permission. Textures that carried his branding were replaced in this
project (skill balloons, project cards, journey islands, social image, favicon), but the remaining artwork
(corridor, rooms, avatar, doors, sounds) is still his. Before publishing, either get his permission or replace
those assets with your own or properly licensed ones.

## Quick start

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist
```

## Where to edit your content

| What | File |
| --- | --- |
| SEO text, JSON-LD, `llms.txt`, FAQ, domain (`SITE_URL`) | `seo-data.js` |
| Gallery projects (cards) | `src/components/canvas/rooms/Gallery/GalleryRoom.jsx` (`FALLBACK_PROJECTS`) |
| Skill balloons | `src/components/canvas/rooms/About/InfiniteSkyManager.jsx` (`BALLOON_CONFIG`) |
| About milestones and intro text | `AboutRoom.jsx` and `InfiniteSkyManager.jsx` |
| Studio monitors (empty for now) | `src/components/canvas/rooms/Studio/contentData.js` |
| Awards (empty for now) | `AWARDS_DATA` in `InfiniteSkyManager.jsx` |
| Social links and email | `src/components/canvas/rooms/Contact/ContactRoom.jsx` |
| Link-in-bio page (`/start`) | `public/start/index.html` |

Sanity CMS is disabled by default. Set `VITE_SANITY_PROJECT_ID` to a valid Sanity project ID to enable it; otherwise,
the site uses the local data above.

## Contact form

The contact form uses [Web3Forms](https://web3forms.com). Create your own access key and add it as `VITE_WEB3FORMS_KEY`
in a local `.env` file (and in your hosting dashboard). Add your deployed domain to `ALLOWED_ORIGINS` in
`src/components/canvas/rooms/Contact/MessagePaper.jsx`. Analytics (PostHog) is optional: set `VITE_POSTHOG_KEY` and
`VITE_POSTHOG_HOST`, or remove the `posthog.init` call in `src/App.jsx`.

## GitHub Pages deployment

Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the production build to
`https://amitsami.github.io/`. To enable the contact form, add a repository Actions secret named
`VITE_WEB3FORMS_KEY` with your Web3Forms access key.
