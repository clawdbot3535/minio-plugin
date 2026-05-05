const express = require("express")
const Minio = require("minio")

const app = express()

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
  res.header("Access-Control-Allow-Headers", "Content-Type")
  if (req.method === "OPTIONS") return res.sendStatus(200)
  next()
})

app.use(express.json({ limit: "50mb" }))

app.post("/upload", async (req, res) => {
  try {
    console.log("Received body keys:", Object.keys(req.body))
    const { config, objectName, base64 } = req.body
    console.log("Config:", JSON.stringify(config))
    if (!config || !config.endpoint || !config.accessKey || !config.secretKey || !config.bucket) {
      return res.status(400).json({ error: "Missing required config fields. Received: " + JSON.stringify(req.body).slice(0, 200) })
    }
    const client = new Minio.Client({
      endPoint: config.endpoint,
      port: config.port || (config.useSSL ? 443 : 9000),
      useSSL: config.useSSL || false,
      accessKey: config.accessKey,
      secretKey: config.secretKey,
      region: config.region || "us-east-1",
    })
    const buffer = Buffer.from(base64, "base64")
    console.log("Uploading to bucket:", config.bucket, "object:", objectName)
    await client.putObject(config.bucket, objectName, buffer, buffer.length, {
      "Content-Type": "image/png",
    })
    const proto = config.useSSL ? "https" : "http"
    const portStr = config.port && config.port !== (config.useSSL ? 443 : 80) ? ":" + config.port : ""
    res.json({ success: true, url: `${proto}://${config.endpoint}${portStr}/${config.bucket}/${objectName}` })
  } catch (e) {
    console.error("Upload error:", e)
    res.status(500).json({ error: e.message })
  }
})

app.listen(3456, () => console.log("Proxy running on http://localhost:3456"))
