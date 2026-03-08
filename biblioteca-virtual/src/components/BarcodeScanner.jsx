import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

export default function BarcodeScanner({ onDetected }) {
  const videoRef    = useRef(null);
  const readerRef   = useRef(null);
  const doneRef     = useRef(false);
  const [error, setError]   = useState(null);
  const [manual, setManual] = useState("");

  useEffect(() => {
    const reader = new BrowserMultiFormatReader();
    readerRef.current = reader;

    // Small timeout so the <video> element is definitely in the DOM
    const timer = setTimeout(() => {
      if (!videoRef.current) return;

      reader
        .decodeFromVideoDevice(undefined, videoRef.current, (result, err) => {
          if (doneRef.current) return;
          if (result) {
            const code = result.getText().replace(/\D/g, "");
            if (code.length >= 10) {
              doneRef.current = true;
              try { reader.reset(); } catch {}
              onDetected(code);
            }
          }
        })
        .catch((e) => {
          console.error("ZXing camera error:", e);
          setError("Câmera não disponível. Insira o ISBN manualmente.");
        });
    }, 100);

    return () => {
      clearTimeout(timer);
      doneRef.current = true;
      try { readerRef.current?.reset(); } catch {}
    };
  }, []);

  return (
    <div>
      {!error ? (
        <div className="scanner-area">
          <video ref={videoRef} style={{ width: "100%", maxHeight: 260, display: "block" }} />
          <div className="scan-line" />
          <div className="scanner-hint">📷 Aponte para o código de barras do livro</div>
        </div>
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
