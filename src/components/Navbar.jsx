
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Navbar() {
  const { user, setUser } = useApp();

  return (
    <header className="navbar">
      <nav className="nav-container">

        <Link to="/" className="logo">
          Intern<span>Hub</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/internships">
            Internship-uri
          </NavLink>

          {user?.role === "student" && (
            <>
              <NavLink to="/student/profile">
                Profilul meu
              </NavLink>

              <NavLink to="/student/applications">
                Aplicațiile mele
              </NavLink>
            </>
          )}

          {user?.role === "company" && (
            <>
              <NavLink to="/company/profile">
                Profil companie
              </NavLink>

              <NavLink to="/company/dashboard">
                Dashboard
              </NavLink>
            </>
          )}

          {!user ? (
            <>
              <NavLink to="/login">
                Autentificare
              </NavLink>

              <Link to="/register" className="nav-button">
                Înregistrare
              </Link>
            </>
          ) : (
            <button
              className="logout-button"
              onClick={() => setUser(null)}
            >
              Ieșire
            </button>
          )}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
