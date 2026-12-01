# Oakline Remodeling (concept site)

A portfolio concept for a **fictional** design-build remodeler in Austin, Texas.

## Run

    npm install
    npm run dev        # local development
    npm run typecheck
    npm run build      # static export to /out

## Deploy to Netlify

`netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
For correct social-card URLs, Netlify's `URL` variable is used automatically; set
`NEXT_PUBLIC_SITE_URL` to override it. The whole site is `noindex`.

## Where things live

| What | Where |
| --- | --- |
| Services, projects, reviews, areas, FAQs, posts | `content/*.ts` |
| Business details and the five process steps | `content/site.ts` |
| Photos and alt text (one entry per image) | `content/images.ts` |
| Design tokens: color, type, spacing, crops, motion, scrims | `app/globals.css` |
| Reference images | `references/` |

In headings stored as text, wrap the italic word in asterisks: `"Recent *rooms*"`.

## Placeholder content

- The business, reviews, rating ("5.0, 850+ reviewed"), project facts, warranty, timelines
  and payment terms are invented. Replace all of them before using this for a real company.
- Phone (555-01xx), email (`.example`) and license number are placeholders.
- Photos load from Unsplash's image CDN. Before/after pairs show **different rooms**,
  and the project pages say so.
- The contact form validates in the browser and goes to `/thank-you/`. Nothing is sent.
- If you swap a photo behind text, re-check that the text is still readable.
