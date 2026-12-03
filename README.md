# Learn from a stranger

Website des Podcasts, gebaut mit [Astro](https://astro.build), gehostet auf Cloudflare Pages.

- Episoden: `src/content/episodes/*.md`
- Rezepte (Pantry): `src/content/pantry/*.md`
- Bilder: `public/images/`
- Alte Squarespace-Adressen: `public/_redirects`

Neue Episode: Markdown-Datei mit `title`, `date`, `cover`, `spotify` im Kopf anlegen, committen, Cloudflare baut automatisch.

```
npm install
npm run dev
```

Cloudflare Pages: Build command `npm run build`, Output `dist`.
