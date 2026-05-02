import React from "react";
import "./Dashboard.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Link,
} from "react-router-dom";
import Anggota from "./pages/Anggota";
import IuranWajib from "./pages/Iuran";
import IuranSukarela from "./pages/Sukarela";
import Kredit from "./pages/Kredit";
import Home from "./pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Nav, Container } from "react-bootstrap";
import * as Icons from "lucide-react";
import { NavLink } from "react-router-dom";

function Navigation() {
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <button onClick={() => navigate("/anggota")}>Anggota</button>
      <button onClick={() => navigate("/iuran-wajib")}>Iuran Wajib</button>
      <button onClick={() => navigate("/iuran-sukarela")}>
        Iuran Sukarela
      </button>
      <button onClick={() => navigate("/kredit")}>Kredit</button>
    </nav>
  );
}

function App() {
  const [homeActive, setHomeActive] = React.useState(true);
  // React.useEffect(() => {
  //   speak();
  // }, []);
  // const speak = () => {
  //   if ("speechSynthesis" in window) {
  //     const utterance = new SpeechSynthesisUtterance("KOPKARTRANS Dashboard");
  //     utterance.lang = "id-ID"; // Bahasa Indonesia
  //     utterance.rate = 1; // Kecepatan bicara (0.1 - 10)
  //     utterance.pitch = 1; // Pitch suara (0 - 2)
  //     window.speechSynthesis.speak(utterance);
  //   } else {
  //     alert("Browser tidak mendukung Speech Synthesis.");
  //   }
  // };
  return (
    <Router>
      <div className="dashboard-container">
        <header className="header">
          <img
            src="/img/ic_launcher.png"
            alt="Logo"
            width={50}
            style={{ marginRight: "10px", marginBottom: "10px" }}
          />
          <h4>KOPKARTRANS Dashboard</h4>
        </header>

        {/* <Navigation /> */}
        <Navbar bg="light" expand="lg" className="mb-4 px-4 nav">
          {/* <Container> */}

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link
                as={NavLink}
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                onClick={() => setHomeActive(true)}
              >
                <div
                  className={homeActive ? "rounded-icon" : "rounded-icon-white"}
                >
                  <Icons.Home
                    size={homeActive ? 14 : 22}
                    color={homeActive ? "#FFFFFF" : "#06367C"}
                    strokeWidth={2}
                  />
                </div>
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/anggota"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                onClick={() => setHomeActive(false)}
              >
                Anggota
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/iuran-wajib"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Iuran Wajib
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/iuran-sukarela"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                onClick={() => setHomeActive(false)}
              >
                Iuran Sukarela
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/kredit"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                onClick={() => setHomeActive(false)}
              >
                Kredit
              </Nav.Link>
            </Nav>
            <Navbar.Text>
              Signed in as: <a href="#login">Mark Otto</a>
            </Navbar.Text>
          </Navbar.Collapse>
          {/* </Container> */}
        </Navbar>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/anggota" element={<Anggota />} />
            <Route path="/iuran-wajib" element={<IuranWajib />} />
            <Route path="/iuran-sukarela" element={<IuranSukarela />} />
            <Route path="/kredit" element={<Kredit />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
