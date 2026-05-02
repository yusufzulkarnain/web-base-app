import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import { getDtaDummy } from "../config/Api.tsx";
import TableData from "../component/TableData.js";
import { Form, InputGroup, Button } from "react-bootstrap";
import { Search } from "lucide-react";

function Recive() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  React.useEffect(() => {
    fetchData(page, query);
  }, [page, query]);

  React.useEffect(() => {
    if (search.trim() === "") {
      setQuery(""); // trigger fetchData tanpa query
      setPage(1);
    }
  }, [search]);

  const fetchData = async (pageNum, searchQuery) => {
    setLoading(true);
    try {
      const skip = (pageNum - 1) * limit;
      let endpoint = `/users?limit=${limit}&skip=${skip}`;

      if (searchQuery && searchQuery.trim() !== "") {
        endpoint = `/users/search?q=${searchQuery}&limit=${limit}&skip=${skip}`;
      }

      const result = await getDtaDummy(endpoint);
      setData(result.users);
      setTotal(result.total);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setQuery(search); // trigger useEffect
  };
  return (
    <Container>
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <div>
            <h4>Data Master</h4>
          </div>

          <Form onSubmit={handleSearchSubmit}>
            <InputGroup style={{ width: "250px" }}>
              <Form.Control
                type="text"
                placeholder="Cari nama..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="dark" type="submit">
                <Search size={18} />
              </Button>
            </InputGroup>
          </Form>
        </div>
        <TableData
          data={data}
          loading={loading}
          page={page}
          limit={limit}
          total={total}
          onPageChange={(newPage) => setPage(newPage)}
        />
      </div>
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <div>
            <h4>Data Detail</h4>
          </div>

          <Form onSubmit={handleSearchSubmit}>
            <InputGroup style={{ width: "250px" }}>
              <Form.Control
                type="text"
                placeholder="Cari nama..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="dark" type="submit">
                <Search size={18} />
              </Button>
            </InputGroup>
          </Form>
        </div>
        <TableData
          data={data}
          loading={loading}
          page={page}
          limit={limit}
          total={total}
          onPageChange={(newPage) => setPage(newPage)}
        />
      </div>
    </Container>
  );
}

export default Recive;
