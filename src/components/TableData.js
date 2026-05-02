// src/components/TableData.jsx
import React from "react";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";
import Spinner from "react-bootstrap/Spinner";
import { View } from "lucide-react";
import { Button } from "react-bootstrap";
function TableData({ data = [], loading, page, limit, total, onPageChange }) {
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="mt-3">
      {loading ? (
        <div className="text-center py-4">
          <Spinner animation="border" />
        </div>
      ) : (
        <div style={{ maxHeight: "300px", overflowY: "auto" }}>
          <Table striped bordered hover responsive>
            <thead
              className="table-dark text-center"
              style={{
                position: "sticky",
                top: 0,
                zIndex: 2,
                backgroundColor: "#212529", // warna header agar tidak transparan
              }}
            >
              <tr className="text-center">
                <th className="text-center">#</th>
                <th className="text-center">Nama</th>
                <th className="text-center">Email</th>
                <th className="text-center">Usia</th>
                <th className="text-center">Kota</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((user, index) => (
                  <tr key={user.id}>
                    <td className="text-center">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="text-center">
                      {" "}
                      {`${user.firstName} ${user.lastName}`}
                    </td>
                    <td className="text-center">{user.email}</td>
                    <td className="text-center">{user.age}</td>
                    <td className="text-center">{user.address?.city || "-"}</td>
                    <td className="text-center">
                      <Button variant="primary" size="sm">
                        <View style={{ width: "18px", height: "18px" }} />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    Tidak ada data
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      )}

      {/* Pagination di luar area scroll */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-end mt-2">
          <Pagination>
            <Pagination.Prev
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
            />

            {/* Halaman pertama */}
            {page > 2 && (
              <Pagination.Item onClick={() => onPageChange(1)}>
                1
              </Pagination.Item>
            )}
            {page > 3 && <Pagination.Ellipsis disabled />}

            {/* 2 halaman sebelum dan sesudah halaman aktif */}
            {[...Array(totalPages)]
              .map((_, i) => i + 1)
              .filter((p) => p >= page - 1 && p <= page + 1)
              .map((p) => (
                <Pagination.Item
                  key={p}
                  active={p === page}
                  onClick={() => onPageChange(p)}
                >
                  {p}
                </Pagination.Item>
              ))}

            {/* Ellipsis dan halaman terakhir */}
            {page < totalPages - 2 && <Pagination.Ellipsis disabled />}
            {page < totalPages - 1 && (
              <Pagination.Item onClick={() => onPageChange(totalPages)}>
                {totalPages}
              </Pagination.Item>
            )}

            <Pagination.Next
              disabled={page === totalPages}
              onClick={() => onPageChange(page + 1)}
            />
          </Pagination>
        </div>
      )}
    </div>
  );
}

export default TableData;
