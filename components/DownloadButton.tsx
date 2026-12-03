"use client";

import { toPng } from "html-to-image";
import { useState } from "react";

export default function DownloadButton({
  targetId,
  filename,
}: {
  targetId: string;
  filename: string;
}) {
  const [busy, setBusy] = useState(false);

  async function download() {
    const node = document.getElementById(targetId);
    if (!node) return;
    setBusy(true);
    try {
      const url = await toPng(node, {
        pixelRatio: 2,
        // The card uses system fonts only; html-to-image's web-font embedding
        // crashes in Firefox ("font is undefined"), so skip it.
        skipFonts: true,
        backgroundColor: getComputedStyle(document.body).backgroundColor,
        style: { padding: "16px" },
        width: node.offsetWidth + 32,
        height: node.offsetHeight + 32,
      });
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button className="download" onClick={download} disabled={busy}>
      {busy ? "Rendering…" : "Download image"}
    </button>
  );
}
