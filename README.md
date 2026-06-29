# Sternencrew Redesign

Statische Website fuer Sternencrew e.V. mit Sidebar-Navigation, sauberen Unterseiten,
Shop-Abspruengen zu RedBubble und Ludothek-Embed ueber Gameshelf.

Die Seite ist unabhaengig von der alten WordPress-Instanz. Sie benoetigt keine
WordPress-Templates, keine WordPress-Datenbank, keine Plugins, kein PHP und keine
`wp-content`-Dateien vom alten Server.

## Lokal starten

```bash
npm start
```

Danach im Browser oeffnen:

```text
http://localhost:4173
```

Der Node-Server ist nur fuer die lokale Vorschau gedacht. Fuer IONOS wird Node.js
nicht benoetigt.

## Deployment auf IONOS Webspace

Diese Seite braucht keinen Build-Schritt und keine Node.js-Laufzeit auf dem Server.

Diese Dateien und Ordner muessen per FTP/SFTP in das Webspace-Zielverzeichnis:

```text
.htaccess
index.html
app.js
styles.css
assets/
```

Wichtig: Die Datei `.htaccess` ist versteckt. Im FTP-Programm muss die Anzeige
versteckter Dateien aktiviert sein, damit sie mit hochgeladen wird.

Danach funktionieren direkte URLs wie:

```text
https://deine-domain.de/
https://deine-domain.de/ludothek/
https://deine-domain.de/merchandise/
```

## Assets und Git

Die Bilddateien im Ordner `assets/` sind fuer den Betrieb auf IONOS erforderlich,
werden aber bewusst nicht ins Git-Repo aufgenommen. Sie sind in `.gitignore`
ausgeschlossen.

Vor einem Deployment muss der lokale Ordner `assets/` trotzdem mit auf den
Webspace hochgeladen werden. Ohne diesen Ordner fehlen Produktbilder, Galerie und
Hero-Bild.

## Bewusst externe Funktionen

Die Website haengt nicht an WordPress. Einige Funktionen bleiben absichtlich
extern, weil sie auch auf der Originalseite externe Dienste sind:

- Shop-Produkte oeffnen direkt RedBubble.
- Die Ludothek ist als Gameshelf-Iframe eingebunden:
  `https://gameshelf.io/user/sternencrew?...`
- Mitgliedschaft und Kuendigung oeffnen die Vereinsantrag-Formulare.
- Mail-Links oeffnen das lokale E-Mail-Programm.

## Dateien

- `index.html` - App-Shell
- `styles.css` - Design und responsives Layout
- `app.js` - Seiteninhalte, Routing und Interaktionen
- `assets/` - lokale Bilder fuer Deployment, aber nicht im Git-Repo
- `.htaccess` - IONOS/Apache-Fallback fuer saubere URLs
- `server.js` - optionale lokale Vorschau
- `package.json` - lokales Start-Script