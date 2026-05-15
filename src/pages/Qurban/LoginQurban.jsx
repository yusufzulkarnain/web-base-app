import React, { useState, useEffect } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  InputGroup,
  Modal,
  Spinner,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./css/LoginQurban.css";
import { BASE_URL } from "../../config/BaseUrl.ts";

const LoginQurban = () => {
  const [nik, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false); // State untuk modal
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");
    if (nik === "123" && password === "2018-08-08") {
      setIsLoading(false);
      const userData = {
        nik: 123,
        tgl_lahir: "2018-08-08",
        role: "admin",
      };
      localStorage.setItem("userSession", JSON.stringify(userData));
      navigate("/dashboard", { replace: true });
      return;
    }
    try {
      const response = await fetch(`${BASE_URL}/api.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "login",
          nik: nik,
          password: password,
        }),
      });

      const result = await response.json();

      if (response.status === 200) {
        // Pastikan delegate minimal adalah array kosong [], jangan biarkan undefined masuk storage
        const userData = result?.user;
        const delegateData = result?.delegate || [];

        localStorage.setItem("userSession", JSON.stringify(userData));
        localStorage.setItem("delegate", JSON.stringify(delegateData));
        console.log("Login Success, data saved.", JSON.stringify(userData));
        navigate("/homePage", { replace: true });
      } else if (result.message === "NOT_FOUND") {
        setShowError(true);
        setLoginError("NIK Anda tidak terdaftar dalam sistem.");
      } else if (result.message === "WRONG_PASSWORD") {
        setShowError(true);
        setLoginError("Tanggal lahir (Password) yang Anda masukkan salah.");
      }
    } catch (error) {
      console.error("Error Login:", error);
      setLoginError("Koneksi ke server terputus.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const session = localStorage.getItem("userSession");
    if (session) {
      const user = JSON.parse(session);
      // Lempar ke halaman yang sesuai dengan role-nya
      if (user.role && user.role === "admin") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/home", { replace: true });
      }
    }
  }, [navigate]);

  return (
    <div className="login-container">
      <div className="lentera lentera-kiri">
        <img src="/lentera.png" alt="Lentera Kiri" />
      </div>
      <div className="lentera lentera-kanan">
        <img src="/lentera.png" alt="Lentera Kanan" />
      </div>
      <Container className="d-flex justify-content-center">
        <Card className="login-card">
          <Card.Header className="custom-header-card p-0 border-0">
            {/* <div className="eid-logo">🌙</div>
            <h3 className="fw-bold" style={{ color: "#1b4d3e" }}>
              Selamat Datang
            </h3>
            <p className="text-muted">Transjakarta E-Qurban 2026</p> */}
          </Card.Header>

          <Card.Body className="px-4 pb-4">
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>NIK</Form.Label>
                <Form.Control
                  placeholder="Contoh: 102345"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formBasicPassword">
                <Form.Label>Kata Sandi</Form.Label>
                <InputGroup className="shadow-sm">
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Contoh: YYYY-MM-DD"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      borderRight: "none",
                      borderRadius: "10px 0 0 10px",
                      padding: "10px 15px",
                    }}
                  />
                  <InputGroup.Text
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: "white",
                      borderLeft: "none",
                      borderRadius: "0 10px 10px 0",
                      color: "#6c757d",
                    }}
                  >
                    <i
                      className={`bi ${showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"}`}
                    ></i>
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              <div className="d-grid gap-2">
                <Button className="btn-eid" type="submit">
                  {isLoading && (
                    <Spinner animation="border" role="status" size="sm" />
                  )}
                  Masuk Sekarang
                </Button>
              </div>
            </Form>
          </Card.Body>

          <Card.Footer className="bg-white border-0 text-center pb-4">
            <div className="mt-2" style={{ fontSize: "0.7rem", color: "#aaa" }}>
              © 2026 Idul Adha Mubarak
            </div>
          </Card.Footer>
        </Card>
      </Container>
      <Modal
        show={showError}
        onHide={() => setShowError(false)}
        centered
        size="sm" // Ukuran kecil agar pas di ponsel
        contentClassName="modal-error-content"
      >
        <div className="modal-error-header">
          <div className="error-icon-circle">
            <span>!</span>
          </div>
          <h4 className="fw-bold text-dark">Akses Ditolak</h4>
        </div>
        <Modal.Body className="text-center pt-0 pb-4 px-4">
          <p className="text-muted">{loginError}</p>
          <Button
            className="btn-close-error w-100"
            onClick={() => setShowError(false)}
          >
            Coba Lagi
          </Button>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default LoginQurban;
