import React from "react";
import { Modal, Button } from "react-bootstrap";
import "../../pages/Qurban/css/DashboardQurban.css";

const StatusModal = ({
  show,
  onHide,
  type = "success", // success, error, feedback
  title,
  message,
  buttonText = "Tutup",
  onConfirm,
  children, // Untuk konten tambahan seperti daftar delegasi
}) => {
  // Konfigurasi tema berdasarkan Type
  const themes = {
    success: {
      icon: "✔️",
      bgColor: "#e6f4ea",
      iconColor: "#198754",
      btnColor: "#1b4d3e",
    },
    error: {
      icon: "⚠️",
      bgColor: "#fff1f0",
      iconColor: "#ff4d4f",
      btnColor: "#dc3545",
    },
    feedback: {
      icon: "✨",
      bgColor: "#f9f1e6",
      iconColor: "#c2a36d",
      btnColor: "#c2a36d",
    },
  };

  const theme = themes[type] || themes.success;

  return (
    <Modal show={show} onHide={onHide} centered backdrop="static" size="sm">
      <Modal.Body className="text-center p-4">
        {/* Dynamic Icon */}
        <div
          className="d-inline-flex align-items-center justify-content-center mb-3 shadow-sm"
          style={{
            width: "70px",
            height: "70px",
            backgroundColor: theme.bgColor,
            borderRadius: "50%",
            color: theme.iconColor,
            fontSize: "2rem",
          }}
        >
          <span>{theme.icon}</span>
        </div>

        {/* Dynamic Title & Message */}
        <h5 className="fw-bold mb-2" style={{ color: "#1b4d3e" }}>
          {title}
        </h5>
        <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
          {message}
        </p>

        {/* Slot untuk konten tambahan (seperti delegasi) */}
        {children}

        {/* Dynamic Button */}
        <Button
          className="w-100 fw-bold py-2 mt-2"
          style={{
            backgroundColor: theme.btnColor,
            border: "none",
            borderRadius: "12px",
          }}
          onClick={onConfirm || onHide}
        >
          {buttonText}
        </Button>
      </Modal.Body>
    </Modal>
  );
};

export default StatusModal;
