import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Navbar, Button, Card } from "react-bootstrap";
import "./css/LoginQurban.css";
import { BASE_URL } from "../../config/BaseUrl.ts";
import StatusModal from "../../components/qurban/StatusModal.jsx";
import StatusCardQr from "../../components/qurban/StatusCardQr.jsx";
import WelcomeCard from "../../components/qurban/WelcomeCard.jsx";
import UserActivitySection from "../../components/qurban/UserActivitySection.jsx";

const HomePageQurban = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [nikInput, setNikInput] = useState("");
  const [dataTitip, setDataTitip] = useState([]);
  const [suggestion, setSuggestion] = useState(null); // Menyimpan {id, name}
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    pelayanan: "",
    kebersihan: "",
    saran: "",
  });
  const [modalFedback, setModalFeedback] = useState(false);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [hasFeedBack, setHasFeedBack] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState(false);

  useEffect(() => {
    initApp();
  }, []);

  useEffect(() => {
    if (nikInput === "") {
      setSuggestion(null);
      return;
    }

    setIsLoading(true);
    const delayDebounceFn = setTimeout(() => {
      fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "get_participant_by_nik",
          nik: nikInput,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.status === "success") {
            setSuggestion(res.data);
          } else {
            setSuggestion(null);
          }
        })
        .catch(() => setSuggestion(null))
        .finally(() => setIsLoading(false));
    }, 1000); // Debounce 1 detik

    return () => clearTimeout(delayDebounceFn);
  }, [nikInput]);

  const initApp = async () => {
    console.log("1. initApp dimulai...");
    try {
      const session = localStorage.getItem("userSession");

      if (!session || session === "undefined" || session === "null") {
        navigate("/login", { replace: true });
        return;
      }

      const parsedUser = JSON.parse(session);
      setUser(parsedUser);
      checkFeedback(parsedUser.id);

      await refreshUserData2(parsedUser);

      const delegateSession = localStorage.getItem("delegate");
      if (
        delegateSession &&
        delegateSession !== "undefined" &&
        delegateSession !== "null"
      ) {
        setDataTitip(JSON.parse(delegateSession));
      }
    } catch (error) {
      console.error("Critical error:", error);
      navigate("/login", { replace: true });
    }
  };

  const checkFeedback = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "check_feedback_status",
          participant_id: id,
        }),
      });
      const result = await response.json(); // Ekstrak data JSON dari response
      setHasFeedBack(result.exists);
      console.log("hasFeedBack", result);
    } catch (error) {
      console.error("Submit Error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!suggestion) {
      setErrorMessage("Mohon masukkan NIK yang valid terlebih dahulu.");
      setShowError(true);
      return;
    }

    // Cegah menitipkan ke diri sendiri
    if (suggestion.id === user.id) {
      setErrorMessage("Anda tidak bisa menitipkan QR kepada diri sendiri.");
      setShowError(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "submit_delegation",
          from_participant_id: user?.id,
          to_participant_id: suggestion?.id,
        }),
      });

      const result = await response.json();

      if (response.status === 200) {
        // 1. Tampilkan Modal Sukses
        // setShowSuccess(true);
        // 4. Reset input pencarian
        setNikInput("");
        setSuggestion(null);
        // 5. Refresh data
        refreshUserData();
      } else {
        // Tangkap error dari logik API (Lokasi beda, Limit 10, atau Rantai Titipan)
        setErrorMessage(result.message || "Gagal menyimpan delegasi");
        setShowError(true);
      }
    } catch (error) {
      console.error("Error submit delegation:", error);
      setErrorMessage("Terjadi kesalahan koneksi ke server.");
      setShowError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshUserData = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "login",
          nik: user?.nik,
          password: user?.birth_date, // Pastikan key password sesuai dengan di handleLogin
        }),
      });

      const result = await response.json();

      if (response.status === 200) {
        const updatedUser = result.user;
        const updatedDelegates = result.delegate || [];

        // 1. Update States
        setUser(updatedUser);
        setDataTitip(updatedDelegates);

        // 2. Update LocalStorage agar data terbaru tersimpan
        localStorage.setItem("userSession", JSON.stringify(updatedUser));
        localStorage.setItem("delegate", JSON.stringify(updatedDelegates));
        setShowSuccess(true);
        console.log("Data refreshed from server.");
      }
    } catch (error) {
      console.error("Gagal refresh data:", error);
    }
  };

  // Tambahkan parameter currentUser
  const refreshUserData2 = async (currentUser) => {
    if (!currentUser || !currentUser.nik) {
      console.log("Gagal refresh: Data user tidak valid");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "login",
          nik: currentUser.nik, // Pakai parameter
          password: currentUser.birth_date, // Pakai parameter
        }),
      });

      const result = await response.json();

      if (response.status === 200) {
        const updatedUser = result.user;
        const updatedDelegates = result.delegate || [];

        setUser(updatedUser);
        setDataTitip(updatedDelegates);

        localStorage.setItem("userSession", JSON.stringify(updatedUser));
        localStorage.setItem("delegate", JSON.stringify(updatedDelegates));
        console.log("Data refreshed from server.");
      }
    } catch (error) {
      console.error("Gagal refresh data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const qrValue = JSON.stringify({
    id: user?.id,
    nik: user?.nik,
    dob: user?.birth_date,
  });
  const encodedQrValue = btoa(qrValue);

  if (!user) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-success mb-2"></div>
          <p>Inisialisasi Data...</p>
        </div>
      </div>
    );
  }

  const handleSubmitFeedback = async (e) => {
    e.preventDefault(); // Mencegah reload halaman
    setLoadingFeedback(true);

    // Ambil participant_id dari session/local storage (asumsi user sudah login)
    const userData = JSON.parse(localStorage.getItem("userSession"));
    const participantId = userData?.id || null;

    console.log({
      participant_id: participantId,
      alur_pelayanan: formData.pelayanan,
      kebersihan: formData.kebersihan,
      saran: formData.saran,
    });

    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "submit_feedback",
          participant_id: participantId,
          alur_pelayanan: formData.pelayanan,
          kebersihan: formData.kebersihan,
          saran: formData.saran,
        }),
      });
      const data = await response.json();
      if (response.ok && data.status === "success") {
        // Reset form
        setFormData({ pelayanan: "", kebersihan: "", saran: "" });
        setModalFeedback(true);
      } else {
        setErrorFeedback(true); // Set error message(true);
      }
    } catch (error) {
      console.error("Submit Error:", error);
      setErrorFeedback(true);
    } finally {
      setLoadingFeedback(false);
    }
  };

  return (
    <div
      style={{
        // backgroundColor: "#f4f7f6",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
      className="dashboard-container"
    >
      {/* Navbar dengan Tema Idul Adha */}
      <Navbar
        variant="dark"
        className="px-3 py-3 shadow-sm custom-navbar"
        style={{
        //  background: "linear-gradient(135deg, #1b4d3e 0%, #2d6a4f 100%)", // Aktifkan jika perlu
        borderBottom: "4px solid #c5a059",
        borderBottomLeftRadius: "15px",
        borderBottomRightRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)", // Shadow lebih tegas
        zIndex: 1000
        }}
      >
        <Container fluid>
          <Navbar.Brand
            className="fw-bold text-truncate"
            style={{ maxWidth: "70%" }}
          >
            Transjakarta Qurban 2026
          </Navbar.Brand>
          <Button
            variant="outline-light"
            size="sm"
            onClick={handleLogout}
            className="rounded-pill px-3"
          >
            Keluar
          </Button>
        </Container>
      </Navbar>
      <WelcomeCard userName={user?.name} />
      <Container className="mt-4">
        {/* Welcome Card */}
        
        {/* Status Card QR*/}
        <Card
          className="border-0 shadow-sm mb-4 text-center"
          style={{ borderRadius: "15px", }}
        >
          <Card.Body className="p-4">
            <div
              className="d-inline-block p-3 bg-white shadow-sm mb-3"
              style={{
                borderRadius: "12px",
                border: "2px solid #c5a059",
                maxWidth: "100%",
                overflowWrap: "break-word",
                wordBreak: "break-word",
              }}
            >
              <StatusCardQr
                user={user}
                encodedQrValue={encodedQrValue}
                hasFeedBack={hasFeedBack}
              />
            </div>
          </Card.Body>
        </Card>
        {/* User Activity Section Bottom */}
        <UserActivitySection
          user={user}
          dataTitip={dataTitip}
          nikInput={nikInput}
          setNikInput={setNikInput}
          isLoading={isLoading}
          suggestion={suggestion}
          handleSubmit={handleSubmit}
          formData={formData}
          setFormData={setFormData}
          handleSubmitFeedback={handleSubmitFeedback}
          loadingFeedback={loadingFeedback}
          hasFeedBack={hasFeedBack}
        />
      </Container>

      {/* 1. Modal Sukses */}
      <StatusModal
        show={showSuccess}
        onHide={() => setShowSuccess(false)}
        type="success"
        title="Alhamdulillah!"
        message="Data berhasil tersimpan dalam sistem."
        onConfirm={() => {
          setShowSuccess(false);
          setNikInput("");
        }}
      >
        {/* Mengirim konten tambahan lewat children */}
        <div
          className="mb-3 p-2 bg-light text-start"
          style={{ borderRadius: "10px", border: "1px dashed #ced4da" }}
        >
          <p
            className="fw-bold mb-1 text-center"
            style={{ color: "#1b4d3e", fontSize: "0.75rem" }}
          >
            Pengambilan daging qurban sudah diserahkan kepada:
          </p>
          <div
            style={{ fontSize: "0.7rem" }}
            className="text-muted text-center italic"
          >
            • {user?.delegate_to}
          </div>
        </div>
      </StatusModal>
      {/* 2. Modal Error */}
      <StatusModal
        show={showError}
        onHide={() => setShowError(false)}
        type="error"
        title="Gagal Menyerahkan QR"
        message={errorMessage}
        buttonText="Perbaiki Data"
      />
      {/* 3. Modal Feedback */}
      <StatusModal
        show={modalFedback}
        onHide={() => setModalFeedback(false)}
        type="feedback"
        title="Jazakumullah Khairan!"
        message='"Terima kasih atas penilaian dan aspirasi yang Anda berikan."'
        buttonText="Kembali"
        onConfirm={() => {
          setModalFeedback(false);
          checkFeedback(user.id);
        }}
      />
      {/* 4. Modal Error Feedback */}
      <StatusModal
        show={errorFeedback}
        onHide={() => {
          setErrorFeedback(false);
        }}
        type="error"
        title="Gagal mengirim penilaian. Pastikan koneksi internet Anda stabil."
        message={errorMessage}
        buttonText="Coba Lagi"
      />
    </div>
  );
};

export default HomePageQurban;
