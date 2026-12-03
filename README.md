# Learn from a stranger

Website des Podcasts, gebaut mit [Astro](https://astro.build), gehostet auf Cloudflare Workers.

- Episoden: `src/content/episodes/*.md`
- Rezepte (Pantry): `src/content/pantry/*.md`
- Bilder: `public/images/`
- Alte Squarespace-Adressen: `public/_redirects`

Neue Episode: Markdown-Datei mit `title`, `date`, `cover`, `spotify` im Kopf anlegen, committen, Cloudflare baut automatisch.

```
npm install
npm run dev
```

Cloudflare Workers (statische Assets, siehe `wrangler.jsonc`): Build command `npm run build`, Deploy command `npx wrangler deploy`.
