import React from "react";
import { Card } from "react-bootstrap";
import "../../pages/Qurban/css/DashboardQurban.css";

const WelcomeCard = ({ userName }) => {
  return (
    <Card
      className="border-0 shadow-sm mb-4 animate__animated animate__fadeInDown"
      style={{ borderRadius: "15px" }}
    >
      <Card.Body className="p-4">
        <h5 className="fw-bold mb-1 text-center" style={{ color: "#1b4d3e" }}>
          Ahlan wa Sahlan, {userName || "Penerima Qurban"}
        </h5>

        <div className="text-center mt-3">
          {/* Teks Arab */}
          <p
            className="text-muted mb-2"
            style={{ fontSize: "1.1rem", lineHeight: "1.8" }}
          >
            اللَّهُمَّ بَارِكْ لَهُمْ فِيْمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ،
            وَارْحَمْهُمْ.
          </p>

          {/* Transliterasi */}
          <p
            className="fw-bold fst-italic mb-2"
            style={{ fontSize: "0.85rem", color: "#c2a36d" }}
          >
            Allahumma baarik lahum fiima razaqtahum, waghfirlahum, warhamhum.
          </p>

          {/* Terjemahan */}
          <p className="text-muted small mb-0">
            "Ya Allah, berkahilah rezeki yang Engkau berikan kepada mereka,
            ampunilah mereka, dan rahmatilah mereka."
          </p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default WelcomeCard;
