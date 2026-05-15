import React, { useState, useEffect } from "react";
import {
  Navbar,
  Container,
  Button,
  Nav,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import ModalDetailPenerima from "../../components/qurban/ModalDetailPenerima.jsx";
import { BASE_URL } from "../../config/BaseUrl.ts";
import AddParticipantModal from "../../components/qurban/AddParticipantModal.jsx";
import HeaderActionListParticipant from "../../components/qurban/HeaderActionListParticipant.jsx";
import ParticipantTable from "../../components/qurban/ParticipantTable.jsx";
const TabelPenerimaQurban = () => {
  const location = useLocation();
  const initialStatus = location.state?.filterStatus || "Semua";
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [user, setUser] = useState(null);
  const [qrValue, setQrValue] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [toastErrorMessage, setToastErrorMessage] = useState("");
  const [showToastError, setShowToastError] = useState(false);

  const [participants, setParticipants] = useState([]);
  const [totalData, setTotalData] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("Semua");
  const [locations, setLocations] = useState([]);
  const [limit, setLimit] = useState(10);

  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.filterStatus) {
      setStatusFilter(location.state.filterStatus);
    }
  }, [location.state, isLoading]);

  useEffect(() => {
    const savedSession = localStorage.getItem("userSession");
    if (!savedSession) {
      navigate("/login");
    } else {
      setUser(JSON.parse(savedSession));
    }
  }, [navigate]);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchData = async (limitPage) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "list_participants",
          page: currentPage,
          limit: limitPage,
          search: searchTerm,
          status: statusFilter,
          location_id: locationFilter,
        }),
      });
      const res = await response.json();
      if (res.status === "success") {
        setParticipants(res.participants);
        setTotalPages(res.total_pages);
        setTotalData(res.total);
      }
    } catch (err) {
      console.error("Gagal ambil data:", err);
    } finally {
      setIsLoading(false);
    }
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

  // Trigger fetch saat page/filter berubah
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchData(limit);
    }, 500);
    return () => clearTimeout(delayDebounce);
    // Ini sudah benar, tapi pastikan saat filter diubah, Page HARUS balik ke 1
  }, [currentPage, searchTerm, statusFilter, locationFilter]);

  // Handle pindah halaman
  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleShowDetail = (user) => {
    console.log("User yang diklik:", user);
    const qrValue = JSON.stringify({
      id: user?.id,
      nik: user?.nik,
      dob: user?.birth_date,
    });
    const encodedQrValue = btoa(qrValue);
    console.log("Encoded QR Value:", encodedQrValue);
    setSelectedUser(user);
    setQrValue(encodedQrValue);
    setShowModal(true);
  };

  const handleAddParticipant = async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Gabungkan properti action dengan data dari form modal
        body: JSON.stringify({
          action: "add_participant",
          ...data,
        }),
      });

      // Cek jika respon server tidak oke (e.g. 404 atau 500)
      if (!response.ok) {
        setToastErrorMessage("Gagal menambah Penerima: " + response.status);
        setShowToastError(true);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const res = await response.json();

      if (res.status === "success") {
        // 1. Tutup Modal
        setShowAddModal(false);
        setShowToast(true);
        setToastMessage(res.message);

        // 3. Refresh Data Tabel (Pastikan fungsi ini ada di komponen kamu)
        if (typeof fetchData === "function") {
          fetchData(limit);
        }
      } else {
        setToastErrorMessage(res.message);
        setShowToastError(true);
      }
    } catch (error) {
      console.error("Gagal menambah peserta:", error);
      setToastErrorMessage("Gagal menambah Penerima: " + error.message);
      setShowToastError(true);
    }
  };

  const handleExportXls = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "export_participants",
          status: statusFilter, // Kirim filter status aktif
          location: locationFilter, // Kirim filter lokasi aktif
          search: searchTerm, // Kirim kata kunci pencarian aktif
        }),
      });

      if (!response.ok) throw new Error("Gagal export data");

      // Ubah respon menjadi Blob (Binary Large Object)
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Trigger Download
      const link = document.createElement("a");
      link.href = url;
      link.download = `Export_Qurban_${statusFilter}_${new Date().getTime()}.xls`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Export error:", error);
      alert("Maaf, gagal mengunduh data Excel.");
    }
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    fetchData(newLimit);
    // setCurrentPage(1); // Reset ke halaman 1 saat limit berubah
  };

  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
      className="dashboard-container"
    >
      {/* Navbar yang sama */}
      <Navbar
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
      <ToastContainer
        position="top-end"
        className="p-3"
        style={{ zindex: 9999 }}
      >
        <Toast
          onClose={() => {
            setShowToastError(false);
            setToastErrorMessage("");
          }}
          show={showToastError}
          delay={3000}
          bg="danger"
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Gagal</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastErrorMessage}</Toast.Body>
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

      <Container className="mt-2 mb-2">
        <Nav
          variant="underline"
          defaultActiveKey="/penerima"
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

        <HeaderActionListParticipant
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          locationFilter={locationFilter}
          setLocationFilter={setLocationFilter}
          locations={locations}
          setCurrentPage={setCurrentPage}
          setShowAddModal={setShowAddModal}
          participantsCount={participants.length} // Jumlah data yang sedang difilter/tampil
          totalData={totalData} // Total record dari server
          handleExportXls={handleExportXls}
          limit={limit}
          setLimit={handleLimitChange}
        />

        {/* Table Section */}
        <ParticipantTable
          participants={participants}
          isLoading={isLoading}
          totalData={totalData}
          currentPage={currentPage}
          totalPages={totalPages}
          changePage={changePage}
          handleShowDetail={handleShowDetail}
        />
      </Container>

      <ModalDetailPenerima
        show={showModal}
        onHide={() => setShowModal(false)}
        data={selectedUser}
        qrValue={qrValue}
      />
      <AddParticipantModal
        show={showAddModal}
        onHide={() => setShowAddModal(false)}
        onSubmit={handleAddParticipant}
        locations={locations} // Pass data lokasi dari state Anda
      />
    </div>
  );
};

export default TabelPenerimaQurban;
