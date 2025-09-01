import React from "react";

function Hero() {
  return (
    <div className="container mt-5 border-bottom">
      <div className="row">
        <div className="col text-center">
          <h1 style={{ fontSize: "70px" }}>Welcome to the Library </h1>
          <p className=" mt-3 fs-5 text-muted">
            Browse, search and manage library resources
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
