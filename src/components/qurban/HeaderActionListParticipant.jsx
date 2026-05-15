import React from "react";
import { Card, Row, Col, Form, Dropdown, Button } from "react-bootstrap";

const HeaderActionListParticipant = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  locationFilter,
  setLocationFilter,
  locations = [],
  setCurrentPage,
  setShowAddModal,
  participantsCount,
  totalData,
  handleExportXls,
  limit,
  setLimit
}) => {
  // Helper untuk reset page saat filter berubah
  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <Card
      className="border-0 shadow-sm mt-4 mb-4"
      style={{ borderRadius: "15px" }}
    >
      <Card.Body className="p-3">
        {/* Baris Pertama: Search & Filters */}
        <Row className="g-3 align-items-center">
          {/* 1. Search NIK */}
          <Col xs={12} md={3}>
            <Form.Control
              placeholder="Cari NIK..."
              className="shadow-sm border-0 bg-light py-2"
              style={{ borderRadius: "8px" }}
              value={searchTerm}
              onChange={(e) =>
                handleFilterChange(setSearchTerm, e.target.value)
              }
            />
          </Col>

          {/* 2. Filter Status */}
          <Col xs={12} md={3}>
            <Dropdown
              onSelect={(val) => handleFilterChange(setStatusFilter, val)}
            >
              <Dropdown.Toggle
                variant="white"
                className="w-100 d-flex justify-content-between align-items-center shadow-sm border py-2"
                style={{
                  borderRadius: "8px",
                  color: "#444",
                  backgroundColor: "#fff",
                }}
              >
                <span>
                  <i className="bi bi-filter-left me-2 text-success"></i>
                  {statusFilter === "Semua" ? "Semua Status" : statusFilter}
                </span>
              </Dropdown.Toggle>
              <Dropdown.Menu className="w-100 shadow border-0">
                <Dropdown.Item eventKey="Semua">Semua Status</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item eventKey="BELUM DI AMBIL">
                  Belum Diambil
                </Dropdown.Item>
                <Dropdown.Item eventKey="DI TITIPKAN">
                  Di Titipkan
                </Dropdown.Item>
                <Dropdown.Item eventKey="SUDAH DI AMBIL">
                  Sudah Diambil
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>

          {/* 3. Filter Lokasi */}
          <Col xs={12} md={3}>
            <Dropdown
              onSelect={(val) => handleFilterChange(setLocationFilter, val)}
            >
              <Dropdown.Toggle
                variant="white"
                className="w-100 d-flex justify-content-between align-items-center shadow-sm border py-2"
                style={{
                  borderRadius: "8px",
                  color: "#444",
                  backgroundColor: "#fff",
                }}
              >
                <span className="text-truncate">
                  <i className="bi bi-geo-alt me-2 text-success"></i>
                  {locationFilter === "Semua"
                    ? "Semua Lokasi"
                    : locations.find((l) => l.id === locationFilter)?.name ||
                      "Lokasi"}
                </span>
              </Dropdown.Toggle>
              <Dropdown.Menu
                className="w-100 shadow border-0"
                style={{ maxHeight: "200px", overflowY: "auto" }}
              >
                <Dropdown.Item eventKey="Semua">Semua Lokasi</Dropdown.Item>
                <Dropdown.Divider />
                {locations.map((loc) => (
                  <Dropdown.Item key={loc.id} eventKey={loc.id}>
                    {loc.name}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </Col>

          {/* 4. Tombol Add */}
          <Col xs={12} md={3}>
            <Button
              className="w-100 fw-bold py-2 shadow-sm border-0 d-flex align-items-center justify-content-center text-white"
              style={{
                backgroundColor: "#1b4d3e",
                borderRadius: "8px",
                fontSize: "1.2rem", // Ukuran ikon sedikit diperbesar agar lebih proporsional
              }}
              onClick={() => setShowAddModal(true)}
              title="Tambah Penerima" // Menambahkan tooltip saat mouse diarahkan ke tombol
            >
              <i className="bi bi-person-plus-fill"></i>
            </Button>
          </Col>
        </Row>

        {/* Baris Kedua: Stats & Export */}
        <Row className="g-3 align-items-center mt-3">
          <Col xs={12} md={6}>
            <div className="d-flex align-items-center justify-content-start flex-nowrap gap-2 ps-1 w-100">
              <div style={{ width: "fit-content" }}>
              <Dropdown onSelect={(val) => setLimit(val)}>
                  <Dropdown.Toggle
                    variant="white"
                    size="sm"
                    className="d-flex justify-content-between align-items-center shadow-sm border py-1 px-2"
                    style={{
                      borderRadius: "8px",
                      color: "#666",
                      backgroundColor: "#f8f9fa",
                      fontSize: "0.85rem",
                      minWidth: "60px",
                      border: "none"
                    }}
                  >
                    <span className="fw-bold">{limit}</span>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="shadow border-0" style={{ minWidth: "80px" }}>
                    <Dropdown.Item eventKey="10" className="small">10</Dropdown.Item>
                    <Dropdown.Item eventKey="50" className="small">50</Dropdown.Item>
                    <Dropdown.Item eventKey="100" className="small">100</Dropdown.Item>
                  </Dropdown.Menu>
              </Dropdown>
              </div>
              

              <div className="text-muted small">
                Menampilkan <strong>{participantsCount}</strong> dari{" "}
                <strong>{totalData}</strong> data peserta
              </div>
            </div>
          </Col>
          <Col xs={12} md={6} className="text-md-end">
            <Button
              variant="outline-success"
              className="fw-bold py-2 px-4 shadow-sm border-2 d-inline-flex align-items-center justify-content-center w-100 w-md-auto"
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
              onClick={handleExportXls}
            >
              <i className="bi bi-file-earmark-excel me-2"></i>
              Export ke Excel (.xls)
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default HeaderActionListParticipant;
