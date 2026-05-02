import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, Row, Col } from "react-bootstrap";

const RADIAN = Math.PI / 180;

// Fungsi Label Kustom (Ditingkatkan agar lebih presisi)
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  value,
}) => {
  // Hanya tampilkan label jika ada nilai (realisasi > 0)
  if (value === 0 || !value) return null;

  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontSize: "14px", fontWeight: "bold" }}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const DashboardChart = ({ locationData }) => {
  // locationData di sini harus berisi { name, value: terambil, color }
  const totalValue = locationData.reduce(
    (acc, curr) => acc + (Number(curr.value) || 0),
    0,
  );
  const isAllZero = totalValue === 0;

  return (
    <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
      <Card.Header className="bg-white border-0 pt-4 px-4 text-center">
        <h5 className="fw-bold" style={{ color: "#1b4d3e" }}>
          Distribusi Real-Time
        </h5>
        <small className="text-muted">Berdasarkan Jumlah Pengambilan</small>
      </Card.Header>

      <Card.Body>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                // Jika semua 0, tampilkan lingkaran abu-abu statis
                data={isAllZero ? [{ value: 1 }] : locationData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={isAllZero ? null : renderCustomizedLabel}
                innerRadius={0}
                outerRadius={110} // Dikurangi sedikit dari 120 agar label aman
                paddingAngle={0}
                dataKey="value"
                stroke="#fff"
                strokeWidth={2}
              >
                {isAllZero ? (
                  <Cell fill="#e9ecef" />
                ) : (
                  locationData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color || "#1b4d3e"}
                    />
                  ))
                )}
              </Pie>
              {!isAllZero && <Tooltip />}
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend Dinamis */}
        <div className="mt-3 px-2">
          <Row className="g-2">
            {locationData.map((entry, index) => (
              <Col
                xs={6}
                key={index}
                className="d-flex align-items-center mb-2"
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    backgroundColor: entry.color || "#1b4d3e",
                    borderRadius: "3px",
                    marginRight: "8px",
                    flexShrink: 0,
                  }}
                />
                <div
                  className="text-truncate"
                  style={{ fontSize: "0.8rem", color: "#444" }}
                >
                  {/* Tampilkan angka riil terambil di Legend */}
                  <strong style={{ color: entry.color }}>
                    {entry.value}
                  </strong>{" "}
                  {entry.name}
                </div>
              </Col>
            ))}
          </Row>
          {isAllZero && (
            <p className="text-center text-muted small mt-2">
              Belum ada distribusi di semua lokasi
            </p>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default DashboardChart;
