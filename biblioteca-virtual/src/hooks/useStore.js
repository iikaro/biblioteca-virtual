import { useState, useEffect } from "react";
import { SEED_BOOKS, SEED_USERS, today } from "../utils/helpers";

export function useStore() {
  const [books, setBooks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bv_books") || "null") || SEED_BOOKS; }
    catch { return SEED_BOOKS; }
  });
  const [users, setUsers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bv_users") || "null") || SEED_USERS; }
    catch { return SEED_USERS; }
  });
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    try { localStorage.setItem("bv_books", JSON.stringify(books)); } catch {}
  }, [books]);

  useEffect(() => {
    try { localStorage.setItem("bv_users", JSON.stringify(users)); } catch {}
  }, [users]);

  const addBook = (b) =>
    setBooks((prev) => [
      ...prev,
      { ...b, id: Date.now().toString(), reviews: [], lentTo: null, lentDate: null, addedAt: today(), status: "unread" },
    ]);

  const updateBook = (id, patch) =>
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));

  const deleteBook = (id) =>
    setBooks((prev) => prev.filter((b) => b.id !== id));

  const addReview = (bookId, review) =>
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, reviews: [...b.reviews, review] } : b))
    );

  const addUser = (u) => {
    const user = { ...u, id: "u" + Date.now() };
    setUsers((prev) => [...prev, user]);
    return user;
  };

  const findUser = (email, password) =>
    users.find((u) => u.email === email && u.password === password);

  return {
    books, users, currentUser, setCurrentUser,
    addBook, updateBook, deleteBook, addReview, addUser, findUser,
  };
}
