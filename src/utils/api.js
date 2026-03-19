export async function fetchBookByISBN(isbn) {
  try {
    const clean = isbn.replace(/\D/g, "");
    const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${clean}&format=json&jscmd=data`;
    const r = await fetch(url);
    const d = await r.json();
    const b = d[`ISBN:${clean}`];
    if (!b) return null;
    return {
      isbn: clean,
      title: b.title || "Título desconhecido",
      author: b.authors?.[0]?.name || "Autor desconhecido",
      cover: b.cover?.medium || b.cover?.large || null,
      description: b.notes || b.excerpt?.value || "",
      year: b.publish_date || "",
      publisher: b.publishers?.[0]?.name || "",
    };
  } catch {
    return null;
  }
}
