import React, { useEffect, useState } from "react";
import { Table, Pagination, Spinner, Alert } from "react-bootstrap";

const UserTable = () => {
  const [users, setUsers] = useState([]); // inisialisasi array kosong
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const limit = 15;

  const fetchUsers = async (pageNumber = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `http://192.168.100.240:3006/userspagination?page=${pageNumber}&limit=${limit}`
      );
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();

      setUsers(data.users || []); // pastikan array
      setTotalPages(data.totalPages || 0);
    } catch (err) {
      setError(err.message);
      setUsers([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setPage(pageNumber);
    }
  };

  const getVisiblePages = () => {
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, page + 2);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  return (
    <div className="container ">
      <h2>Daftar Anggota</h2>

      {loading && (
        <div className="d-flex justify-content-center my-3">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && users.length > 0 && (
        <Table responsive striped bordered>
          <thead>
            <tr className="text-center">
              <th>NIK Karyawan</th>
              <th>No.Anggota</th>
              <th>No.Rek</th>
              <th>Nama</th>
              <th>jabatan</th>
              {/* <th>Status Anggota</th> */}
              <th>No Telepon</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user?.id} className="text-center">
                <td>{user?.nik_karyawan}</td>
                <td>{user?.no_anggota}</td>
                <td>{user?.no_rek_dki}</td>
                <td>{user?.nama}</td>
                <td>{user?.sub_jabatan}</td>
                {/* <td>{user?.status_anggota}</td> */}
                <td>{user?.no_hp}</td>
                <td>
                  <button className="btn btn-primary">Detail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {!loading && users.length === 0 && !error && (
        <p className="text-center">Tidak ada data.</p>
      )}

      {totalPages > 1 && (
        <div className="d-flex justify-content-center overflow-auto">
          <Pagination>
            <Pagination.First
              onClick={() => handlePageChange(1)}
              disabled={page === 1}
            />
            <Pagination.Prev
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
            />
            {getVisiblePages().map((p) => (
              <Pagination.Item
                key={p}
                active={p === page}
                onClick={() => handlePageChange(p)}
              >
                {p}
              </Pagination.Item>
            ))}
            <Pagination.Next
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
            />
            <Pagination.Last
              onClick={() => handlePageChange(totalPages)}
              disabled={page === totalPages}
            />
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default UserTable;
