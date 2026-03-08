import { useState } from "react";
import { starsStr, today, daysAgo, STATUS_LABELS } from "../utils/helpers";

export default function BookDetail({ book, currentUser, onClose, onUpdate, onDelete, onAddReview }) {
  const [status, setStatus]       = useState(book.status);
  const [lentTo, setLentTo]       = useState(book.lentTo || "");
  const [showLoan, setShowLoan]   = useState(false);
  const [reviewText, setText]     = useState("");
  const [reviewRating, setRating] = useState(0);
  const [hover, setHover]         = useState(0);

  const myReview  = currentUser ? book.reviews.find((r) => r.user === currentUser.name) : null;
  const avgRating = book.reviews.length
    ? book.reviews.reduce((a, r) => a + r.rating, 0) / book.reviews.length : 0;

  function handleStatus(s) {
    setStatus(s);
    onUpdate(book.id, { status: s });
  }

  function handleLend() {
    if (!lentTo.trim()) return;
    onUpdate(book.id, { lentTo: lentTo.trim(), lentDate: today(), status: "lent" });
    setStatus("lent");
    setShowLoan(false);
  }

  function handleReturn() {
    onUpdate(book.id, { lentTo: null, lentDate: null, status: "read" });
    setStatus("read");
    setLentTo("");
  }

  function handleReview() {
    if (!reviewRating) return;
    onAddReview(book.id, { user: currentUser.name, rating: reviewRating, text: reviewText, date: today() });
    setText(""); setRating(0);
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <span className="modal-title">Detalhes do Livro</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">

          {/* Cover + meta */}
          <div className="detail-meta">
            {book.cover
              ? <img src={book.cover} alt={book.title} className="book-detail-cover" onError={(e) => (e.target.style.display = "none")} />
              : <div className="book-detail-cover-placeholder">📖</div>}
            <div className="detail-text">
              <h2>{book.title}</h2>
              <p>{book.author}</p>
              {book.year && <p style={{ fontSize: "0.78rem" }}>{book.year}{book.publisher && ` · ${book.publisher}`}</p>}
              {avgRating > 0 && (
                <div className="stars">
                  {starsStr(avgRating)} <span style={{ color: "#888", fontSize: "0.75rem" }}>({book.reviews.length})</span>
                </div>
              )}
              <div style={{ marginTop: "0.5rem" }}>
                <span className={`book-status status-${status}`}>{STATUS_LABELS[status]}</span>
              </div>
              {book.lentTo && (
                <p style={{ fontSize: "0.78rem", color: "var(--rust)", marginTop: "0.3rem" }}>
                  📤 Para <b>{book.lentTo}</b> {daysAgo(book.lentDate)}
                </p>
              )}
            </div>
          </div>

          {book.description && (
            <p className="detail-desc">
              {book.description.slice(0, 300)}{book.description.length > 300 ? "…" : ""}
            </p>
          )}

          {/* Reading status */}
          <div className="form-group">
            <div className="form-label">Status de leitura</div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              {[["unread","Não lido"],["reading","Lendo"],["read","Lido"]].map(([s, label]) => (
                <button key={s} className={`btn ${status === s ? "btn-primary" : "btn-outline"}`}
                  style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                  onClick={() => handleStatus(s)}>{label}</button>
              ))}
            </div>
          </div>

          {/* Loan */}
          {!book.lentTo ? (
            showLoan ? (
              <div className="form-group">
                <div className="form-label">Emprestar para</div>
                <div className="isbn-row">
                  <input className="form-input" placeholder="Nome da pessoa" value={lentTo} onChange={(e) => setLentTo(e.target.value)} />
                  <button className="btn btn-gold" onClick={handleLend}>✓</button>
                </div>
              </div>
            ) : (
              <button className="btn btn-outline" style={{ marginBottom: "1rem", fontSize: "0.82rem" }} onClick={() => setShowLoan(true)}>
                📤 Registrar empréstimo
              </button>
            )
          ) : (
            <button className="btn btn-danger" style={{ marginBottom: "1rem", fontSize: "0.82rem" }} onClick={handleReturn}>
              📥 Registrar devolução
            </button>
          )}

          {/* Reviews */}
          <div className="reviews-section">
            <div className="reviews-title">Avaliações ({book.reviews.length})</div>
            {book.reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="review-user">{r.user}</span>
                  <span className="review-date">{r.date}</span>
                </div>
                <div className="stars" style={{ margin: "0.2rem 0" }}>{starsStr(r.rating)}</div>
                {r.text && <div className="review-text">{r.text}</div>}
              </div>
            ))}

            {currentUser && !myReview && (
              <div style={{ marginTop: "0.8rem", background: "white", borderRadius: 10, padding: "0.9rem", border: "1.5px solid var(--cream)" }}>
                <div className="form-label">Sua avaliação</div>
                <div className="star-rating">
                  {[1,2,3,4,5].map((n) => (
                    <button key={n} className={`star-btn ${(hover || reviewRating) >= n ? "filled" : ""}`}
                      onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(n)}>★</button>
                  ))}
                </div>
                <textarea className="form-textarea" style={{ marginTop: "0.6rem", minHeight: 60 }}
                  placeholder="Escreva sua opinião (opcional)…" value={reviewText} onChange={(e) => setText(e.target.value)} />
                <button className="btn btn-gold" style={{ marginTop: "0.5rem", fontSize: "0.82rem" }}
                  disabled={!reviewRating} onClick={handleReview}>
                  Publicar avaliação
                </button>
              </div>
            )}
          </div>

          <div className="btn-row" style={{ borderTop: "1px solid var(--cream)", paddingTop: "0.8rem", marginTop: "0.5rem" }}>
            <button className="btn btn-danger" style={{ marginLeft: "auto", fontSize: "0.8rem" }}
              onClick={() => { onDelete(book.id); onClose(); }}>🗑 Remover livro</button>
          </div>

        </div>
      </div>
    </div>
  );
}
