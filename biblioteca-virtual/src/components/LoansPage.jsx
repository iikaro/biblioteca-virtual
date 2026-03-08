import { daysAgo } from "../utils/helpers";

const isOverdue = (d) => d && (Date.now() - new Date(d)) / 86400000 > 30;

export default function LoansPage({ books, onUpdate }) {
  const lent = books.filter((b) => b.lentTo);

  return (
    <div>
      <h2 className="section-title">📤 Empréstimos ativos</h2>
      {lent.length === 0 ? (
        <div className="empty-state">Nenhum livro emprestado no momento.</div>
      ) : (
        lent.map((b) => (
          <div key={b.id} className="loan-card">
            <div className="loan-info">
              <div className="loan-book-title">{b.title}</div>
              <div className={`loan-meta ${isOverdue(b.lentDate) ? "overdue" : ""}`}>
                Para: <b>{b.lentTo}</b> · {daysAgo(b.lentDate)}
                {isOverdue(b.lentDate) && " ⚠️ Mais de 30 dias!"}
              </div>
            </div>
            <button className="btn btn-outline" style={{ fontSize: "0.8rem" }}
              onClick={() => onUpdate(b.id, { lentTo: null, lentDate: null, status: "read" })}>
              📥 Devolvido
            </button>
          </div>
        ))
      )}
    </div>
  );
}
