import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { postDataKoperasi } from "../config/Api.tsx";
import Spinner from "react-bootstrap/Spinner";

function Anggota() {
  const [loadingData, setLoadingData] = React.useState(false);
  const [data, setData] = React.useState({});

  React.useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (noRek: string) => {
    setLoadingData(true);

    const obj = {
      periode: "2025",
    };

    try {
      const result = await postDataKoperasi("/counttransaksi", obj);

      if (result) {
        console.log("Result from API->:", result);
        setData(result.data);
      } else {
        console.warn("API returned no result");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0, // tidak menampilkan desimal
    }).format(angka);
  };

  return (
    <div>
      <div className="overflow-x-auto">
        <Container fluid>
          <Row xs={1} sm={2} lg={4} className="g-3">
            <Col>
              <div
                style={{
                  background: "linear-gradient(135deg, #06367C, #3A7BD5)", // gradient 3 warna
                  borderRadius: "12px",
                  textAlign: "center",
                  height: "200px",
                }}
                className="d-flex flex-column align-items-center justify-content-center"
              >
                <h2
                  className="fw-bold"
                  style={{
                    color: "#ffffff", // warna teks
                    fontSize: "clamp(18px, 1.5vw, 24px)",
                  }}
                >
                  Anggota
                </h2>
                {loadingData ? (
                  <Spinner animation="border" variant="light" />
                ) : (
                  <h2
                    className="fw-bold"
                    style={{
                      color: "#e0e0e0",
                      fontSize: "clamp(18px, 1.5vw, 24px)",
                    }}
                  >
                    {data?.count_anggota?.total}
                  </h2>
                )}
              </div>
            </Col>
            <Col>
              <div
                style={{
                  background: "linear-gradient(135deg, #06367C, #3A7BD5)", // gradient 3 warna
                  borderRadius: "12px",
                  paddiVertical: "24px",
                  textAlign: "center",
                  height: "200px",
                }}
                className="d-flex flex-column align-items-center justify-content-center"
              >
                <h2
                  className="fw-bold"
                  style={{
                    color: "#ffffff", // warna teks
                    fontSize: "clamp(18px, 1.5vw, 24px)",
                  }}
                >
                  Iuran 2025
                </h2>
                {loadingData ? (
                  <Spinner animation="border" variant="light" />
                ) : (
                  <h2
                    className="fw-bold"
                    style={{
                      color: "#e0e0e0",
                      fontSize: "clamp(18px, 1.5vw, 24px)",
                    }}
                  >
                    {formatRupiah(data?.sum_iuran?.jumlah)}
                  </h2>
                )}
              </div>
            </Col>
            <Col>
              <div
                style={{
                  background: "linear-gradient(135deg, #06367C, #3A7BD5)",
                  borderRadius: "12px",
                  textAlign: "center",
                  height: "200px",
                }}
                className="d-flex flex-column align-items-center justify-content-center"
              >
                <h2
                  className="fw-bold"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(18px, 1.5vw, 24px)",
                  }}
                >
                  Sukarela 2025
                </h2>
                {loadingData ? (
                  <Spinner animation="border" variant="light" />
                ) : (
                  <h2
                    className="fw-bold"
                    style={{
                      color: "#e0e0e0",
                      fontSize: "clamp(18px, 1.5vw, 24px)",
                    }}
                  >
                    {formatRupiah(data?.sum_sukarela?.jumlah)}
                  </h2>
                )}
              </div>
            </Col>
            <Col>
              <div
                style={{
                  background: "linear-gradient(135deg, #06367C, #3A7BD5)", // gradient 3 warna
                  borderRadius: "12px",
                  textAlign: "center",
                  height: "200px",
                }}
                className="d-flex flex-column align-items-center justify-content-center"
              >
                <h2
                  className="fw-bold"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(18px, 1.5vw, 24px)", // responsif
                  }}
                >
                  Kredit 2025
                </h2>
                {loadingData ? (
                  <Spinner animation="border" variant="light" />
                ) : (
                  <h2
                    className="fw-bold"
                    style={{
                      color: "#e0e0e0",
                      fontSize: "clamp(18px, 1.5vw, 24px)",
                    }}
                  >
                    {formatRupiah(data?.sum_kredit?.jumlah)}
                  </h2>
                )}
              </div>
            </Col>
          </Row>
          {/* <Row>
            <Col>
              <div
                style={{
                  background: "linear-gradient(135deg, #06367C, #3A7BD5)", // gradient 3 warna
                  borderRadius: "12px",
                  textAlign: "center",
                  height: "200px",
                }}
                className="d-flex flex-column align-items-center justify-content-center mt-3"
              >
                <h2
                  className="fw-bold"
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(12px, 1.5vw, 26px)", // responsif
                  }}
                >
                  Total jumlah iuran - 2025
                </h2>
                <h2
                  className="fw-bold"
                  style={{
                    color: "#e0e0e0",
                    fontSize: "clamp(12px, 1.5vw, 26px)",
                  }}
                >
                  Rp. 0
                </h2>
              </div>
            </Col>
          </Row> */}
        </Container>
      </div>
    </div>
  );
}

export default Anggota;
