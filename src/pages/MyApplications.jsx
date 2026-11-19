
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function MyApplications() {
  const { user, applications } = useApp();

  if (!user || user.role !== "student") {
    return (
      <main className="applications-page">
        <h1>Trebuie să fii autentificat ca student.</h1>
        <Link to="/login">Autentificare</Link>
      </main>
    );
  }

  const myApplications = applications.filter(
    (application) => application.email === user.email
  );

  const getStatusClass = (status) => {
    if (status === "Acceptată") return "status-accepted";
    if (status === "Respinsă") return "status-rejected";
    return "status-pending";
  };

  return (
    <main className="applications-page">

      <section className="applications-heading">
        <span className="form-label">ACTIVITATEA MEA</span>
        <h1>Aplicațiile mele</h1>
        <p>
          Aici poți urmări toate candidaturile trimise către companii.
        </p>
      </section>

      {myApplications.length === 0 ? (
        <section className="empty-applications">
          <h2>Nu ai trimis încă nicio aplicație.</h2>

          <p>
            Descoperă oportunitățile disponibile și aplică la cele care
            ți se potrivesc.
          </p>

          <Link to="/internships" className="primary-button">
            Explorează internship-urile
          </Link>
        </section>
      ) : (
        <section className="applications-list">

          <div className="applications-count">
            Ai trimis {myApplications.length} aplicații.
          </div>

          {myApplications.map((application) => (
            <article
              className="application-card"
              key={application.id}
            >
              <div className="application-details">
                <h2>{application.title}</h2>
                <p>{application.company}</p>
                <span>
                  Candidat: {application.name}
                </span>
              </div>

              <div className="application-status">
                <span
                  className={getStatusClass(application.status)}
                >
                  {application.status}
                </span>
              </div>
            </article>
          ))}

        </section>
      )}

    </main>
  );
}

export default MyApplications;
