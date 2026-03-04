import React from "react";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="container mt-5 d-flex justify-content-center">

      <div
        id="Mycarousel"
        className="carousel slide"
        data-ride="carousel"
        style={{ width: "400px" }}
      >
        <div className="carousel-inner">

          <div className="carousel-item active">
            <StudentCard name="Noor Janajreh" />
          </div>

          <div className="carousel-item">
            <StudentCard name="Ahmad" />
          </div>

          <div className="carousel-item">
            <StudentCard name="Saif" />
          </div>
        </div>

        <a
          className="carousel-control-prev"
          href="#Mycarousel"
          role="button"
          data-slide="prev"
          style={{ backgroundColor: "rgba(0,0,0,0.3)", width: "50px" }}
        >
          <span className="carousel-control-prev-icon"></span>
        </a>

        <a
          className="carousel-control-next"
          href="#Mycarousel"
          role="button"
          data-slide="next"
          style={{ backgroundColor: "rgba(0,0,0,0.3)", width: "50px" }}
        >
          <span className="carousel-control-next-icon"></span>
        </a>

      </div>
    </div>
  );
}

export default App;