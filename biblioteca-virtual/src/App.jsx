import { useState } from "react";
import "./styles.css";

import { useStore }      from "./hooks/useStore";
import LoginScreen       from "./components/LoginScreen";
import BookGrid          from "./components/BookGrid";
import BookDetail        from "./components/BookDetail";
import AddBookModal      from "./components/AddBookModal";
import LoansPage         from "./components/LoansPage";

export default function App() {
  const {
    books, currentUser, setCurrentUser,
    addBook, updateBook, deleteBook, addReview,
    findUser, addUser,
  } = useStore();

  const [page, setPage]           = useState("library");
  const [selectedBook, setSelected] = useState(null);
  const [showAdd, setShowAdd]     = useState(false);
  const [filter, setFilter]       = useState("all");
  const [search, setSearch]       = useState("");

  const filtered = books.filter((b) =>
    (filter === "all" || b.status === filter) &&
    (!search ||
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()))
  );

  const stats = {
    total:   books.length,
    read:    books.filter((b) => b.status === "read").length,
    reading: books.filter((b) => b.status === "reading").length,
    lent:    books.filter((b) => b.lentTo).length,
  };

  if (!currentUser) {
    return <LoginScreen onLogin={setCurrentUser} findUser={findUser} addUser={addUser} />;
  }

  return (
    <div className="app">
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-logo">Biblio<span>Teca</span></div>
        <nav className="header-nav">
          <button className={`nav-btn ${page === "library" ? "active" : ""}`} onClick={() => setPage("library")}>Acervo</button>
          <button className={`nav-btn ${page === "loans" ? "active" : ""}`} onClick={() => setPage("loans")}>
            Empréstimos {stats.lent > 0 && `(${stats.lent})`}
          </button>
        </nav>
        <div className="header-user">
          <span style={{ fontSize: "0.82rem", color: "#ccc" }}>{currentUser.name.split(" ")[0]}</span>
          <div className="avatar" title="Sair" onClick={() => setCurrentUser(null)}>
            {currentUser.name[0].toUpperCase()}
          </div>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main className="main">
        {page === "library" && (
          <>
            {/* Stats */}
            <div className="stats-row">
              {[["Total", stats.total], ["Lidos", stats.read], ["Lendo", stats.reading], ["Emprestados", stats.lent]].map(([label, n]) => (
                <div key={label} className="stat-card">
                  <div className="stat-number">{n}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>

            {/* Toolbar */}
            <div className="toolbar">
              <input className="search-input" placeholder="🔍 Buscar título ou autor…"
                value={search} onChange={(e) => setSearch(e.target.value)} />
              {[["all","Todos"],["unread","Não lidos"],["reading","Lendo"],["read","Lidos"],["lent","Emprestados"]].map(([f, label]) => (
                <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{label}</button>
              ))}
            </div>

            <h2 className="section-title">
              {filter === "all" ? "Todos os livros" : { unread: "Não lidos", reading: "Lendo", read: "Lidos", lent: "Emprestados" }[filter]}
              {" "}<span style={{ fontSize: "1rem", color: "#aaa", fontFamily: "DM Sans" }}>({filtered.length})</span>
            </h2>

            <BookGrid books={filtered} onSelect={setSelected} />
          </>
        )}

        {page === "loans" && <LoansPage books={books} onUpdate={updateBook} />}
      </main>

      {/* ── FAB ── */}
      <button className="fab" onClick={() => setShowAdd(true)} title="Adicionar livro">+</button>

      {/* ── MODALS ── */}
      {showAdd && <AddBookModal onClose={() => setShowAdd(false)} onAdd={addBook} />}

      {selectedBook && (
        <BookDetail
          book={books.find((b) => b.id === selectedBook.id) || selectedBook}
          currentUser={currentUser}
          onClose={() => setSelected(null)}
          onUpdate={updateBook}
          onDelete={deleteBook}
          onAddReview={addReview}
        />
      )}
    </div>
  );
}
