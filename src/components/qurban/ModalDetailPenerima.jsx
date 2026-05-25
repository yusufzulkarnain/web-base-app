import React from "react";
import { Modal, Button, Row, Col, Badge } from "react-bootstrap";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";

// Import logo untuk di tengah QR
// import logoTJ from "/logoTJ.png";

const ModalDetailPenerima = ({ show, onHide, data, qrValue }) => {
  if (!data) return null;

  const downloadQRCode = () => {
    const canvas = document.getElementById("qr-gen");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `QR_${data.name}_${data.nik}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="md" // Ukuran sedang agar pas di tablet/desktop
      className="p-2" // Beri sedikit nafas untuk layar HP sangat kecil
    >
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title
          className="fw-bold"
          style={{ color: "#1b4d3e", fontSize: "1.2rem" }}
        >
          Detail Penerima Qurban
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="pt-3">
        <Row className="gy-4 align-items-center">
          {/* Kolom QR Code */}
          <Col xs={12} md={5} className="text-center">
            <div
              className="d-inline-block p-3 bg-white shadow-sm mb-3"
              style={{ borderRadius: "12px", border: "1px solid #f0f0f0" }}
            >
              {/* Gunakan QRCodeCanvas dan beri ID 'qr-gen' */}
              <QRCodeCanvas
                id="qr-gen"
                value={qrValue}
                size={160}
                level={"H"}
                imageSettings={{
                  src: "/logoTJ.png",
                  height: 26,
                  width: 28,
                  excavate: true,
                }}
              />
            </div>

            {/* Tombol Download di bawah QR */}
            <Button
              variant="outline-success"
              size="sm"
              className="d-block mx-auto rounded-pill px-3"
              onClick={downloadQRCode}
              style={{ fontSize: "0.8rem", fontWeight: "bold" }}
            >
              <i className="bi bi-download me-2"></i>
              Simpan QR Code
            </Button>
          </Col>

          {/* Kolom Informasi Teks */}
          <Col xs={12} md={7}>
            <div className="ps-md-2">
              <div className="mb-3">
                <label className="small text-muted d-block">Nama Lengkap</label>
                <span className="fw-bold text-dark fs-5">
                  {data.name} - {data.nik}
                </span>
              </div>
              <div className="mb-3">
                <span className="fw-bold text-dark fs-5">
                  {data.departement ?? '-'}
                </span>
              </div>
              <div className="mb-3">
                <label className="small text-muted d-block">
                  Tanggal Lahir
                </label>
                <span className="fw-bold text-dark fs-5">
                  {data.birth_date}
                </span>
              </div>

              <div className="mb-3">
                <label className="small text-muted d-block">
                  Status Pengambilan
                </label>
                <Badge
                  bg={
                    data.status === "SUDAH DI AMBIL"
                      ? "success"
                      : data.status === "DI TITIPKAN"
                        ? "warning"
                        : "secondary"
                  }
                  className="rounded-pill px-3 py-2 mt-1"
                >
                  {data.status}
                </Badge>
              </div>

              <div className="mb-3">
                <label className="small text-muted d-block">
                  Waktu Pengambilan
                </label>
                <span className="fw-bold text-dark fs-5">
                  {data.taken_at ? data.taken_at : "Belum ada riwayat"}
                </span>
              </div>

              <div
                className="p-2 bg-light rounded-3 d-flex align-items-center justify-content-center"
                style={{
                  fontSize: "0.8rem",
                  borderLeft: "4px solid #1b4d3e",
                  minHeight: "45px", // Opsi: berikan tinggi minimum agar seragam
                }}
              >
                {/* Ikon dipisah dalam span atau div sendiri */}
                <div className="me-2 align-self-start">
                  <i
                    className="bi bi-info-circle"
                    style={{ color: "#1b4d3e" }}
                  ></i>
                </div>

                {/* Teks dalam div sendiri agar bisa center */}
                <div className="text-center">
                  Data ini diverifikasi melalui sistem E-Qurban Transjakarta.
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer className="border-0 pt-0">
        <Button
          variant="success"
          className="w-100 py-2 fw-bold"
          style={{ backgroundColor: "#1b4d3e", borderRadius: "10px" }}
          onClick={onHide}
        >
          Tutup
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalDetailPenerima;
