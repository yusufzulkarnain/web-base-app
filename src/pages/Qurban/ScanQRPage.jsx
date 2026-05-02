import React, { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  Button,
  Modal,
  Spinner,
  Badge,
  Card,
  Dropdown,
  Toast,
  Container,
  Col,
  Row,
  Navbar,
  ToastContainer,
} from "react-bootstrap";
import { Buffer } from "buffer"; // Gunakan 'npm install buffer'
import "./css/ScanQRPage.css";
import { BASE_URL } from "../../config/BaseUrl.ts";

const ScanQRPage = ({ idLocation, titleParams }) => {
  // Logic States
  // const [qrValue, setQrValue] = useState(null);
  const [dataParticipant, setDataParticipant] = useState(null);
  const [visibleModal, setVisibleModal] = useState(false);
  const [loadingFetch, setLoadingFetch] = useState(false);
  const [loadingValidate, setLoadingValidate] = useState(false);
  const [locations, setLocations] = useState([]);
  const [selectedLoc, setSelectedLoc] = useState({
    id: "", // Jangan biarkan undefined
    name: "",
  });
  const [modalError, setModalError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Logic Lock (Sama dengan React Native isScanning)
  const isScanning = useRef(true);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    fetchLocations();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsMounted(true);
    }, 300);

    return () => {
      setIsMounted(false);
      const el = document.getElementById("reader");
      if (el) el.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const scannerContainer = document.getElementById("reader");

    // 1. Sapu bersih isi container sebelum mulai
    if (scannerContainer) scannerContainer.innerHTML = "";

    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: (viewfinderWidth, viewfinderHeight) => {
        const minEdge = Math.min(viewfinderWidth, viewfinderHeight);
        const boxSize = Math.floor(minEdge * 0.7);
        return {
          width: boxSize,
          height: boxSize,
        };
      },
      aspectRatio: 1.0,
      rememberLastUsedCamera: false,
    });

    scanner.render(onCodeScanned, (err) => {});

    return () => {
      scanner.clear().catch((e) => console.log("Clear err:", e));
      if (scannerContainer) scannerContainer.innerHTML = "";
    };
  }, [isMounted]);

  const onCodeScanned = async (rawValue) => {
    // 🔒 LOCK Logic (Critical)
    if (!isScanning.current || visibleModal) return;

    isScanning.current = false;

    try {
      // --- VALIDASI 1: Base64 ---
      const base64Regex =
        /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
      if (!base64Regex.test(rawValue)) {
        // setModalError(true);
        // setErrorMessage("QR Tidak Valid");
        throw new Error("QR Tidak Valid");
      }

      // 2. DECODE (Sama dengan logic RN menggunakan Buffer)
      const decodedString = Buffer.from(rawValue, "base64").toString("utf-8");

      // --- VALIDASI 2: JSON ---
      let parsedData;
      try {
        parsedData = JSON.parse(decodedString);
      } catch (e) {
        // setModalError(true);
        // setErrorMessage("QR bukan data valid");
        throw new Error("QR bukan data valid");
      }

      // --- VALIDASI 3: Properti ID ---
      if (!parsedData || !parsedData.id) {
        // setModalError(true);
        // setErrorMessage("ID peserta tidak ditemukan");
        throw new Error("ID peserta tidak ditemukan");
      }

      // --- SUCCESS CASE ---
      // setQrValue(parsedData);
      setLoadingFetch(true);
      // Fetch Data dari API PHP (Gunakan fetch/axios)
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "login",
          nik: parsedData.nik,
          password: parsedData.dob,
        }),
      });
      const result = await response.json();
      if (response.status !== 200) {
        setModalError(true);
        setErrorMessage(result.message);
        throw new Error(result.message);
      }
      setDataParticipant(result);
      setLoadingFetch(false);
      setVisibleModal(true);
    } catch (error) {
      setLoadingFetch(false);

      // Reset lock jika gagal agar bisa scan lagi
      setTimeout(() => {
        isScanning.current = true;
      }, 1500);
    }
  };

  const handleSubmit = async () => {
    // Logic Lokasi (Sama dengan RN)
    if (
      dataParticipant?.user?.location_pickup_id.toString() !==
      selectedLoc.id.toString()
    ) {
      setModalError(true);
      setErrorMessage(
        `Gagal! QR hanya bisa divalidasi di lokasi: ${selectedLoc.name}`,
      );
      handleCloseModal();
      return;
    }

    setLoadingValidate(true);
    try {
      // Tembak API Validasi PHP
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        body: JSON.stringify({
          action: "validasi_qr",
          nik: dataParticipant.user.nik.toString(),
          id: dataParticipant.user.id,
        }),
      });
      const result = await response.json();

      if (result.status === "success") {
        setToastMessage(result.message);
        setShowToast(true);
        handleCloseModal();
      } else {
        setModalError(true);
        setErrorMessage(result.message);
        // alert(result.message);
        handleCloseModal();
      }
    } catch (e) {
      setModalError(true);
      setErrorMessage("Gagal! Terjadi kesalahan server.");
      //   alert("Terjadi kesalahan server");
    } finally {
      setLoadingValidate(false);
    }
  };

  const handleCloseModal = () => {
    setVisibleModal(false);
    // setQrValue(null);
    setDataParticipant(null);
    setTimeout(() => {
      isScanning.current = true;
    }, 1000);
  };

  const fetchLocations = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "get_locations",
        }),
      });
      const res = await response.json();
      if (res.status === "success") {
        setLocations(res.data);
      }
    } catch (err) {
      console.error("Gagal mengambil lokasi:", err);
    }
  };

  return (
    <div
      style={{
        // backgroundColor: "#254d75ff",
        minHeight: "100vh",
        paddingBottom: "40px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      <Navbar
        variant="dark"
        className="px-4 py-3 justify-content-between shadow"
        style={{
          background: "linear-gradient(135deg, #1b4d3e 0%, #2d6a4f 100%)",
          borderBottom: "3px solid #c5a059",
        }}
      >
        <Navbar.Brand className="fw-bold">DashboardQurban 2026</Navbar.Brand>
        <div className="d-flex align-items-center">
          <Button variant="danger" size="sm" onClick={() => console.log("k")}>
            Keluar
          </Button>
        </div>
      </Navbar>
      <ToastContainer
        position="top-end"
        className="p-3"
        style={{ zindex: 9999 }}
      >
        <Toast
          onClose={() => {
            setModalError(false);
            setErrorMessage("");
          }}
          show={modalError}
          delay={3000}
          bg="danger"
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Gagal</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{errorMessage}</Toast.Body>
        </Toast>
        <Toast
          onClose={() => {
            setShowToast(false);
            setToastMessage("");
          }}
          show={showToast}
          delay={3000}
          bg="success"
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Berhasil</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>

      <Container fluid className="p-0 mt-2">
        <Row className="g-0 justify-content-center">
          {" "}
          {/* g-0 menghapus gap/margin antar kolom */}
          {/* 
       xs={12} membuat full di HP. 
       Jika di laptop mau tetap full, hapus md={6} lg={4}.
       Jika mau tetap proporsional di laptop tapi full di HP, biarkan seperti di bawah.
    */}
          <Col xs={12} lg={8} className="px-3">
            <Dropdown
              className="w-100"
              onSelect={(id, e) => {
                const name = e.target.innerText;
                setSelectedLoc({ id: id, name: name });
              }}
            >
              <Dropdown.Toggle
                variant="light"
                id="dropdown-basic"
                // Pastikan ada w-100
                className="w-100 d-flex justify-content-between align-items-center shadow-sm border py-2 px-3"
                style={{ borderRadius: "10px" }}
              >
                <span className="text-truncate">
                  {" "}
                  <i className="bi bi-geo-alt-fill me-2 text-success"></i>
                  {selectedLoc.name || "Pilih Lokasi"}
                </span>
              </Dropdown.Toggle>

              <Dropdown.Menu
                className="shadow-lg border-0 mt-2 custom-dropdown-menu w-100"
                style={{ zIndex: 1060, borderRadius: "12px" }}
              >
                <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                  {locations.map((loc) => (
                    <Dropdown.Item
                      key={loc.id}
                      eventKey={loc.id.toString()}
                      active={selectedLoc.id === loc.id.toString()}
                      className="py-2 px-3"
                    >
                      {loc.name}
                    </Dropdown.Item>
                  ))}
                </div>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>
      </Container>

      <div className="scan-container">
        <Card
          className="shadow-sm scanner-card"
          style={{ borderRadius: "15px" }}
        >
          <Card.Body className="p-0 position-relative">
            {selectedLoc.id === "" && (
              <div className="text-center p-5">
                <p className="mt-2">Belum Ada Lokasi</p>
              </div>
            )}
            {isMounted ? (
              <div
                id="reader"
                style={{
                  width: "100%",
                  display: selectedLoc.id !== "" ? "block" : "none",
                }}
              ></div>
            ) : (
              <div className="text-center p-5">
                <Spinner animation="border" variant="success" />
                <p className="mt-2">Menyiapkan Kamera...</p>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Modal Detail Participant (BottomSheet Version) */}

        {/* Global Loader */}
        {loadingFetch && (
          <div className="loading-overlay text-center">
            <Spinner animation="grow" variant="light" />
            <p className="text-white mt-2">Mohon Tunggu...</p>
          </div>
        )}
      </div>

      <Modal
        show={visibleModal}
        onHide={handleCloseModal}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title className="h6 fw-bold">Data Penerima</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="info-row">
            <span className="label">NIK</span>
            <span className="value">: {dataParticipant?.user?.nik}</span>
          </div>
          <div className="info-row">
            <span className="label">Nama</span>
            <span className="value">: {dataParticipant?.user?.name}</span>
          </div>
          <div className="info-row">
            <span className="label">Total Pax</span>
            <span className="value">
              :
              <Badge bg="danger" className="ms-1">
                {dataParticipant?.delegate?.length
                  ? dataParticipant.delegate.length + 1
                  : 1}{" "}
                / Pack
              </Badge>
            </span>
          </div>

          <hr />
          <p className="fw-bold small mb-1">Amanah Pengambilan:</p>
          <div className="delegasi-box">
            {dataParticipant?.delegate?.length > 0 ? (
              dataParticipant.delegate.map((item, i) => (
                <div key={i} className="small text-muted">
                  • {item.nik} - {item.nama}
                </div>
              ))
            ) : (
              <div className="small text-muted italic">Tidak ada delegasi</div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className="w-100 fw-bold border-0"
            style={{ backgroundColor: "#1b4d3e" }}
            onClick={handleSubmit}
            disabled={loadingValidate}
          >
            {loadingValidate ? <Spinner size="sm" /> : "VALIDASI"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ScanQRPage;
