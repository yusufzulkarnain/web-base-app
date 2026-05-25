import React from "react";
import { Card, Table, Badge, Button } from "react-bootstrap";

const ParticipantTable = ({
  participants = [],
  isLoading,
  totalData,
  currentPage,
  totalPages,
  changePage,
  handleShowDetail,
}) => {
  return (
    <Card
      className="border-0 shadow-sm overflow-hidden"
      style={{ borderRadius: "15px" }}
    >
      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success mb-2" role="status"></div>
          <div className="text-muted">Memuat data...</div>
        </div>
      ) : (
        <>
          <Table responsive hover className="mb-0" striped>
            <thead className="bg-light">
              <tr>
                <th className="px-4 py-3 border-0 text-uppercase small fw-bold">
                  No
                </th>
                <th className="px-4 py-3 border-0 text-uppercase small fw-bold">
                  Nama
                </th>
                <th className="py-3 border-0 text-uppercase small fw-bold">
                  NIK
                </th>
                <th className="py-3 border-0 text-uppercase small fw-bold">
                  Departemen
                </th>
                <th className="py-3 border-0 text-uppercase small fw-bold">
                  Status
                </th>
                <th className="py-3 border-0 text-uppercase small fw-bold">
                  Lokasi
                </th>
                <th className="text-center py-3 border-0 text-uppercase small fw-bold">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {participants.length > 0 && !isLoading ? (
                participants.map((item, index) => (
                  <tr key={item.id} style={{ verticalAlign: "middle" }}>
                    <td
                      className="px-4 py-3 fw-medium"
                      style={{ color: "#1b4d3e" }}
                    >
                      {(currentPage - 1) * 10 + (index + 1)}
                      {/* Penomoran yang menyesuaikan halaman */}
                    </td>
                    <td
                      className="px-4 py-3 fw-bold"
                      style={{ color: "#1b4d3e" }}
                    >
                      {item.name}
                    </td>
                    <td
                      className="py-3 text-muted"
                      style={{ fontSize: "0.9rem" }}
                    >
                      {item.nik}
                    </td>
                    <td
                      className="py-3 text-muted"
                      style={{ fontSize: "0.9rem" }}
                    >
                      {item.departement ?? '-'}
                    </td>
                    <td className="py-3">
                      <Badge
                        bg={
                          item.status === "SUDAH DI AMBIL"
                            ? "success"
                            : item.status === "DI TITIPKAN"
                              ? "warning"
                              : "secondary"
                        }
                        className="rounded-pill px-3 py-2"
                      >
                        {item.status}
                      </Badge>
                    </td>
                    <td
                      className="py-3 text-muted"
                      style={{ fontSize: "0.85rem" }}
                    >
                      {item.location_name || "-"}
                    </td>
                    <td className="text-center py-3">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="rounded-pill px-3 fw-bold"
                        onClick={() => handleShowDetail(item)}
                      >
                        Detail
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    Data tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          {/* Pagination Controls */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center p-3 bg-white border-top gap-3">
            <small className="text-muted fw-bold">
              Total: <span className="text-dark">{totalData}</span> Data
            </small>

            <div className="d-flex align-items-center gap-2">
              <Button
                variant="outline-success"
                size="sm"
                className="rounded-pill px-3 fw-bold"
                disabled={currentPage === 1}
                onClick={() => changePage(currentPage - 1)}
              >
                <i className="bi bi-chevron-left me-1"></i>
                Sebelumnya
              </Button>

              <div className="mx-2 text-center" style={{ minWidth: "100px" }}>
                <span
                  className="small text-muted d-block"
                  style={{ fontSize: "0.7rem" }}
                >
                  Halaman
                </span>
                <span className="fw-bold text-success">{currentPage}</span>
                <span className="small text-muted mx-1">/</span>
                <span className="fw-bold text-dark">{totalPages}</span>
              </div>

              <Button
                variant="outline-success"
                size="sm"
                className="rounded-pill px-3 fw-bold"
                disabled={currentPage === totalPages}
                onClick={() => changePage(currentPage + 1)}
              >
                Selanjutnya
                <i className="bi bi-chevron-right ms-1"></i>
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
};

export default ParticipantTable;
