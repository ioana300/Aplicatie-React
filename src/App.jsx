
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import InternshipList from "./pages/InternshipList";
import InternshipDetails from "./pages/InternshipDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentProfile from "./pages/StudentProfile";
import MyApplications from "./pages/MyApplications";
import CompanyProfile from "./pages/CompanyProfile";
import CompanyDashboard from "./pages/CompanyDashboard";

import "./App.css";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>

        <div className="app">

          <Navbar />

          <Routes>

            <Route path="/" element={<Home />} />

            <Route
              path="/internships"
              element={<InternshipList />}
            />

            <Route
              path="/internships/:id"
              element={<InternshipDetails />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/student/profile"
              element={<StudentProfile />}
            />

            <Route
              path="/student/applications"
              element={<MyApplications />}
            />

            <Route
              path="/company/profile"
              element={<CompanyProfile />}
            />

            <Route
              path="/company/dashboard"
              element={<CompanyDashboard />}
            />

            <Route
              path="*"
              element={
                <main className="not-found">
                  <h1>404</h1>
                  <h2>Pagina nu a fost găsită.</h2>
                  <a href="/">Înapoi la pagina principală</a>
                </main>
              }
            />

          </Routes>

          <Footer />

        </div>

      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
