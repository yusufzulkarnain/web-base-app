import React, { useEffect, useState } from "react";
import { Table, Pagination, Spinner, Alert } from "react-bootstrap";
import moment from "moment";
moment.locale("id");
const SukarelaTable = () => {
  const [data, setData] = useState([]); // inisialisasi array kosong
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const limit = 15;

  const fetchUsers = async (pageNumber = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `http://192.168.100.240:3006/sukarelapagination?page=${pageNumber}&limit=${limit}`
      );
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();

      setData(data.sukarela || []);
      setTotalPages(data.totalPages || 0);
      setTotalItems(data.total || 0);
      console.log(data);
    } catch (err) {
      setError(err.message);
      setData([]);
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

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0, // tidak menampilkan desimal
    }).format(angka);
  };

  return (
    <div className="container ">
      <h2>Sukarela Anggota</h2>

      {loading && (
        <div className="d-flex justify-content-center my-3">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && data.length > 0 && (
        <div>
          <Table responsive striped>
            <thead>
              <tr className="text-center">
                <th>No.Rek</th>
                <th>NO. Anggota</th>
                <th>Periode Iuran</th>
                <th>Tanggal Pengajuan</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user, index) => (
                <tr key={user?.id} className="text-center">
                  <td>{user?.no_rek_dki}</td>
                  <td>{user?.no_anggota}</td>
                  <td>{moment(user?.periode_iuran).format("MMM YYYY")}</td>
                  <td>
                    {moment(user?.created_at).format("DD MMM YYYY HH:mm")}
                  </td>
                  <td>{formatRupiah(user?.jumlah)}</td>
                  <td
                    style={{
                      color:
                        user?.status_verifikasi === "BERHASIL"
                          ? "green"
                          : "orange",
                    }}
                  >
                    {user?.status}
                  </td>
                  <td>
                    <button className="btn btn-primary">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="d-flex justify-content-end">Total: {totalItems}</div>
        </div>
      )}

      {!loading && data.length === 0 && !error && (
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

export default SukarelaTable;
