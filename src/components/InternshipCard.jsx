
import { Link } from "react-router-dom";

function InternshipCard({ item }) {
  return (
    <article className="internship-card">

      <div className="card-header">
        <span className="category">
          {item.domain}
        </span>

        <span className="work-type">
          {item.type}
        </span>
      </div>

      <h3>{item.title}</h3>

      <h4>{item.company}</h4>

      <div className="card-info">
        <p>📍 {item.city}</p>
        <p>💰 {item.salary || "Nespecificat"}</p>
      </div>

      <p className="card-description">
        {item.description}
      </p>

      <Link
        to={`/internships/${item.id}`}
        className="details-button"
      >
        Vezi detalii →
      </Link>

    </article>
  );
}

export default InternshipCard;
