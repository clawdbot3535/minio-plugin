# Figma S3/MinIO Asset Uploader

Figma Plugin um ausgewählte Elemente direkt als PNG zu S3-kompatiblen Diensten hochzuladen.

## Unterstützte Dienste

- MinIO
- AWS S3
- Cloudflare R2
- DigitalOcean Spaces
- Backblaze B2
- Alle S3-kompatiblen Services

---

## Installation

### Voraussetzung

- **Node.js** (v18+) installiert
- **Figma Desktop App** (die Web-Version blockiert localhost-Verbindungen)
- Ein laufender **S3/MinIO Server**

### 1. Proxy-Server starten

```bash
# In den Plugin-Ordner wechseln
cd figma-minio-plugin

# Abhängigkeiten installieren
npm install

# Proxy-Server starten
node proxy-server.js
```

Der Server läuft auf `http://localhost:3456`. Das Terminal-Fenster muss offen bleiben.

### 2. MinIO starten (falls noch nicht vorhanden)

```bash
docker run -d \
  -p 9000:9000 \
  -p 9001:9001 \
  --name minio \
  -e MINIO_ROOT_USER=minioadmin \
  -e MINIO_ROOT_PASSWORD=minioadmin \
  -v ~/minio-data:/data \
  minio/minio server /data --console-address ":9001"
```

- **API**: `http://localhost:9000`
- **Console**: `http://localhost:9001`
- Bucket erstellen über die Console oder mit `mc mb minio/assets`

### 3. Plugin in Figma installieren

1. **Figma Desktop App** öffnen
2. Menü: **Plugins** → **Development** → **Import plugin from manifest...**
3. `manifest.json` aus dem `figma-minio-plugin` Ordner auswählen
4. Plugin erscheint unter **Plugins** → **MinIO Asset Uploader**

---

## Nutzung

1. Ein oder mehrere Elemente in Figma auswählen (Layer, Frames, etc.)
2. Plugin starten: **Plugins** → **MinIO Asset Uploader**
3. S3 Konfiguration eingeben:

| Feld | MinIO (lokal) | AWS S3 | Cloudflare R2 |
|------|---------------|--------|---------------|
| Endpoint | `localhost` | `s3.amazonaws.com` | `<account>.r2.cloudflarestorage.com` |
| Port | `9000` | `443` | `443` |
| SSL | Nein (HTTP) | Ja (HTTPS) | Ja (HTTPS) |
| Access Key | `minioadmin` | dein Key | dein Key |
| Secret Key | `minioadmin` | dein Secret | dein Secret |
| Bucket | `assets` | dein Bucket | dein Bucket |
| Region | `us-east-1` | deine Region | `auto` |

4. Optionalen Pfad eingeben (z.B. `icons/`, `logos/`, `2024/spring/`)
5. **Hochladen** klicken

Die Elemente werden als PNG (2x Skalierung) hochgeladen.

---

## Struktur

```
figma-minio-plugin/
├── manifest.json      # Figma Plugin Manifest
├── code.js            # Plugin Code (Exportiert Nodes als PNG)
├── ui.html            # UI für Konfiguration + Upload
├── proxy-server.js    # Node.js Proxy für S3 Upload
├── package.json       # Dependencies
├── FEATURES.md        # Feature Roadmap
└── README.md          # Diese Datei
```

---

## Architektur

```
┌─────────────┐     POST /upload      ┌──────────────┐     S3 API      ┌──────────────┐
│             │  ──────────────────►   │              │  ────────────►  │              │
│  Figma      │                       │  Proxy       │                 │  S3/MinIO    │
│  Plugin     │  ◄──────────────────  │  Server      │  ◄───────────  │  Server      │
│             │     JSON Response      │  (:3456)     │                 │  (:9000)     │
└─────────────┘                       └──────────────┘                 └──────────────┘
```

Warum ein Proxy? Figma Plugins haben keinen Zugriff auf die Web Crypto API, die für AWS Signature V4 nötig wäre. Der Proxy übernimmt die Authentifizierung.

---

## Bekannte Einschränkungen

- **Nur Desktop App**: Die Web-Version von Figma blockiert localhost-Verbindungen
- **PNG nur**: Aktuell nur PNG-Export geplant (SVG, JPG in Zukunft)
- **2x Skalierung**: Fest codiert, nicht konfigurierbar (geplant)
- **Kein Config-Save**: Konfiguration muss bei jedem Upload eingegeben werden (geplant)

---

## Troubleshooting

### "Keine Verbindung zum Proxy"
- Proxy mit `node proxy-server.js` gestartet?
- Läuft er auf Port 3456?
- Nutzt du die Figma Desktop App (nicht Web)?

### "Bucket not found"
- Bucket muss vorher in MinIO/AWS erstellt werden
- MinIO Console: `http://localhost:9001` → Buckets → Create Bucket

### "SignatureDoesNotMatch"
- Access Key und Secret Key prüfen
- Region korrekt eingestellt?

### "HTTP 403: Access Denied"
- Keys haben Schreibrechte auf den Bucket?
- Bei MinIO: User-Rechte in der Console prüfen
