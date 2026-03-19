import { useState } from "react";

export default function LoginScreen({ onLogin, findUser, addUser }) {
  const [tab, setTab]     = useState("login");
  const [form, setForm]   = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  function handleLogin() {
    const u = findUser(form.email, form.password);
    if (u) { setError(""); onLogin(u); }
    else setError("E-mail ou senha incorretos.");
  }

  function handleRegister() {
    if (!form.name || !form.email || !form.password) {
      setError("Preencha todos os campos."); return;
    }
    onLogin(addUser(form));
  }

  const submit = tab === "login" ? handleLogin : handleRegister;

  return (
    <div className="login-screen">
      <div className="login-box">
        <div className="login-logo">Biblio<span>Teca</span></div>
        <div className="login-sub">Sua biblioteca virtual pessoal</div>

        <div className="login-tabs">
          <button className={`login-tab ${tab === "login" ? "active" : ""}`} onClick={() => { setTab("login"); setError(""); }}>Entrar</button>
          <button className={`login-tab ${tab === "register" ? "active" : ""}`} onClick={() => { setTab("register"); setError(""); }}>Criar conta</button>
        </div>

        {tab === "register" && (
          <div className="form-group">
            <label className="form-label">Nome</label>
            <input className="form-input" placeholder="Seu nome" value={form.name} onChange={set("name")} />
          </div>
        )}

        <div className="form-group">
          <label className="form-label">E-mail</label>
          <input className="form-input" type="email" placeholder="seu@email.com" value={form.email} onChange={set("email")} />
        </div>

        <div className="form-group">
          <label className="form-label">Senha</label>
          <input className="form-input" type="password" placeholder="••••••" value={form.password}
            onChange={set("password")} onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>

        {error && <div style={{ color: "var(--rust)", fontSize: "0.82rem", marginBottom: "0.8rem" }}>{error}</div>}

        <button className="btn btn-primary" style={{ width: "100%" }} onClick={submit}>
          {tab === "login" ? "Entrar" : "Criar conta"}
        </button>

        <div style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.78rem", color: "#aaa" }}>
          Demo: ana@livros.com / 123
        </div>
      </div>
    </div>
  );
}
