import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import "./Pis.css";

const AppLayout = () => {
  const [visibleRows, setVisibleRows] = useState(0);

  // Ukur tinggi layar
  useEffect(() => {
    const calculateRows = () => {
      const screenHeight = window.innerHeight;
      const headerHeight = 60;
      const footerHeight = 50;
      const rowHeight = 40;

      const availableHeight = screenHeight - headerHeight - footerHeight;
      const maxRows = Math.floor(availableHeight / rowHeight);

      setVisibleRows(maxRows);
    };

    calculateRows();
    window.addEventListener("resize", calculateRows);

    return () => window.removeEventListener("resize", calculateRows);
  }, []);

  const allData = Array.from({ length: 6 }).map((_, i) => ({
    name: `Yusuf ${i + 1}`,
    age: 20 + i,
    address: "Indonesia",
  }));

  return (
    <div className="app-container">
      <header className="header">Header</header>
      <main className="content">
        <Table className="responsive">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Umur</th>
              <th>Alamat</th>
            </tr>
          </thead>
          <tbody>
            {allData.slice(0, visibleRows).map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.address}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </main>
      <footer className="footer">Footer</footer>
    </div>
  );
};

export default AppLayout;
