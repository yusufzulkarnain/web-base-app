import React, { useState } from "react";
import {
  Modal,
  Button,
  Form,
  Row,
  Col,
  InputGroup,
  Dropdown,
} from "react-bootstrap";

const AddParticipantModal = ({ show, onHide, onSubmit, locations = [] }) => {
  const [formData, setFormData] = useState({
    location_pickup_id: "",
    nik: "",
    name: "",
    birth_date: "",
    departement: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form setelah submit jika diperlukan
    setFormData({
      location_pickup_id: "",
      nik: "",
      name: "",
      birth_date: "",
      departement: "",
      phone: "",
    });
  };
  const handleLocationSelect = (id) => {
    setFormData((prev) => ({ ...prev, location_pickup_id: id }));
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg" backdrop="static">
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold" style={{ color: "#1b4d3e" }}>
          Tambah Penerima Baru
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <Form onSubmit={handleFormSubmit}>
          <Row>
            {/* Kolom Kiri */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  NIK
                </Form.Label>
                <Form.Control
                  type="text"
                  name="nik"
                  placeholder="Masukkan NIK"
                  value={formData.nik}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      nik: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  required
                  className="py-2 shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  Nama Lengkap
                </Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Nama sesuai KTP/ID"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="py-2 shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  Lokasi Penyaluran
                </Form.Label>
                <Dropdown onSelect={handleLocationSelect} className="w-100">
                  <Dropdown.Toggle
                    variant="white"
                    id="dropdown-location-add"
                    className="w-100 d-flex justify-content-between align-items-center shadow-sm border py-2"
                    style={{
                      borderRadius: "8px",
                      color: formData.location_pickup_id
                        ? "#212529"
                        : "#6c757d", // Warna placeholder jika kosong
                      backgroundColor: "#fff",
                    }}
                  >
                    <span className="text-truncate">
                      <i className="bi bi-geo-alt me-2 text-success"></i>
                      {/* Cari nama lokasi berdasarkan ID yang tersimpan di formData */}
                      {formData.location_pickup_id
                        ? locations.find(
                            (l) =>
                              l.id.toString() ===
                              formData.location_pickup_id.toString(),
                          )?.name
                        : "Pilih Lokasi..."}
                    </span>
                  </Dropdown.Toggle>

                  <Dropdown.Menu
                    className="w-100 shadow border-0"
                    style={{
                      maxHeight: "200px",
                      overflowY: "auto",
                      zIndex: 2000,
                    }}
                  >
                    <div className="px-3 py-2 fw-bold small text-muted text-uppercase">
                      Daftar Lokasi
                    </div>
                    <Dropdown.Divider />
                    {locations.map((loc) => (
                      <Dropdown.Item
                        key={loc.id}
                        eventKey={loc.id}
                        active={
                          formData.location_pickup_id.toString() ===
                          loc.id.toString()
                        }
                      >
                        {loc.name}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>

                {/* Hidden Input agar validasi 'required' HTML5 tetap bekerja saat submit */}
                <input
                  type="hidden"
                  name="location_pickup_id"
                  value={formData.location_pickup_id}
                  required
                />
              </Form.Group>
            </Col>

            {/* Kolom Kanan */}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  Tanggal Lahir
                </Form.Label>
                <Form.Control
                  type="date"
                  name="birth_date"
                  value={formData.birth_date}
                  onChange={handleChange}
                  required
                  className="py-2 shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  Departemen (Opsional)
                </Form.Label>
                <Form.Control
                  type="text"
                  name="departement"
                  placeholder="Contoh: Operasional"
                  value={formData.departement}
                  onChange={handleChange}
                  className="py-2 shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">
                  Nomor Telepon
                </Form.Label>
                <InputGroup className="shadow-sm">
                  <InputGroup.Text className="bg-light">+62</InputGroup.Text>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="812xxx"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value.replace(/\D/g, ""),
                      })
                    }
                    className="py-2"
                  />
                </InputGroup>
              </Form.Group>
            </Col>
          </Row>

          <div className="d-grid mt-4">
            <Button
              type="submit"
              className="py-3 fw-bold border-0"
              style={{ backgroundColor: "#1b4d3e", borderRadius: "12px" }}
            >
              Simpan Data Penerima
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddParticipantModal;
