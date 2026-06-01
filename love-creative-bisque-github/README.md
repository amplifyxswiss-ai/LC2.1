# LOVE Creative Café — Website

Statische Website (HTML/CSS/JS, kein Build-Schritt). Bereit für **Vercel** / **GitHub**.

## Struktur
```
.
├── index.html        → die Seite
├── styles.css        → alle Styles
├── script.js         → Navigation, FAQ, Animationen, Cookie-Banner
├── favicon.svg       → Favicon (LO/VE)
├── images/           → alle Fotos
├── vercel.json       → Caching- & Security-Header, saubere URLs
├── robots.txt
└── sitemap.xml
```

## Auf GitHub hochladen (von 0)
1. Neues, **leeres** Repository erstellen.
2. „Add file" → „Upload files".
3. **Alle Dateien UND den `images`-Ordner** zusammen reinziehen.
4. Prüfen, dass **`index.html` ganz oben** liegt (nicht in einem Unterordner) → „Commit changes" auf `main`.

## Auf Vercel deployen
- Repository auf Vercel importieren → **Framework Preset „Other"**, Build Command **leer**, Output Directory **leer (Root)** → Deploy.
- Bei verbundenem Git deployt jeder Push auf `main` automatisch in Production.
- **Root Directory** in den Vercel-Settings muss **leer** sein (Dateien liegen im Root).

## Vor dem Live-Gang anpassen
- **WhatsApp-Nummer:** in `index.html` überall `41XXXXXXXXX` durch die echte Nummer ersetzen (Format z. B. `41791234567`).
- **Telefonnummer:** `+41 XX XXX XX XX` ersetzen.
- **Hinweis (oben):** Sobald geöffnet, den rosa Balken-Text (`<div class="topbar">…</div>`) anpassen.

## Bearbeiten
- Texte/Preise → `index.html`
- Farben/Design → `styles.css` (Variablen unter `:root`)
- Fotos → Dateien in `images/` ersetzen (gleiche Namen behalten)

© 2026 LOVE Creative GmbH
