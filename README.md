# composr.

A Next.js and React landing page for independent artists. The homepage includes a scroll-driven artwork tunnel, an interactive example artist site, and an early-access waitlist. The page uses locally served Playwrite US Trad, Manrope, and DM Sans. Framer Motion animates the tunnel, the interactive demo, and the FAQ. Only Coda uses WebGL, with a small canvas that pauses when it leaves view. Reduced-motion mode shows a static hero and mascot.

## Local development

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` to check the code or `npm run build` followed by `npm start` to serve a production build.

## Waitlist

The form validates and deduplicates addresses on the server. On a local or self-hosted Node.js server, entries are stored privately in `.data/waitlist/` by default. Set `WAITLIST_DIRECTORY` to use a persistent directory of your choice.

For Vercel, set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from your [Upstash Redis database](https://upstash.com/docs/redis/features/restapi). The server records one entry per normalized email in the `composr:waitlist` hash. Export it with `HSCAN composr:waitlist 0` and paginate until the returned cursor is `0`. The form collects addresses for early access and sends no email by itself.

## Project structure

- `app/` holds Next.js routes, the branded 404, and global styles. `app/globals.css` is the Tailwind entry and loads the prebuilt Astryx styles.
- `components/landing/` holds the hero, features, workflow, and waitlist.
- `components/site/` holds the shared navigation and footer.
- `components/ui/` holds shared UI such as `ShaderAnimation`. The shadcn CLI uses the location configured as `aliases.ui` in `components.json`.
- Import product icons from [Gravity UI](https://gravity-ui.com/icons). When adding a shadcn registry component, use Gravity UI equivalents for any icons it brings in.
