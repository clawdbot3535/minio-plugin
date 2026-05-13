# Figma → SeaweedFS Filer Uploader

Figma Plugin um ausgewählte Elemente direkt als PNG zu einem SeaweedFS Filer hochzuladen.

Upload geht **direkt** vom Plugin an den Filer — kein Proxy, kein Docker, kein Node-Prozess.

---

## Voraussetzungen

- **Figma Desktop App** (die Web-Version blockiert beliebige Custom-Endpoints)
- Ein erreichbarer **SeaweedFS Filer** mit:
  - **CORS** aktiviert (z.B. `weed filer -cors.allowed_origins='*'`)
  - **Basic Auth** (typisch via Reverse Proxy wie Caddy/nginx/Traefik vor dem Filer)

---

## Installation

1. **Figma Desktop App** öffnen
2. **Plugins** → **Development** → **Import plugin from manifest...**
3. `manifest.json` aus diesem Ordner auswählen
4. Plugin erscheint unter **Plugins** → **SeaweedFS Filer Asset Uploader**

---

## Nutzung

1. Ein oder mehrere Elemente in Figma auswählen (Layer, Frames, etc.)
2. Plugin starten: **Plugins** → **SeaweedFS Filer Asset Uploader**
3. Konfigurieren:

| Feld | Beispiel |
|---|---|
| Filer-URL | `http://filer.example.com:8888` |
| Username | `figma` |
| Passwort | `…` |
| Pfad (optional) | `figma-assets/icons/` |

4. **Hochladen** klicken

Jedes Element wird als PNG (2x Skalierung) per `PUT` zum Pfad `<filer-url>/<pfad>/<layer-name>.png` geschrieben. Der `Authorization: Basic …` Header wird im Plugin aus Username + Passwort gebildet.

---

## Struktur

```
.
├── manifest.json    # Figma Plugin Manifest
├── code.js          # Exportiert Nodes als PNG-Bytes (im Figma-Sandbox-Kontext)
├── ui.html          # UI + Upload-Logik (Basic Auth via fetch)
├── FEATURES.md      # Feature Roadmap
└── README.md
```

---

## Architektur

```
┌─────────────┐  PUT /pfad/datei.png (Basic Auth)  ┌──────────────┐
│  Figma      │  ────────────────────────────────► │  SeaweedFS   │
│  Plugin     │                                    │  Filer       │
│  (UI iframe)│  ◄──────────────────────────────── │  (:8888)     │
└─────────────┘             201 Created            └──────────────┘
```

Kein Proxy mehr nötig — der Filer braucht keine AWS-Signaturen (anders als S3/MinIO), also kann das Plugin den Upload selbst machen. CORS und Auth übernimmt der Filer bzw. ein Reverse Proxy davor.

---

## Bekannte Einschränkungen

- **Nur Desktop App**: Web-Version blockiert beliebige Endpoints
- **PNG nur** (geplant: SVG, JPG, WebP)
- **2x Skalierung** fest codiert
- **Kein Config-Save** — Felder bei jedem Aufruf neu eingeben

---

## Troubleshooting

| Fehler | Ursache / Fix |
|---|---|
| `Failed to fetch` / `TypeError: Load failed` | Filer nicht erreichbar **oder** CORS fehlt. Test: `curl -i -X OPTIONS -H 'Origin: null' -H 'Access-Control-Request-Method: PUT' http://filer:8888/test` muss `Access-Control-Allow-Origin: *` (o.ä.) in der Antwort liefern |
| HTTP 401 Unauthorized | Username/Passwort falsch oder Auth-Header wird vom Reverse Proxy nicht akzeptiert |
| HTTP 403 Forbidden | User darf nicht in den Zielpfad schreiben |
| HTTP 405 Method Not Allowed | Falscher SeaweedFS-Service angesprochen — der Filer hört auf Port `8888` (default), nicht Master (`9333`) oder Volume (`8080`) |
| Preflight schlägt fehl | Der Reverse Proxy muss `OPTIONS`-Requests auch ohne Auth durchlassen und CORS-Header setzen |
