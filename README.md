# oesterl.ing

Persönliche Webseite von Jan-Phillip Oesterling. Reines statisches HTML, ausgeliefert als
Cloudflare Workers Static Assets, genau wie die Peek-Mail-Seite.

```
public/
  index.html       Startseite auf Deutsch
  en/              Dieselben Seiten auf Englisch (Texte immer in beiden Sprachen ändern)
  site.css         Gestaltung für beide Sprachen
  site.js          Punktebild, Kopierknopf, Tastaturfokus
  impressum.html   Impressum und Datenschutz (erreichbar unter /impressum)
  404.html         Fehlerseite
  portrait.jpg     Foto, aus dem das Punkteraster entsteht
  og.png           Vorschaubild für geteilte Links
  fonts/           Anybody und Schibsted Grotesk (beide OFL)
  _headers         Sicherheits-Header (CSP erlaubt nur eigene Inhalte)
scripts/
  portrait.html    Wandelt ein Foto in das Punkteraster um
wrangler.jsonc     Worker-Konfiguration, Route oesterl.ing
```

## Idee

Die Domain liest sich wie ein Verb. „.ing“ steht fest, jeder Abschnitt bringt den passenden
Wortstamm mit. Eine Leinwand zeichnet mehrere Tausend Punkte, die sich beim Scrollen vom Porträt
in ein Bild pro Abschnitt umformen.

- **Neuer Abschnitt:** `<section>` mit `.stem` in beiden Sprachen anlegen, in `site.css` `--bg` und `--w` setzen (so breit,
  dass der Stamm `--stem` füllt) und in `drawings` (`site.js`) an derselben Stelle eine Zeichnung ergänzen.
- **Neues Foto:** `scripts/portrait.html` im Browser öffnen, quadratisches Foto wählen, die Kontur
  in `mask` anpassen und das Ergebnis in `site.js` als `FACE` eintragen.

## Lokal ansehen

```sh
npx wrangler dev        # oder: python3 -m http.server -d public
```

## Deployen

Jeder Push auf `main` geht über GitHub Actions live (`.github/workflows/deploy.yml`).
Von Hand geht es mit `npx wrangler deploy`.
