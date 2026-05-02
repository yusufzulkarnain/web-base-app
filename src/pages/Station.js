import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import { Warehouse } from "lucide-react";
import logo from "../asesets/img/logo.svg";

function Station() {
  const navigate = useNavigate();

  const stations = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `${String.fromCharCode(65 + i)}`,
  }));

  const handleSelect = (station) => {
    console.log("Selected:", station.name);
    navigate("/home");
  };

  return (
    <div className="station-wrapper">
      <h2 className="title">PILIH STASIUN</h2>
      <div className="station-grid">
        {stations.map((station) => (
          <div
            key={station.id}
            className="station-box"
            onClick={() => handleSelect(station)}
          >
            <Warehouse className="station-icon" />
            {station.name}
          </div>
        ))}
      </div>
      <img src={logo} alt="Logo" className="logo" />
    </div>
  );
}

export default Station;
