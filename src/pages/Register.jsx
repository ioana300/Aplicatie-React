
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Register() {
  const { setUser } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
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

    const existingUser = users.find(
      user => user.email === form.email
    );

    if (existingUser) {
      setError("Există deja un cont cu acest email.");
      return;
    }

    users.push(form);

    localStorage.setItem(
      "ih_users",
      JSON.stringify(users)
    );

    setUser(form);

    if (form.role === "company") {
      navigate("/company/profile");
    } else {
      navigate("/student/profile");
    }
  };

  return (
    <main className="register-page">

      <form
        className="register-form"
        onSubmit={handleSubmit}
      >

        <span className="form-label">
          ALĂTURĂ-TE INTERNHUB
        </span>

        <h1>Creează un cont</h1>

        <p>
          Completează datele pentru a începe.
        </p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <label>
          Nume / Numele companiei

          <input
            type="text"
            name="name"
            placeholder="Introdu numele"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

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
            minLength="4"
            required
          />
        </label>

        <label>
          Tipul contului

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="student">
              Student
            </option>

            <option value="company">
              Companie
            </option>
          </select>
        </label>

        <button
          type="submit"
          className="register-button"
        >
          Creează cont
        </button>

        <p className="login-link">
          Ai deja un cont?

          <Link to="/login">
            Autentifică-te
          </Link>
        </p>

      </form>

    </main>
  );
}

export default Register;
