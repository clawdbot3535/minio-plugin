# Feature Roadmap

## Current Features

- [x] Elemente aus Figma als PNG exportieren (2x)
- [x] Direkt-Upload zu SeaweedFS Filer (ohne Proxy)
- [x] Basic Auth Authentifizierung
- [x] UI-Konfiguration (Filer-URL, Auth, Pfad)

## Geplante Features

### Export-Optionen

- [ ] **Skalierung wählbar** – @1x, @2x, @3x oder Custom
- [ ] **Format wählbar** – PNG, JPG (mit Qualitäts-Slider), SVG, WebP
- [ ] **Figma-Standardnamen** – Option: Layer-Name oder Custom-Prefix verwenden

### Upload & Organisation

- [ ] **Config-Save** – letzte Filer-Config via `figma.clientStorage` speichern
- [ ] **Mehrere Profile** – verschiedene Filer-Endpoints als Profil abspeichern
- [ ] **Ordnerstruktur** – nach Datum, Projekt oder Layer-Hierarchie organisieren
- [ ] **Duplikat-Prüfung** – per `HEAD`-Request vor `PUT` checken ob Datei existiert
- [ ] **Überschreib-Schutz** – Option, vorhandene Dateien nicht zu überschreiben
- [ ] **Übersicht hochgeladener Dateien** – Liste mit URLs nach Upload

### UX Verbesserungen

- [ ] **Fortschrittsanzeige** – ProgressBar statt Text-Status
- [ ] **Vorschau der Export-Dateien** – Thumbnails vor Upload anzeigen
- [ ] **Drag & Drop** – auch einzelne Bild-Files in Plugin ziehen können
- [ ] **Keyboard Shortcuts** – Schnellauswahl von Skalierung/Format
- [ ] **Auto-URL in Clipboard** – nach Upload Link automatisch kopieren

### Auth & Sicherheit

- [ ] **Token-Auth** – statt Basic Auth einen Bearer-Token unterstützen (für JWT-Setups)
- [ ] **Credentials-Verschlüsselung** – Passwort nur verschlüsselt in `clientStorage`

### Weitere Ideen

- [ ] **Design Tokens Export** – Farben, Spacing, etc. als JSON zum Filer
- [ ] **Versionierung** – automatische Versionsnummern in Dateinamen
- [ ] **Webhook nach Upload** – z.B. Slack-Notification oder CDN-Purge
