
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const emptyOffer = {
  title: "",
  domain: "IT",
  city: "",
  type: "Hibrid",
  salary: "",
  description: "",
  requirements: ""
};

function CompanyDashboard() {
  const {
    user,
    company,
    internships,
    saveOffer,
    removeOffer,
    applications,
    updateStatus
  } = useApp();

  const [form, setForm] = useState(emptyOffer);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  if (!user || user.role !== "company") {
    return (
      <main className="dashboard-page">
        <h1>Trebuie să fii autentificat ca reprezentant al unei companii.</h1>
        <Link to="/login">Autentificare</Link>
      </main>
    );
  }

  const companyName = company.name || user.name;

  const myInternships = internships.filter(
    (item) => item.company === companyName
  );

  const myApplications = applications.filter(
    (item) => item.company === companyName
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    saveOffer({
      ...form,
      id: editingId || undefined,
      company: companyName
    });

    setForm(emptyOffer);
    setEditingId(null);
    setMessage(
      editingId
        ? "Oferta a fost actualizată!"
        : "Oferta a fost publicată cu succes!"
    );
  };

  const handleEdit = (offer) => {
    setForm({
      title: offer.title,
      domain: offer.domain,
      city: offer.city,
      type: offer.type,
      salary: offer.salary || "",
      description: offer.description,
      requirements: offer.requirements
    });

    setEditingId(offer.id);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Sigur dorești să ștergi acest internship?"
    );

    if (confirmed) {
      removeOffer(id);
      setMessage("Oferta a fost ștearsă.");
    }
  };

  const cancelEdit = () => {
    setForm(emptyOffer);
    setEditingId(null);
    setMessage("");
  };

  return (
    <main className="dashboard-page">

      <section className="dashboard-heading">
        <span className="form-label">PANOU DE ADMINISTRARE</span>
        <h1>Bine ai venit, {companyName}!</h1>
        <p>
          Gestionează ofertele de internship și candidaturile studenților.
        </p>
      </section>

      <section className="dashboard-stats">

        <article className="stat-card">
          <h3>{myInternships.length}</h3>
          <p>Oferte publicate</p>
        </article>

        <article className="stat-card">
          <h3>{myApplications.length}</h3>
          <p>Candidaturi primite</p>
        </article>

        <article className="stat-card">
          <h3>
            {myApplications.filter(
              (item) => item.status === "În așteptare"
            ).length}
          </h3>
          <p>În așteptare</p>
        </article>

      </section>

      <section className="offer-form-section">

        <h2>
          {editingId ? "Editează internship-ul" : "Publică un internship nou"}
        </h2>

        <form
          className="offer-form"
          onSubmit={handleSubmit}
        >

          <label>
            Titlul internship-ului

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Ex: Frontend Developer Intern"
              required
            />
          </label>

          <label>
            Domeniu

            <select
              name="domain"
              value={form.domain}
              onChange={handleChange}
            >
              <option value="IT">IT</option>
              <option value="Marketing">Marketing</option>
              <option value="Design">Design</option>
              <option value="Finanțe">Finanțe</option>
              <option value="Resurse Umane">Resurse Umane</option>
              <option value="Inginerie">Inginerie</option>
              <option value="Altele">Altele</option>
            </select>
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
            Tipul de lucru

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="Remote">Remote</option>
              <option value="Hibrid">Hibrid</option>
              <option value="La sediu">La sediu</option>
            </select>
          </label>

          <label>
            Salariu / Indemnizație

            <input
              type="text"
              name="salary"
              value={form.salary}
              onChange={handleChange}
              placeholder="Ex: 2000 RON"
            />
          </label>

          <label>
            Descriere

            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="Descrie oportunitatea..."
              required
            />
          </label>

          <label>
            Cerințe și competențe

            <textarea
              name="requirements"
              rows="4"
              value={form.requirements}
              onChange={handleChange}
              placeholder="Ce competențe sunt necesare?"
              required
            />
          </label>

          <div className="offer-form-buttons">

            <button
              type="submit"
              className="profile-button"
            >
              {editingId ? "Salvează modificările" : "Publică internship-ul"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={cancelEdit}
              >
                Anulează
              </button>
            )}

          </div>

          {message && (
            <p className="status-message">{message}</p>
          )}

        </form>

      </section>

      <section className="company-offers-section">

        <h2>Ofertele mele</h2>

        {myInternships.length === 0 ? (
          <p>Nu ai publicat încă niciun internship.</p>
        ) : (

          <div className="company-offers-list">

            {myInternships.map((offer) => (
              <article
                className="company-offer-card"
                key={offer.id}
              >

                <div>
                  <span className="category">{offer.domain}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.city} · {offer.type}</p>
                </div>

                <div className="offer-actions">

                  <button
                    type="button"
                    onClick={() => handleEdit(offer)}
                  >
                    Editează
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(offer.id)}
                  >
                    Șterge
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

      </section>

      <section className="candidates-section">

        <h2>Candidați și aplicații</h2>

        {myApplications.length === 0 ? (
          <p>Nu ai primit încă nicio candidatură.</p>
        ) : (

          <div className="candidates-list">

            {myApplications.map((application) => (
              <article
                className="candidate-card"
                key={application.id}
              >

                <div>
                  <h3>{application.name}</h3>
                  <p>{application.email}</p>
                  <p>Internship: {application.title}</p>
                  <span className="candidate-status">
                    Status: {application.status}
                  </span>
                </div>

                <div className="candidate-actions">

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(application.id, "Acceptată")
                    }
                  >
                    Acceptă
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(application.id, "Respinsă")
                    }
                  >
                    Respinge
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(application.id, "În așteptare")
                    }
                  >
                    În așteptare
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}

export default CompanyDashboard;
