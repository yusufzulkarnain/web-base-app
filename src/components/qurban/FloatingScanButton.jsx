import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import "./FloatingScanButton.css";

const FloatingScanButton = () => {
  const navigate = useNavigate();

  return (
    <div className="fab-container">
      {/* Label bantuan yang muncul di samping tombol (opsional) */}
      <span className="fab-label">Scan Kupon</span>

      <Button
        className="fab-button shadow-lg border-0"
        onClick={() => navigate("/scan")}
      >
        <i className="bi bi-qr-code-scan"></i>
      </Button>
    </div>
  );
};

export default FloatingScanButton;
