import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Navbar, Button, Card } from "react-bootstrap";
import "./css/LoginQurban.css";
import { BASE_URL } from "../../config/BaseUrl.ts";
import StatusModal from "../../components/qurban/StatusModal.jsx";
import StatusCardQr from "../../components/qurban/StatusCardQr.jsx";
import WelcomeCard from "../../components/qurban/WelcomeCard.jsx";

const HomePageQurban = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [nikInput, setNikInput] = useState("");
  const [suggestion, setSuggestion] = useState(null); // Menyimpan {id, name}
  const [isLoading, setIsLoading] = useState(false);
  const [modalFedback, setModalFeedback] = useState(false);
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
        // setDataTitip(JSON.parse(delegateSession));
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


  return (
    <div
      style={{
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      {/* Navbar dengan Tema Idul Adha */}
      <Navbar
        variant="dark"
        className="px-3 py-3 shadow-sm"
        style={{background: "linear-gradient(135deg, #c5a059 0%, #e2c07d 100%)", borderBottom: "3px solid #1b4d3e"}}>
        <Container fluid>
          <Navbar.Brand className="fw-bold text-truncate" style={{ maxWidth: "70%" }}>
            AR-Rauf Qurban 2026
          </Navbar.Brand>
          <Button variant="outline-light" size="sm" onClick={handleLogout} className="rounded-pill px-3">
            Keluar
          </Button>
        </Container>
      </Navbar>

      <div>
        {/* Welcome Card */}
        <WelcomeCard userName={user?.name} />
        {/* Status Card QR*/}
        <Card className="border-0 shadow-sm mb-4 text-center" style={{ borderBottomLeftRadius: "50px", borderBottomRightRadius: "50px" }}>
          <Card.Body className="p-4">
            <div
              className="d-inline-block p-3 bg-white shadow-sm mb-3"
              style={{
                borderRadius: "12px",
                border: "2px solid #2d5a27",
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
      </div>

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
            style={{ color: "#2d5a27", fontSize: "0.75rem" }}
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
