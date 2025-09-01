import React from "react";

function Feature() {
  return (
    <div className="container mt-5 border-bottom">
      <div className="row">
        <div className="col">
          <h1>Featured Books</h1>
        </div>
        <div className="row mt-4 mb-5">
          <div className="col text-center">
            <img
              style={{ width: "80%", height: "68%", borderRadius: "5px" }}
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=400&auto=format&fit=crop&crop=faces"
            />
            <h3 className="text-muted">Richard Dawkins </h3>
            <p>The Selfish Gene</p>
            <button className="btn btn-success mb-5" style={{ width: "40%" }}>
              Read
            </button>
          </div>
          <div className="col text-center">
            <img
              style={{ width: "80%", borderRadius: "5px" }}
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=400&auto=format&fit=crop&crop=faces"
            />
            <h3 className="text-muted">Richard Dawkins </h3>
            <p>The Selfish Gene</p>
            <button className="btn btn-success" style={{ width: "40%" }}>
              Borrow
            </button>
          </div>
          <div className="col text-center">
            <img
              style={{ width: "80%", height: "68%", borderRadius: "5px" }}
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400&auto=format&fit=crop&crop=faces"
            />
            <h3 className="text-muted">Richard Dawkins </h3>
            <p>The Selfish Gene</p>
            <button className="btn btn-success" style={{ width: "40%" }}>
              Borrow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feature;
