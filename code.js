figma.showUI(__html__, { width: 400, height: 500 })

const selectedNodes = figma.currentPage.selection

if (selectedNodes.length === 0) {
  figma.notify("Bitte wähle mindestens ein Element aus")
  figma.closePlugin()
}

async function exportNodes() {
  const assets = []

  for (const node of selectedNodes) {
    try {
      const bytes = await node.exportAsync({ format: "PNG", constraint: { type: "SCALE", value: 2 } })
      assets.push({
        name: node.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
        bytes: Array.from(bytes),
        format: "png",
      })
    } catch (e) {
      figma.notify("Fehler beim Exportieren von " + node.name)
    }
  }

  figma.ui.postMessage({ type: "assets", assets })
}

figma.ui.onmessage = (msg) => {
  if (msg.type === "upload-start") {
    figma.notify(msg.count + " Asset(s) werden hochgeladen...")
  } else if (msg.type === "upload-complete") {
    figma.notify("Upload abgeschlossen!")
    figma.closePlugin()
  } else if (msg.type === "upload-error") {
    figma.notify("Upload fehlgeschlagen: " + msg.error)
  }
}

exportNodes()
