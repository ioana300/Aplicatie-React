
import { createContext, useContext, useEffect, useState } from "react";
import initialInternships from "../data/initialInternships";

const AppContext = createContext(null);

const loadData = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
};

export function AppProvider({ children }) {
  const [internships, setInternships] = useState(() =>
    loadData("ih_offers", initialInternships)
  );

  const [applications, setApplications] = useState(() =>
    loadData("ih_apps", [])
  );

  const [company, setCompany] = useState(() =>
    loadData("ih_company", {
      name: "",
      description: "",
      city: "",
      website: "",
      email: ""
    })
  );

  const [user, setUser] = useState(() =>
    loadData("ih_user", null)
  );

  useEffect(() => {
    localStorage.setItem("ih_offers", JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    localStorage.setItem("ih_apps", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("ih_company", JSON.stringify(company));
  }, [company]);

  useEffect(() => {
    localStorage.setItem("ih_user", JSON.stringify(user));
  }, [user]);

  const saveOffer = (offer) => {
    if (offer.id) {
      setInternships(current =>
        current.map(item =>
          item.id === offer.id ? offer : item
        )
      );
    } else {
      setInternships(current => [
        {
          ...offer,
          id: Date.now(),
          company: company.name || "Companie demo"
        },
        ...current
      ]);
    }
  };

  const removeOffer = (id) => {
    setInternships(current =>
      current.filter(item => item.id !== id)
    );
  };

  const apply = (offer) => {
    if (!user || user.role !== "student") {
      return "Autentifică-te cu un cont de student pentru a aplica.";
    }

    const alreadyApplied = applications.some(
      item =>
        item.offerId === offer.id &&
        item.email === user.email
    );

    if (alreadyApplied) {
      return "Ai aplicat deja la acest internship.";
    }

    setApplications(current => [
      {
        id: Date.now(),
        offerId: offer.id,
        title: offer.title,
        company: offer.company,
        name: user.name,
        email: user.email,
        status: "În așteptare"
      },
      ...current
    ]);

    return "Aplicația a fost trimisă!";
  };

  const updateStatus = (id, status) => {
    setApplications(current =>
      current.map(item =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        internships,
        saveOffer,
        removeOffer,
        applications,
        apply,
        updateStatus,
        company,
        setCompany,
        user,
        setUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
