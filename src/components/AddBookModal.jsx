import { useState } from "react";
import BarcodeScanner from "./BarcodeScanner";
import { fetchBookByISBN } from "../utils/api";

export default function AddBookModal({ onClose, onAdd }) {
  const [step, setStep]         = useState("scan");
  const [bookData, setBookData] = useState({ title: "", author: "", isbn: "", cover: "", description: "", year: "", publisher: "" });
  const [notFound, setNotFound] = useState(false);

  const set = (field) => (e) => setBookData((b) => ({ ...b, [field]: e.target.value }));

  async function handleISBN(isbn) {
    setStep("loading");
    const data = await fetchBookByISBN(isbn);
    if (data) { setBookData(data); setNotFound(false); }
    else       { setBookData((b) => ({ ...b, isbn })); setNotFound(true); }
    setStep("form");
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{step === "scan" ? "📷 Escanear livro" : "📚 Adicionar livro"}</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">

          {step === "scan" && <BarcodeScanner onDetected={handleISBN} />}

          {step === "loading" && (
            <div style={{ textAlign: "center", padding: "2rem", color: "#888" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
              Buscando dados do livro…
            </div>
          )}

          {step === "form" && (
            <>
              {notFound && (
                <div style={{ background: "#fff3e0", borderRadius: 8, padding: "0.6rem 0.9rem", marginBottom: "1rem", fontSize: "0.82rem", color: "#b45309" }}>
                  ℹ️ Livro não encontrado na base. Preencha os dados manualmente.
                </div>
              )}
              {bookData.cover && (
                <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                  <img src={bookData.cover} alt="" style={{ height: 120, borderRadius: 8, boxShadow: "0 4px 16px var(--shadow)" }} />
                </div>
              )}
              {[["title","Título"],["author","Autor"],["isbn","ISBN"],["year","Ano"],["publisher","Editora"]].map(([field, label]) => (
                <div className="form-group" key={field}>
                  <label className="form-label">{label}</label>
                  <input className="form-input" value={bookData[field] || ""} onChange={set(field)} />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">Descrição</label>
                <textarea className="form-textarea" value={bookData.description || ""} onChange={set("description")} />
              </div>
              <div className="btn-row">
                <button className="btn btn-outline" onClick={() => setStep("scan")}>← Voltar</button>
                <button className="btn btn-gold" disabled={!bookData.title} onClick={() => { onAdd(bookData); onClose(); }}>
                  Adicionar à biblioteca
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
