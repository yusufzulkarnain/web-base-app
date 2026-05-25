import React from "react";
import { Card, Form, InputGroup, Button } from "react-bootstrap";
import "../../pages/Qurban/css/DashboardQurban.css";

const UserActivitySection = ({
  user,
  dataTitip = [],
  nikInput,
  setNikInput,
  isLoading,
  suggestion,
  handleSubmit,
  formData,
  setFormData,
  handleSubmitFeedback,
  loadingFeedback,
  hasFeedBack,
}) => {
  if (!user) return null;

  return (
    <div className="action-section-container">
      {/* 1. FORM PENYERAHAN QR (Hanya jika belum ambil & belum titip) */}
      {user.status === "BELUM DI AMBIL" && dataTitip.length === 0 && (
        <Card
          className="border-0 shadow-sm mb-4"
          style={{ borderRadius: "15px" }}
        >
          <Card.Header
            className="bg-white py-3 border-0 px-4"
            style={{ borderRadius: "15px 15px 0 0" }}
          >
            <span className="fw-bold fs-5" style={{ color: "#1b4d3e" }}>
              Form Penitipan Kupon QR
            </span>
            <div
              className="p-3 d-flex align-items-start shadow-sm mt-3"
              style={{
                backgroundColor: "#e6f4ea",
                borderRadius: "12px",
                borderLeft: "5px solid #1b4d3e",
              }}
            >
              <div
                className="me-3"
                style={{ fontSize: "1.2rem", marginTop: "2px" }}
              >
                ℹ️
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "#1b4d3e",
                  lineHeight: "1.5",
                }}
              >
                <ul className="mb-0 ps-3">
                  <li className="mb-1">
                    Masukkan NIK rekan yang Anda beri{" "}
                    <strong>amanah/titipan</strong>.
                  </li>
                  <li className="mb-1">
                    Pastikan NIK <strong>Terdaftar sebagai penerima</strong> dan dalam <strong>Lokasi </strong>Yang Sama
                  </li>
                  <li className="mb-1">
                    NIK penerima hanya mempunyai <strong>Maks 10</strong> titipan.
                  </li>
                  <li style={{ fontWeight: "500" }}>
                    <strong>Perhatian:</strong> QR yang telah diserahkan{" "}
                    <strong>tidak dapat ditarik kembali</strong>.
                  </li>
                </ul>
              </div>
            </div>
          </Card.Header>
          <Card.Body className="px-4 pb-4">
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-muted">
                  Diserahkan Kepada (NIK):
                </Form.Label>
                <InputGroup className="shadow-sm rounded-3">
                  <InputGroup.Text className="bg-white border-end-0">
                    👤
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    placeholder="Masukkan NIK"
                    value={nikInput}
                    onChange={(e) =>
                      setNikInput(e.target.value.replace(/\D/g, ""))
                    }
                    required
                    className="border-start-0 py-3"
                    style={{ fontSize: "1rem", fontWeight: "500" }}
                  />
                </InputGroup>
                <div className="mt-2 px-1" style={{ minHeight: "24px" }}>
                  {isLoading ? (
                    <small className="text-muted">Mencari data...</small>
                  ) : suggestion ? (
                    <div
                      className="d-flex align-items-center p-2 rounded-3"
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #bbf7d0",
                      }}
                    >
                      <span className="me-2">✅</span>
                      <small className="fw-bold" style={{ color: "#166534" }}>
                        {nikInput} - {suggestion.name} ({suggestion.departement})
                      </small>
                    </div>
                  ) : nikInput.length >= 3 ? (
                    <small className="text-danger">NIK tidak ditemukan</small>
                  ) : null}
                </div>
              </Form.Group>
              <div className="d-grid">
                <Button
                  type="submit"
                  disabled={!suggestion || isLoading}
                  className="py-3 fw-bold text-white border-0"
                  style={{
                    backgroundColor: suggestion ? "#1b4d3e" : "#6c757d",
                    borderRadius: "12px",
                  }}
                >
                  {isLoading ? "Memproses..." : "Kirim Data"}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}

      {/* 2. FORM FEEDBACK (Hanya jika sudah ambil/titip & belum isi feedback) */}
      {user.status !== "BELUM DI AMBIL" && !hasFeedBack && (
        <Card
          className="border-0 shadow-sm mb-4"
          style={{ borderRadius: "15px" }}
        >
          <Card.Body className="px-4 pb-4">
            <Form onSubmit={handleSubmitFeedback}>
              <h6 className="fw-bold mb-3" style={{ color: "#1b4d3e" }}>
                Penilaian Pelayanan
              </h6>
              <p className="text-muted small mb-4">
                Partisipasi Anda sangat berarti bagi kami.
              </p>

              <Form.Group className="mb-4">
                <Form.Label
                  className="fw-bold small"
                  style={{ color: "#1b4d3e" }}
                >
                  1. Alur pelayanan pengambilan?
                </Form.Label>
                <div className="d-flex flex-wrap gap-3 mt-2">
                  {["Sangat Baik", "Baik", "Cukup", "Kurang"].map((option) => (
                    <Form.Check
                      inline
                      key={option}
                      type="radio"
                      label={option}
                      name="pelayanan"
                      checked={formData.pelayanan === option}
                      value={option}
                      onChange={(e) =>
                        setFormData({ ...formData, pelayanan: e.target.value })
                      }
                      required
                    />
                  ))}
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label
                  className="fw-bold small"
                  style={{ color: "#1b4d3e" }}
                >
                  2. Kebersihan dan ketertiban lokasi?
                </Form.Label>
                <div className="d-flex flex-wrap gap-3 mt-2">
                  {["Sangat Memuaskan", "Memuaskan", "Cukup", "Kurang"].map(
                    (option) => (
                      <Form.Check
                        inline
                        key={option}
                        type="radio"
                        label={option}
                        name="kebersihan"
                        checked={formData.kebersihan === option}
                        value={option}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            kebersihan: e.target.value,
                          })
                        }
                        required
                      />
                    ),
                  )}
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label
                  className="fw-bold small"
                  style={{ color: "#1b4d3e" }}
                >
                  3. Saran atau masukan:
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Tuliskan pesan Anda..."
                  className="bg-light border-0"
                  value={formData.saran}
                  onChange={(e) =>
                    setFormData({ ...formData, saran: e.target.value })
                  }
                />
              </Form.Group>

              <div className="d-grid">
                <Button
                  type="submit"
                  disabled={loadingFeedback}
                  className="py-3 fw-bold border-0"
                  style={{ backgroundColor: "#c5a059", borderRadius: "12px" }}
                >
                  {loadingFeedback
                    ? "Memproses..."
                    : "Kirim Penilaian & Aspirasi"}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      )}

      {/* 3. LIST PENERIMA TITIPAN (Hanya jika ada data titipan) */}
      {dataTitip.length > 0 && (
        <Card className="border-0 shadow-sm" style={{ borderRadius: "15px" }}>
          <Card.Header className="bg-white py-3 border-0 px-4">
            <span className="fw-bold fs-5" style={{ color: "#1b4d3e" }}>
              List Penerima QR (Titipan)
            </span>
          </Card.Header>
          <Card.Body className="px-3 pb-4">
            <div className="d-flex flex-wrap gap-2">
              {dataTitip.map((item, index) => (
                <div
                  key={index}
                  className="d-flex align-items-center shadow-sm"
                  style={{
                    backgroundColor: "#f0fdf4",
                    border: "1px solid #bbf7d0",
                    borderRadius: "50px",
                    padding: "6px 14px",
                    fontSize: "0.85rem",
                    color: "#166534",
                  }}
                >
                  <span
                    className="d-flex align-items-center justify-content-center me-2"
                    style={{
                      backgroundColor: "#1b4d3e",
                      color: "white",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      fontSize: "0.7rem",
                    }}
                  >
                    {index + 1}
                  </span>
                  <span className="text-truncate" style={{ fontWeight: "500" }}>
                    {item?.nik} - {item?.nama?.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default UserActivitySection;
