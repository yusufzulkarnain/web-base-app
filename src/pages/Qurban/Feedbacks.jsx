import React, { useState, useEffect } from 'react';
import { BASE_URL } from "../../config/BaseUrl.ts";
import "./css/DashboardQurban.css";
import "./css/LoginQurban.css";
import "./css/FeedbackChat.css";
import { Container, Card, Stack, Spinner, Button, Nav, Navbar, Col,Row} from 'react-bootstrap';
import { User, Clock, MessageSquare, RefreshCw, Star } from 'lucide-react';
import {useNavigate} from 'react-router-dom';

const FeedbackPage = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fungsi Fetch Data dari API PHP
  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get_all_feedback" }),
      });
      const result = await response.json();
      if (result.status === 'success') {
        setFeedbacks(result.data);
      }
    } catch (error) {
      console.error("Error fetching feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Fungsi Helper untuk Warna Random (Sama seperti sebelumnya)
  const colors = ['info', 'success', 'warning', 'danger', 'primary'];
  const getRandomColor = (id) => colors[id % colors.length];

  // Fungsi Helper untuk Format Waktu (Tanpa Detik)
  const formatTime = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('id-ID');
  };

  return (
    <div className="pb-10 dashboard-container">
      {/* Header Section */}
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
          defaultActiveKey="/feedback"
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
      </Container>

      {/* Main Content */}
      <div className="max-w-md mx-auto  mt-4">
       <Container className="fluid">
          {loading ? (
            <div className="text-center mt-5">
              <Spinner animation="border" variant="primary" size="sm" />
              <p className="text-muted small mt-2">Memuat data...</p>
            </div>
          ) : feedbacks.length > 0 ? (
            <Stack gap={4}>
        {feedbacks.map((item) => {
          const colorTheme = getRandomColor(item.id);
          
          return (
            <div key={item.id} className="chat-entry d-flex align-items-start gap-3">
              
              {/* 1. Avatar Bulat di Sebelah Kiri */}
              <div className={`avatar-circle flex-shrink-0 bg-${colorTheme}-subtle shadow-sm`}>
                <User size={24} className={`text-${colorTheme}`} />
              </div>

              {/* 2. Gelembung Chat (Bubble) */}
              <div className="chat-bubble shadow-sm position-relative">
                
                {/* Header di dalam Bubble (Nama & Waktu) */}
                <div className="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom border-light">
                  <div>
                    <div className={`fw-bold text-${colorTheme} text-uppercase`} style={{ fontSize: '13px', letterSpacing: '0.5px' }}>
                      {item.participant_name}
                    </div>
                    <div className="text-muted" style={{ fontSize: '11px' }}>
                      NIK: {item.nik}
                    </div>
                  </div>
                  
                  <div className="text-muted text-end pl-3" style={{ fontSize: '10px', minWidth: '70px' }}>
                    <div className="fw-bold">{formatTime(item.created_at)}</div>
                    <div>{formatDate(item.created_at)}</div>
                  </div>
                </div>

                {/* Konten Poin-Poin */}
                <Row className="g-2 mb-3">
                  <Col xs={6}>
                    <small className="text-muted d-block fw-bold" style={{ fontSize: '9px' }}>ALUR PELAYANAN</small>
                    <span className="text-dark fw-medium small">{item.alur_pelayanan}</span>
                  </Col>
                  <Col xs={6}>
                    <small className="text-muted d-block fw-bold" style={{ fontSize: '9px' }}>KEBERSIHAN</small>
                    <span className="text-dark fw-medium small">{item.kebersihan}</span>
                  </Col>
                </Row>

                {/* Area Saran */}
                <div className="bg-light p-2 rounded-2 mt-2">
                  <small className="text-muted d-block fw-bold mb-1" style={{ fontSize: '9px' }}>SARAN :</small>
                  <p className="small mb-0 text-secondary fst-italicleading-relaxed" style={{ fontSize: '12.5px' }}>
                    "{item.saran || 'Tidak ada saran tambahan'}"
                  </p>
                </div>

              </div>
            </div>
          );
        })}
      </Stack>
          ) : (
            <div className="text-center mt-5 text-muted">
              <MessageSquare size={48} className="mb-3 opacity-25" />
              <p className="small">Belum ada feedback yang masuk</p>
            </div>
          )}
      </Container>
      {/* CSS internal untuk animasi spin icon refresh */}
        <style>
          {`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .animate-spin {
              animation: spin 1s linear infinite;
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default FeedbackPage;