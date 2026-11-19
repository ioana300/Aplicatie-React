
import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

function StudentProfile() {
  const { user, setUser } = useApp();

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    university: user?.university || "",
    specialization: user?.specialization || "",
    year: user?.year || "",
    skills: user?.skills || "",
    about: user?.about || ""
  });

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        university: user.university || "",
        specialization: user.specialization || "",
        year: user.year || "",
        skills: user.skills || "",
        about: user.about || ""
      });
    }
  }, [user]);

  if (!user || user.role !== "student") {
    return (
      <main className="profile-page">
        <h1>Trebuie să fii autentificat ca student.</h1>
      </main>
    );
  }

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      ...profile
    };

    setUser(updatedUser);

    const users = JSON.parse(
      localStorage.getItem("ih_users") || "[]"
    );

    const updatedUsers = users.map((item) =>
      item.email === user.email ? updatedUser : item
    );

    localStorage.setItem(
      "ih_users",
      JSON.stringify(updatedUsers)
    );

    setEditing(false);
    setMessage("Profilul a fost actualizat cu succes!");
  };

  return (
    <main className="profile-page">

      <section className="profile-heading">
        <span className="form-label">CONTUL MEU</span>
        <h1>Profilul meu</h1>
        <p>Toate informațiile contului tău InternHub.</p>
      </section>

      <section className="profile-form">

        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase()}
        </div>

        <h2>{profile.name || "Student InternHub"}</h2>
        <p className="profile-email">{profile.email}</p>

        {!editing ? (
          <>
            <div className="profile-information">

              <div className="profile-item">
                <span>Nume complet</span>
                <strong>{profile.name || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>Email</span>
                <strong>{profile.email || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>Universitate</span>
                <strong>{profile.university || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>Specializare</span>
                <strong>{profile.specialization || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>An de studiu</span>
                <strong>{profile.year || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>Competențe</span>
                <strong>{profile.skills || "Necompletat"}</strong>
              </div>

              <div className="profile-item">
                <span>Despre mine</span>
                <strong>{profile.about || "Nu ai adăugat încă o descriere."}</strong>
              </div>

            </div>

            <button
              className="profile-button"
              onClick={() => setEditing(true)}
            >
              Editează profilul
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>

            <label>
              Nume complet
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                value={profile.email}
                disabled
              />
            </label>

            <label>
              Universitate
              <input
                name="university"
                value={profile.university}
                onChange={handleChange}
              />
            </label>

            <label>
              Specializare
              <input
                name="specialization"
                value={profile.specialization}
                onChange={handleChange}
              />
            </label>

            <label>
              An de studiu
              <select
                name="year"
                value={profile.year}
                onChange={handleChange}
              >
                <option value="">Alege anul</option>
                <option value="Anul I">Anul I</option>
                <option value="Anul II">Anul II</option>
                <option value="Anul III">Anul III</option>
                <option value="Anul IV">Anul IV</option>
                <option value="Master">Master</option>
              </select>
            </label>

            <label>
              Competențe
              <input
                name="skills"
                value={profile.skills}
                onChange={handleChange}
              />
            </label>

            <label>
              Despre mine
              <textarea
                name="about"
                rows="5"
                value={profile.about}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="profile-button">
              Salvează modificările
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={() => setEditing(false)}
            >
              Anulează
            </button>

          </form>
        )}

        {message && (
          <p className="status-message">{message}</p>
        )}

      </section>
    </main>
  );
}

export default StudentProfile;
