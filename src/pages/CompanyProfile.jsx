
import { useState } from "react";
import { useApp } from "../context/AppContext";

function CompanyProfile() {
  const { user, company, setCompany } = useApp();

  const [form, setForm] = useState({
    name: company.name || user?.name || "",
    description: company.description || "",
    city: company.city || "",
    website: company.website || "",
    email: company.email || user?.email || ""
  });

  const [message, setMessage] = useState("");

  if (!user || user.role !== "company") {
    return (
      <main className="company-profile-page">
        <h1>Trebuie să fii autentificat ca reprezentant al unei companii.</h1>
      </main>
    );
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setCompany(form);
    setMessage("Profilul companiei a fost salvat cu succes!");
  };

  return (
    <main className="company-profile-page">

      <section className="profile-heading">
        <span className="form-label">CONTUL COMPANIEI</span>
        <h1>Profilul companiei</h1>
        <p>
          Completează informațiile pentru ca studenții să vă cunoască mai bine.
        </p>
      </section>

      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >

        <label>
          Numele companiei

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ex: TechVision"
            required
          />
        </label>

        <label>
          Adresa de email

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="contact@companie.ro"
            required
          />
        </label>

        <label>
          Oraș

          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Ex: Brașov"
            required
          />
        </label>

        <label>
          Website

          <input
            type="url"
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="https://www.companie.ro"
          />
        </label>

        <label>
          Descrierea companiei

          <textarea
            name="description"
            rows="6"
            value={form.description}
            onChange={handleChange}
            placeholder="Prezintă activitatea și valorile companiei..."
            required
          />
        </label>

        <button
          type="submit"
          className="profile-button"
        >
          Salvează profilul
        </button>

        {message && (
          <p className="status-message">{message}</p>
        )}

      </form>

    </main>
  );
}

export default CompanyProfile;
