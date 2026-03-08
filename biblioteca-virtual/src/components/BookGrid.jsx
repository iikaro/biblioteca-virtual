import { starsStr, STATUS_LABELS } from "../utils/helpers";

export default function BookGrid({ books, onSelect }) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        Nenhum livro encontrado.<br />Adicione um usando o botão +
      </div>
    );
  }

  return (
    <div className="books-grid">
      {books.map((b) => {
        const avg = b.reviews.length
          ? b.reviews.reduce((a, r) => a + r.rating, 0) / b.reviews.length : 0;
        return (
          <div key={b.id} className="book-card" onClick={() => onSelect(b)}>
            {b.lentTo && <div className="loan-badge">emprestado</div>}
            {b.cover
              ? <img src={b.cover} alt={b.title} className="book-cover" onError={(e) => (e.target.style.display = "none")} />
              : <div className="book-cover-placeholder">📖</div>}
            <div className="book-info">
              <div className="book-title">{b.title}</div>
              <div className="book-author">{b.author}</div>
              <span className={`book-status status-${b.status}`}>{STATUS_LABELS[b.status]}</span>
              {avg > 0 && <div className="stars">{starsStr(avg)}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
