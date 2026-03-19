export const starsStr = (n) =>
  "★".repeat(Math.round(n || 0)) + "☆".repeat(5 - Math.round(n || 0));

export const today = () => new Date().toISOString().split("T")[0];

export const daysAgo = (d) => {
  if (!d) return "";
  const diff = Math.round((Date.now() - new Date(d)) / 86400000);
  if (diff === 0) return "hoje";
  if (diff === 1) return "ontem";
  return `há ${diff} dias`;
};

export const SEED_BOOKS = [
  {
    id: "1", isbn: "9788535902778",
    title: "O Senhor dos Anéis", author: "J.R.R. Tolkien",
    cover: "https://covers.openlibrary.org/b/isbn/9780618640157-M.jpg",
    description: "Uma épica história de aventura na Terra Média.",
    year: "1954", publisher: "HarperCollins",
    status: "read", addedAt: "2024-01-10",
    reviews: [
      { user: "Ana", rating: 5, text: "Obra-prima absoluta!", date: "2024-02-01" },
      { user: "Pedro", rating: 4, text: "Incrível, mas lento no início.", date: "2024-03-15" },
    ],
    lentTo: null, lentDate: null,
  },
  {
    id: "2", isbn: "9788580418040",
    title: "1984", author: "George Orwell",
    cover: "https://covers.openlibrary.org/b/isbn/9780451524935-M.jpg",
    description: "Distopia clássica sobre totalitarismo e vigilância.",
    year: "1949", publisher: "Companhia das Letras",
    status: "read", addedAt: "2024-02-05",
    reviews: [{ user: "Carlos", rating: 5, text: "Leitura obrigatória.", date: "2024-03-01" }],
    lentTo: "Mariana", lentDate: "2024-11-01",
  },
  {
    id: "3", isbn: "9788535910841",
    title: "Dom Casmurro", author: "Machado de Assis",
    cover: "https://covers.openlibrary.org/b/isbn/9788535910841-M.jpg",
    description: "Clássico da literatura brasileira. Bentinho e Capitu.",
    year: "1899", publisher: "Penguin",
    status: "reading", addedAt: "2024-03-20",
    reviews: [], lentTo: null, lentDate: null,
  },
];

export const SEED_USERS = [
  { id: "u1", name: "Ana Bibliotecária", email: "ana@livros.com", password: "123" },
  { id: "u2", name: "Pedro Leitor", email: "pedro@livros.com", password: "123" },
];

export const STATUS_LABELS = {
  read: "✓ Lido",
  reading: "Lendo",
  unread: "Não lido",
  lent: "Emprestado",
};
