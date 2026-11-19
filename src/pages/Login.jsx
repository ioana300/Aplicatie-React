
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Login() {
  const { setUser } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("ih_users") || "[]"
    );

    const foundUser = users.find(
      (user) =>
        user.email.trim().toLowerCase() ===
          form.email.trim().toLowerCase() &&
        user.password === form.password
    );

    if (!foundUser) {
      setError("Email sau parolă incorectă.");
      return;
    }

    setUser(foundUser);

    alert("Autentificare reușită! Te trimitem pe pagina principală.");

    navigate("/", { replace: true });
  };

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <span className="form-label">BINE AI REVENIT!</span>

        <h1>Autentificare</h1>

        <p>Conectează-te la contul tău InternHub.</p>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <label>
          Adresă de email
          <input
            type="email"
            name="email"
            placeholder="exemplu@email.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Parolă
          <input
            type="password"
            name="password"
            placeholder="Introdu parola"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="login-button">
          Autentifică-te
        </button>

        <p className="register-link">
          Nu ai încă un cont?
          <Link to="/register">Înregistrează-te</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
