# Portfolio

A Next.js portfolio that presents a professional profile, featured projects, work experience, and social links. Portfolio content is delivered by Contentful and rendered in the application.

## Tech stack

- Next.js 15
- React 19
- TypeScript 5
- Tailwind CSS 4
- Contentful Delivery API

---

## Developing this project

This portfolio is a Next.js application. Its public profile, projects, work history, and social links are loaded from Contentful. See [GLOSSARY.md](./GLOSSARY.md) for the project's domain terms.

### Prerequisites

- Node.js supported by Next.js 15. The repository does not pin a Node.js version.
- pnpm, as indicated by the included `pnpm-lock.yaml`.

### Local setup

1. Install dependencies:

   ```sh
   pnpm install
   ```

2. Create `.env.local` in the repository root with your Contentful credentials:

   ```dotenv
   CONTENTFUL_SPACE_ID=your-contentful-space-id
   CONTENTFUL_DELIVERY_TOKEN=your-contentful-delivery-token
   ```

   Add `CONTENTFUL_REVALIDATE_SECRET` only if you are configuring the revalidation webhook. `.env.local` is ignored by Git; do not commit credentials.

3. Start the development server:

   ```sh
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required for | Purpose |
| --- | --- | --- |
| `CONTENTFUL_SPACE_ID` | Required by the app | Identifies the Contentful space containing the portfolio entry. |
| `CONTENTFUL_DELIVERY_TOKEN` | Required by the app | Authenticates read requests to Contentful. |
| `CONTENTFUL_REVALIDATE_SECRET` | Optional; webhook only | Shared secret required when using the revalidation webhook. |

Set the required Contentful values in `.env.local` for local development and in your hosting environment when deploying. Set `CONTENTFUL_REVALIDATE_SECRET` in both places only when configuring the webhook. Local environment files are ignored by Git; never commit actual values.

### Common commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the local development server. |
| `pnpm build` | Create a production build. |
| `pnpm start` | Serve the production build locally. Run `pnpm build` first. |
| `pnpm lint` | Run the Next.js linter. |

### Content flow and source map

`app/page.tsx` requests the portfolio entry through `lib/contentful-client.ts`, which fetches it and its linked entries from Contentful. `components/ui/templates/menu-bar.tsx` reads the linked profile, projects, work experience, social links, and banner, then uses `lib/contentful-utils.ts` to transform linked entries into application-facing values consumed by the page's UI sections.

- `app/` contains the home page, root layout, styles, and the revalidation endpoint.
- `components/ui/` contains the page templates and reusable interface components.
- `lib/` contains Contentful access and data transforms, plus theme utilities.
- `contentful/types/` contains generated Contentful types; `types/` contains application-facing types.
- `next-sitemap.config.js` configures sitemap and robots output.

Generated Contentful types describe generated models, but are not a complete description of the runtime contract: some generated models are unused, and the application also declares types for linked entries it consumes. When changing Contentful content, check the client, application types, transforms, and `menu-bar.tsx` together rather than assuming every generated type is used at runtime.

## Contentful revalidation webhook

Publishing in Contentful can refresh the site through `POST /api/revalidate`, which validates the shared secret and revalidates `/`.

1. Set `CONTENTFUL_REVALIDATE_SECRET` to a long random string in `.env.local` and in your hosting environment.
2. In Contentful, go to **Settings → Webhooks → Add Webhook**:
   - **URL:** `https://your-public-domain/api/revalidate` (replace the hostname with your site's public HTTPS domain)
   - **Triggers:** Entry and Asset → Publish, Unpublish, Delete
   - **Header:** `x-revalidate-secret`, with the same value as `CONTENTFUL_REVALIDATE_SECRET`
3. Save, publish an entry or asset, and check the webhook's **Activity log** for a `200` success response. Requests with a missing or incorrect secret receive `401 Unauthorized`.
