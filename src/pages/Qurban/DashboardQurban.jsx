import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Navbar,
  Button,
  Card,
  Row,
  Col,
  Badge,
  Nav,
} from "react-bootstrap";

import "./css/DashboardQurban.css";
import { BASE_URL } from "../../config/BaseUrl.ts";
import DashboardChart from "../DashboardChart.jsx";
import FloatingScanButton from "../../components/qurban/FloatingScanButton.jsx";

const DashboardQurban = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalPenerima: 0,
    sudahDiambil: 0,
    sisa: 0,
    titipan: 0,
  });
  const [locationStats, setLocationStats] = useState([]);
  const currentTime = new Date();

  const formatDate = (date) => {
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };
  const fetchDashboardStats = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get_stats" }),
      });
      const res = await response.json();
      if (res.status === "success") {
        // Kita sesuaikan properti API dengan properti state Anda
        setStats({
          totalPenerima: res.data.total_participants,
          sudahDiambil: res.data.by_status["SUDAH DI AMBIL"],
          sisa: res.data.by_status["BELUM DI AMBIL"],
          titipan: res.data.by_status["DI TITIPKAN"],
        });
        setLocationStats(res.data.by_location);
      }
    } catch (error) {
      console.error("Gagal mengambil statistik:", error);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  useEffect(() => {
    const savedSession = localStorage.getItem("userSession");
    if (!savedSession) {
      navigate("/login");
    } else {
      setUser(JSON.parse(savedSession));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const ProgressBarDinamis = ({ percentage, color, isHovered }) => {
    const [animatedWidth, setAnimatedWidth] = React.useState(0);

    const runAnimation = React.useCallback(() => {
      setAnimatedWidth(0);
      setTimeout(() => {
        setAnimatedWidth(percentage);
      }, 50);
    }, [percentage]);

    // Jalankan saat pertama kali load
    React.useEffect(() => {
      runAnimation();
    }, [runAnimation]);

    // HANYA jalan jika properti isHovered dari Card induknya bernilai true
    React.useEffect(() => {
      if (isHovered) {
        runAnimation();
      }
    }, [isHovered, runAnimation]);

    return (
      <div
        className="mt-3"
        style={{
          height: "6px",
          backgroundColor: "#eee",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${animatedWidth}%`,
            height: "100%",
            backgroundColor: color,
            borderRadius: "10px",
            transition:
              animatedWidth === 0
                ? "none"
                : "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>
    );
  };

  const LokasiCard = ({ loc }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    const percentage =
      loc.value > 0 ? Math.min((loc.terambil / loc.value) * 100, 100) : 0;

    return (
      <Col xs={6} sm={6} md={4} lg={3} className="mb-3">
        <Card
          className="border-0 shadow-sm h-100"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)} // Reset agar bisa dipicu lagi nanti
          style={{
            borderRadius: "12px",
            transition: "transform 0.3s ease",
            transform: isHovered ? "translateY(-5px)" : "translateY(0)",
          }}
        >
          <Card.Body className="p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <div
                  className="text-muted small fw-bold text-uppercase"
                  style={{ fontSize: "0.7rem" }}
                >
                  {loc.name ?? "-"}
                </div>
                <h4 className="fw-bold mb-0" style={{ color: "#1b4d3e" }}>
                  {loc.terambil}{" "}
                  <span
                    className="text-muted small fw-normal"
                    style={{ fontSize: "0.85rem" }}
                  >
                    / {loc.value} Pax
                  </span>
                </h4>
              </div>
              <div
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "35px",
                  height: "35px",
                  backgroundColor: `${loc.color}15`,
                }}
              >
                <i className="bi bi-geo-alt" style={{ color: loc.color }}></i>
              </div>
            </div>

            {/* Kirim status hover lokal ke Progress Bar */}
            <ProgressBarDinamis
              percentage={percentage}
              color={loc.color}
              isHovered={isHovered}
            />

            <div className="d-flex justify-content-between mt-1">
              <small className="text-muted" style={{ fontSize: "0.6rem" }}>
                Distribusi
              </small>
              <small
                className="fw-bold"
                style={{ fontSize: "0.6rem", color: loc.color }}
              >
                {percentage.toFixed(0)}%
              </small>
            </div>
          </Card.Body>
        </Card>
      </Col>
    );
  };

  if (!user) return null;

  return (
    <div
      style={{
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
      className="dashboard-container"
    >
      {/* Navbar */}
      <Navbar
        // bg="dark"
        variant="dark"
        className="px-4 py-3 justify-content-between shadow custom-navbar"
        style={{
           borderBottom: "4px solid #c5a059",
          borderBottomLeftRadius: "15px",
          borderBottomRightRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)", // Shadow lebih tegas
          zIndex: 1000
          }}
      >
        <Navbar.Brand className="fw-bold">Dashboard Qurban 2026</Navbar.Brand>
        <div className="d-flex align-items-center">
          <Button variant="danger" size="sm" onClick={handleLogout}>
            Keluar
          </Button>
        </div>
      </Navbar>

      <Container className="mt-2">
        <Nav
          variant="underline"
          defaultActiveKey="/home"
          className="custom-nav"
        >
          <Nav.Item>
            <Nav.Link href="/home">Beranda</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/penerima">Data Penerima</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/feedback">Feedback</Nav.Link>
          </Nav.Item>
        </Nav>
        <FloatingScanButton />
        {/* Header Welcome */}
        <Card
          className="border-0 shadow-sm mb-4 mt-4 animate__animated animate__fadeIn custom-card-dashboard"
          style={{ borderRadius: "15px" }}
        >
          <Card.Body className="p-4 d-flex justify-content-between align-items-center">
            {/* SISI KIRI: SALAM */}
            <div>
              <h4 className="fw-bold mb-1" style={{ color: "#1b4d3e" }}>
                Selamat Datang, {user.nama}
              </h4>
              <p className="text-muted mb-0">
                Login sebagai:{" "}
                <Badge bg="info" text="dark" style={{ fontSize: "0.75rem" }}>
                  {user.role}
                </Badge>
              </p>
            </div>

            {/* SISI KANAN: JAM & TANGGAL (Hanya tampil di layar desktop) */}
            <div className="text-end d-none d-md-block">
              <h5 className="text-muted fw-medium text-white">
                {formatDate(currentTime)}
              </h5>
            </div>
          </Card.Body>
        </Card>

        <Row className="g-3 mb-4">
          {/* KOLOM KIRI: Dashboard Chart */}
          <Col xs={12} lg={5} xl={4}>
            {/* <DashboardChart locationData={locationStats} /> */}
            <DashboardChart
              locationData={locationStats.map((loc) => ({
                name: loc.name,
                value: loc.terambil,
                color: loc.color,
              }))}
            />
          </Col>

          {/* KOLOM KANAN: Statistik Cards (Nested Grid) */}
          <Col xs={12} lg={7} xl={8}>
            <Row className="g-3">
              {/* Card 1: Total Penerima */}
              <Col xs={12} sm={6}>
                <Card
                  className="text-center shadow-sm h-100 card-clickable"
                  style={{
                    borderRadius: "15px",
                    borderLeft: "5px solid #0d6efd",
                  }}
                  onClick={() =>
                    navigate("/penerima", {
                      state: { filterStatus: "Semua" },
                    })
                  }
                >
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <div className="text-muted mb-1 small fw-bold text-uppercase">
                      Total Penerima
                    </div>
                    <h2 className="fw-bold text-primary mb-0">
                      {stats.totalPenerima}
                    </h2>
                  </Card.Body>
                </Card>
              </Col>

              {/* Card 2: Sudah Diambil */}
              <Col xs={12} sm={6}>
                <Card
                  className="text-center shadow-sm h-100 card-clickable "
                  style={{
                    borderRadius: "15px",
                    borderLeft: "5px solid #198754",
                  }}
                  onClick={() =>
                    navigate("/penerima", {
                      state: { filterStatus: "SUDAH DI AMBIL" },
                    })
                  }
                >
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <div className="text-muted mb-1 small fw-bold text-uppercase">
                      Sudah Diambil
                    </div>
                    <h2 className="fw-bold text-success mb-0">
                      {stats.sudahDiambil}
                    </h2>
                  </Card.Body>
                </Card>
              </Col>

              {/* Card 3: Amanah/Titipan */}
              <Col xs={12} sm={6}>
                <Card
                  className="text-center shadow-sm h-100 card-clickable"
                  style={{
                    borderRadius: "15px",
                    borderLeft: "5px solid #6f42c1",
                  }}
                  onClick={() =>
                    navigate("/penerima", {
                      state: { filterStatus: "DI TITIPKAN" },
                    })
                  }
                >
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <div className="text-muted mb-1 small fw-bold text-uppercase">
                      Amanah/Titipan
                    </div>
                    <h2 className="fw-bold mb-0" style={{ color: "#6f42c1" }}>
                      {stats.titipan}
                    </h2>
                  </Card.Body>
                </Card>
              </Col>

              {/* Card 4: Belum Diambil */}
              <Col xs={12} sm={6}>
                <Card
                  className="text-center shadow-sm h-100 card-clickable"
                  style={{
                    borderRadius: "15px",
                    borderLeft: "5px solid #ffc107",
                  }}
                  onClick={() =>
                    navigate("/penerima", {
                      state: { filterStatus: "BELUM DI AMBIL" },
                    })
                  }
                >
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <div className="text-muted mb-1 small fw-bold text-uppercase">
                      Belum Diambil
                    </div>
                    <h2 className="fw-bold text-warning mb-0">{stats.sisa}</h2>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            {/* Row Baru: Statistik per Lokasi (Kuota) */}
            <Row className="g-3 mt-4">
              {locationStats.map((loc, index) => (
                <LokasiCard key={index} loc={loc} />
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DashboardQurban;
