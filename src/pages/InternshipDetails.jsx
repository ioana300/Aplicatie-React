
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useApp } from "../context/AppContext";

function InternshipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { internships, apply, user } = useApp();

  const [message, setMessage] = useState("");

  const internship = internships.find(
    item => String(item.id) === id
  );

  if (!internship) {
    return (
      <main className="details-page">
        <h1>Internship-ul nu a fost găsit.</h1>
        <Link to="/internships">
          Înapoi la oferte
        </Link>
      </main>
    );
  }

  const handleApply = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const result = apply(internship);
    setMessage(result);
  };

  return (
    <main className="details-page">

      <Link to="/internships" className="back-link">
        ← Înapoi la internship-uri
      </Link>

      <section className="details-header">

        <span className="category">
          {internship.domain}
        </span>

        <h1>{internship.title}</h1>

        <h2>{internship.company}</h2>

        <div className="details-info">
          <span>📍 {internship.city}</span>
          <span>💼 {internship.type}</span>
          <span>💰 {internship.salary || "Nespecificat"}</span>
        </div>

      </section>

      <section className="details-content">

        <div className="details-description">

          <h2>Despre internship</h2>

          <p>{internship.description}</p>

          <h2>Cerințe și competențe</h2>

          <p>{internship.requirements}</p>

        </div>

        <aside className="apply-card">

          <h3>Te interesează această oportunitate?</h3>

          <p>
            Trimite aplicația și fă primul pas
            spre experiența profesională.
          </p>

          <button
            className="apply-button"
            onClick={handleApply}
          >
            Aplică acum
          </button>

          {message && (
            <p className="status-message">
              {message}
            </p>
          )}

        </aside>

      </section>

    </main>
  );
}

export default InternshipDetails;
