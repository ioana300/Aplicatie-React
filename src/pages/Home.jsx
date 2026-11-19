
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import InternshipCard from "../components/InternshipCard";

function Home() {
  const { internships } = useApp();

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-label">
            BINE AI VENIT LA INTERNHUB
          </span>

          <h1>
            Descoperă oportunități.
            <br />
            Construiește-ți viitorul.
          </h1>

          <p>
            InternHub conectează studenții cu firmele
            care oferă oportunități de internship.
            Fă primul pas spre cariera ta!
          </p>

          <div className="hero-buttons">
            <Link to="/internships" className="primary-button">
              Explorează internship-uri
            </Link>

            <Link to="/register" className="secondary-button">
              Creează un cont
            </Link>
          </div>

        </div>

        <div className="hero-image">
          <div className="hero-icon">IH</div>
          <div className="hero-badge">
            ✨ Viitorul începe aici!
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">

        <div className="section-heading">
          <span>DE CE INTERNHUB?</span>
          <h2>O platformă pentru începutul carierei tale</h2>
        </div>

        <div className="benefits-grid">

          <div className="benefit-card">
            <div className="benefit-icon">🎓</div>
            <h3>Pentru studenți</h3>
            <p>
              Descoperă internship-uri și acumulează
              experiență profesională.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">🏢</div>
            <h3>Pentru companii</h3>
            <p>
              Publică oportunități și găsește
              viitori colegi talentați.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">🚀</div>
            <h3>Oportunități reale</h3>
            <p>
              Conectează-te cu angajatori și
              fă primii pași în carieră.
            </p>
          </div>

        </div>
      </section>

      {/* INTERNSHIPS */}
      <section className="featured-section">

        <div className="section-heading">
          <span>OPORTUNITĂȚI</span>
          <h2>Internship-uri recomandate</h2>
          <p>
            Descoperă câteva dintre oportunitățile disponibile.
          </p>
        </div>

        <div className="internships-grid">
          {internships.slice(0, 3).map((item) => (
            <InternshipCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

        <div className="all-internships">
          <Link to="/internships" className="primary-button">
            Vezi toate internship-urile →
          </Link>
        </div>

      </section>

      {/* COMPANY CTA */}
      <section className="company-section">
        <h2>Reprezinți o companie?</h2>

        <p>
          Alătură-te InternHub și publică oportunități
          pentru viitorii profesioniști.
        </p>

        <Link to="/company/profile" className="company-button">
          Înregistrează compania
        </Link>
      </section>

    </div>
  );
}

export default Home;
