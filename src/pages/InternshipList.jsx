
import { useState } from "react";
import { useApp } from "../context/AppContext";
import InternshipCard from "../components/InternshipCard";

function InternshipList() {
  const { internships } = useApp();

  const [search, setSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("Toate");
  const [selectedCity, setSelectedCity] = useState("Toate");

  const domains = [
    "Toate",
    ...new Set(internships.map(item => item.domain))
  ];

  const cities = [
    "Toate",
    ...new Set(internships.map(item => item.city))
  ];

  const filteredInternships = internships.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase());

    const matchesDomain =
      selectedDomain === "Toate" ||
      item.domain === selectedDomain;

    const matchesCity =
      selectedCity === "Toate" ||
      item.city === selectedCity;

    return matchesSearch && matchesDomain && matchesCity;
  });

  return (
    <main className="internship-page">

      <section className="internship-heading">
        <span>DESCOPERĂ OPORTUNITĂȚI</span>

        <h1>Găsește internship-ul potrivit pentru tine</h1>

        <p>
          Explorează ofertele publicate de companii
          și descoperă următoarea oportunitate.
        </p>
      </section>

      <section className="search-section">

        <input
          type="text"
          placeholder="Caută după titlu sau companie..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={selectedDomain}
          onChange={e => setSelectedDomain(e.target.value)}
        >
          {domains.map(domain => (
            <option key={domain} value={domain}>
              {domain === "Toate" ? "Toate domeniile" : domain}
            </option>
          ))}
        </select>

        <select
          value={selectedCity}
          onChange={e => setSelectedCity(e.target.value)}
        >
          {cities.map(city => (
            <option key={city} value={city}>
              {city === "Toate" ? "Toate orașele" : city}
            </option>
          ))}
        </select>

      </section>

      <section className="results-section">

        <div className="results-heading">
          <h2>Oferte disponibile</h2>

          <span>
            {filteredInternships.length} rezultate
          </span>
        </div>

        {filteredInternships.length > 0 ? (
          <div className="internships-grid">

            {filteredInternships.map(item => (
              <InternshipCard
                key={item.id}
                item={item}
              />
            ))}

          </div>
        ) : (
          <div className="empty-results">
            <h3>Nu am găsit rezultate</h3>
            <p>
              Încearcă să modifici termenul de căutare
              sau filtrele selectate.
            </p>
          </div>
        )}

      </section>

    </main>
  );
}

export default InternshipList;
