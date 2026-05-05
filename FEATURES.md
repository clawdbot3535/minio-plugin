# Feature Roadmap

## Current Features

- [x] Elemente aus Figma als PNG exportieren
- [x] Upload zu S3-kompatiblen Diensten (MinIO, AWS S3, R2, etc.)
- [x] UI-Konfiguration (Endpoint, Keys, Bucket, Region)
- [x] CORS-fähiger Proxy-Server

## Geplante Features

### Export-Optionen

- [ ] **Skalierung wählbar** – @1x, @2x, @3x oder Custom
- [ ] **Format wählbar** – PNG, JPG (mit Qualitäts-Slider), SVG, WebP
- [ ] **Figma-Standardnamen** – Option: Layer-Name oder Custom-Prefix verwenden

### Upload & Organisation

- [ ] **LocalStorage-Speicherung** – letzte Config speichern, nicht jedes Mal eingeben
- [ ] **Mehrere Profile** – verschiedene S3-Dienste als Profil abspeichern
- [ ] **Auto-Bucket-Erstellung** – Bucket automatisch erstellen wenn nicht vorhanden
- [ ] **Ordnerstruktur** – nach Datum, Projekt oder Layer-Hierarchie organisieren
- [ ] **Duplikat-Prüfung** – nur hochladen wenn Datei neu oder geändert
- [ ] **Übersicht hochgeladener Dateien** – Liste mit URLs nach Upload

### UX Verbesserungen

- [ ] **Fortschrittsanzeige** – ProgressBar statt Text-Status
- [ ] **Vorschau der Export-Dateien** – Thumbnails vor Upload anzeigen
- [ ] **Drag & Drop** – auch einzelne Bild-Files in Plugin ziehen können
- [ ] **Keyboard Shortcuts** – Schnellauswahl von Skalierung/Format

### Server / Infrastruktur

- [ ] **Docker-Image für Proxy** – einzeiliger Start via `docker run`
- [ ] **Presigned URLs** – direkte Uploads ohne Proxy (Client → MinIO via presigned URL)
- [ ] **Batch-Export** – alle Elemente auf einer Page gleichzeitig
- [ ] **Webhook nach Upload** – z.B. Slack-Notification oder CDN-Purge

### Weitere Ideen

- [ ] **Auto-URLs in Clipboard** – nach Upload Link automatisch kopieren
- [ ] **Design Tokens Export** – Farben, Spacing, etc. als JSON zu S3
- [ ] **Git-Integration** – Assets zusätzlich zu Git Repo pushen
- [ ] **Versionierung** – automatische Versionsnummern in Dateinamen
