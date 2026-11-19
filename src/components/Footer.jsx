
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Intern<span>Hub</span></h2>
          <p>
            Conectăm studenții cu oportunitățile
            potrivite pentru începutul carierei.
          </p>
        </div>

        <div className="footer-links">
          <h3>Link-uri utile</h3>
          <a href="/internships">Internship-uri</a>
          <a href="/login">Autentificare</a>
          <a href="/register">Înregistrare</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: contact@internhub.ro</p>
          <p>© 2026 InternHub</p>
        </div>

      </div>

      <div className="footer-bottom">
        Proiect universitar InternHub
      </div>
    </footer>
  );
}

export default Footer;
