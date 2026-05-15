import React from "react";
import { Badge } from "react-bootstrap";
import { QRCodeSVG } from "qrcode.react";
import "../../pages/Qurban/css/DashboardQurban.css";
import logotj from '../../assets/img/logotj.png'

const StatusCardQr = ({ user, encodedQrValue, hasFeedBack }) => {
  // Jika data user belum load, jangan tampilkan apa-apa
  if (!user) return null;

  return (
    <div className="status-card-container text-center">
      {/* KONDISI 1: BELUM DI AMBIL (Tampilkan QR) */}
      {user.status === "BELUM DI AMBIL" && (
        <div className="animate__animated animate__fadeIn">
          <div className="mb-3">
            <h6 className="fw-bold" style={{ color: "#1b4d3e" }}>
              ID QR Pengambilan
            </h6>
            <p className="text-muted small">
              Tunjukkan QR ini kepada petugas untuk divalidasi
            </p>
          </div>

          <div className="d-inline-block p-3 bg-white shadow-sm rounded-4 border">
            <QRCodeSVG
              value={encodedQrValue}
              size={180}
              level={"H"}
              includeMargin={false}
              imageSettings={{
                src: logotj,
                height: 30,
                width: 30,
                excavate: true,
              }}
            />
          </div>

          <div className="mt-4">
            <Badge
              bg="light"
              text="dark"
              className="border px-3 py-2 rounded-pill shadow-sm"
            >
              <i className="bi bi-geo-alt-fill text-success me-2"></i>
              <span className="fw-bold">
                Lokasi : {user.location_pick_name}
              </span>
            </Badge>
          </div>
        </div>
      )}

      {/* KONDISI 2: DI TITIPKAN */}
      {user.status === "DI TITIPKAN" && (
        <div className="py-4 animate__animated animate__fadeIn">
          <h6
            className="text-muted small fw-bold mb-2 text-uppercase"
            style={{ letterSpacing: "1px" }}
          >
            Status Penyerahan QR
          </h6>
          <h4
            className="fw-bold mb-0"
            style={{ color: "#1b4d3e", lineHeight: "1.4", fontSize: "1.2rem" }}
          >
            QR telah diserahkan kepada: <br />
            <span className="fs-4" style={{ color: "#c5a059" }}>
              {user.delegate_to || "Penerima Amanah"}
            </span>
          </h4>
        </div>
      )}

      {/* KONDISI 3: SUDAH DI AMBIL */}
      {user.status === "SUDAH DI AMBIL" && (
        <div className="py-4 animate__animated animate__fadeIn">
          <h6 className="text-muted small fw-bold mb-2 text-uppercase">
            Status Pengambilan
          </h6>
          <h4
            className="fw-bold mb-0"
            style={{ color: "#1b4d3e", fontSize: "1.5rem" }}
          >
            <span style={{ color: "#c5a059" }}>{user.status}</span>
          </h4>
          <p className="text-muted small mt-2">Daging qurban telah diterima.</p>
        </div>
      )}

      {/* KONDISI 4: FEEDBACK (Hanya jika sudah ambil/titip) */}
      {hasFeedBack && user.status !== "BELUM DI AMBIL" && (
        <div className="px-4 d-flex flex-column align-items-center mt-4 pt-4 border-top">
          <div
            className="d-inline-flex align-items-center justify-content-center mb-3 shadow-sm"
            style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#f9f1e6",
              borderRadius: "50%",
              color: "#c2a36d",
              fontSize: "1.8rem",
            }}
          >
            <span>✨</span>
          </div>
          <small
            className="text-center text-muted fst-italic"
            style={{ maxWidth: "250px" }}
          >
            "Jazakumullah Khairan Katsiran atas waktu dan masukan Anda."
          </small>
        </div>
      )}
    </div>
  );
};

export default StatusCardQr;
