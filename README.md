# AI Phone website

The public Astro site presents the AI Phone Gateway and AI receptionist for
businesses that want to keep their current phone, SIM and number. It covers
call handling, the planned hardware purchase and software subscription, setup,
support and pilot access. It deploys independently on Cloudflare Workers Static
Assets.

## Develop and preview

Use Node 22.12.0, 24, or 26 and npm.

```sh
npm ci
npm run dev
```

Check and preview the production build locally:

```sh
npm run check
npm run build
npm run preview:workers
```

Open [the local Workers preview](http://127.0.0.1:8787/). It uses `dist/` and
the same routing rules as the planned Cloudflare deployment. `npm run preview`
serves the build with Astro's local preview server. Run `npm run check:workers`
after building to check Wrangler's configuration and asset bundle without
uploading it.

## Configure public links

Astro reads these public values from the environment at build time. Copy
`.env.example` to `.env` if you want to set them locally.

| Setting | Value |
| --- | --- |
| `PUBLIC_SITE_URL` | Approved public HTTPS origin, for example `https://ai-phone.example` |
| `PUBLIC_SUPPORT_URL` | Confirmed support `mailto:` or HTTPS URL |
| `PUBLIC_PILOT_URL` | Confirmed pilot enquiry `mailto:` or HTTPS URL |
| `PUBLIC_DASHBOARD_URL` | Confirmed platform sign-in URL when available |

The preview shows labeled example addresses and stays out of search indexes.
The three public site, support and pilot values enable canonical URLs
and indexing. Add the dashboard URL when the platform provides it.

Page copy lives in `src/pages/`. Support and pilot details are composed with
`src/content/site.ts`. Consider EmDash when editors need to publish from a
browser. The homepage uses built-in ImageGen assets. The brief for
`src/assets/gateway-concept.webp` was a photorealistic still life of an
unbranded compact matte gateway beside a business handset on an evergreen
counter, with warm window light. It is labeled as an illustration on the site.
`src/assets/bike-shop.webp` depicts a bike mechanic at work with a phone on
the counter.

## Preview the real dashboard sign-in

Set `PUBLIC_DASHBOARD_URL` in `.env` to the trusted HTTPS origin of the live
platform. Build and preview the site on your presentation computer.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open `http://127.0.0.1:4321/` and choose **Dashboard sign-in**. This opens the
same platform account and appliance workspace used by the Android app.

## Publish

Confirm the publishing domain, support and pilot destinations, and market,
handset and language claims before opening the site to the public. Pilot access
is by invitation. Confirm rates before publishing prices and approve the
gateway imagery for launch.

Use the dedicated `ai-phone-website` Worker in the account that owns the
approved domain. Add the confirmed host to `wrangler.jsonc` under `routes`
with `"custom_domain": true`. Set the build values above and run
`npm run build:release` to check them. The release build requires the HTTPS
site origin and actionable support and pilot destinations. Run `npm run deploy`
with Wrangler authenticated to that account when the release is approved. Check the
product, setup and support pages on the custom domain after deploying.
The site only requires the prebuilt static assets. The configuration keeps
the default workers.dev and version preview URLs disabled.
See [Astro on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/#if-you-have-a-static-site)
and [Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#set-up-a-custom-domain-via-wrangler).
