import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

// Overlay box dimensions (fraction of video size)
const BOX_W = 0.85;
const BOX_H = 0.35;

export default function BarcodeScanner({ onDetected }) {
  const videoRef    = useRef(null);
  const overlayRef  = useRef(null);
  const streamRef   = useRef(null);
  const readerRef   = useRef(new BrowserMultiFormatReader());
  const [error, setError]   = useState(null);
  const [manual, setManual] = useState("");
  const [status, setStatus] = useState("camera"); // camera | processing | notfound

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (e) {
      console.error("Camera error:", e);
      setError("Câmera não disponível. Insira o ISBN manualmente.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
  }

  async function captureAndDecode() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    setStatus("processing");

    // Crop only the area inside the golden overlay box
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const cropW = Math.floor(vw * BOX_W);
    const cropH = Math.floor(vh * BOX_H);
    const cropX = Math.floor((vw - cropW) / 2);
    const cropY = Math.floor((vh - cropH) / 2);

    const canvas = document.createElement("canvas");
    canvas.width  = cropW;
    canvas.height = cropH;
    canvas.getContext("2d").drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

    try {
      const result = await readerRef.current.decodeFromCanvas(canvas);
      const code   = result.getText().replace(/\D/g, "");
      if (code.length >= 10) {
        stopCamera();
        onDetected(code);
      } else {
        setStatus("notfound");
      }
    } catch (e) {
      console.warn("Decode failed:", e);
      setStatus("notfound");
    }
  }

  return (
    <div>
      {!error ? (
        <>
          <div className="scanner-area" style={{ position: "relative" }}>
            <video
              ref={videoRef}
              playsInline
              muted
              style={{ width: "100%", maxHeight: 280, display: "block" }}
            />
            {/* Golden overlay — visually matches the crop region */}
            <div ref={overlayRef} style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              pointerEvents: "none",
            }}>
              <div style={{
                width: `${BOX_W * 100}%`,
                height: `${BOX_H * 100}%`,
                border: "2px solid var(--gold)",
                borderRadius: 8,
                boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)",
              }} />
            </div>
            <div className="scanner-hint">
              Enquadre o código de barras na caixa dourada
            </div>
          </div>

          {status === "notfound" && (
            <div style={{ background: "#fff3e0", borderRadius: 8, padding: "0.6rem 0.9rem", marginBottom: "0.8rem", fontSize: "0.82rem", color: "#b45309", textAlign: "center" }}>
              ⚠️ Código não encontrado. Tente enquadrar melhor e tire outra foto.
            </div>
          )}

          <button
            className="btn btn-gold"
            style={{ width: "100%", marginBottom: "1rem", fontSize: "1rem", padding: "0.75rem" }}
            onClick={captureAndDecode}
            disabled={status === "processing"}
          >
            {status === "processing" ? "🔍 Lendo código…" : "📸 Tirar foto e ler código"}
          </button>
        </>
      ) : (
        <div style={{ background: "#f5f0e8", borderRadius: 10, padding: "1rem", textAlign: "center", color: "#888", marginBottom: "0.8rem", fontSize: "0.85rem" }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: "0.5rem", fontSize: "0.8rem", color: "#888", textAlign: "center" }}>
        — ou insira o ISBN manualmente —
      </div>
      <div className="isbn-row">
        <input
          className="form-input"
          placeholder="Ex: 9788535902778"
          value={manual}
          onChange={(e) => setManual(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => e.key === "Enter" && manual.length >= 10 && onDetected(manual)}
        />
        <button className="btn btn-gold" onClick={() => manual.length >= 10 && onDetected(manual)}>
          Buscar
        </button>
      </div>
    </div>
  );
}
