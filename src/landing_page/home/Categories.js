import React from "react";

function Categories() {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col mb-3">
          <h1>Categories</h1>
        </div>
        <div className="row mb-5">
          <div className="col-6 mb-4 text-center">
            <h2>
              <i class="fa-solid fa-book-open-reader"></i> Fiction
            </h2>
            <p className="text-muted">
              Explore novels, stories, and imaginative tales.
            </p>
            <a style={{ textDecoration: "none" }} href="/">
              Explore→
            </a>
          </div>
          <div className="col-6 mb-4 text-center">
            <h2>
              <i class="fa-solid fa-atom"></i> Science
            </h2>
            <p className="text-muted">
              Discover scientific concepts and research books.
            </p>
            <a style={{ textDecoration: "none" }} href="/">
              Explore→
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-6 mb-4 text-center">
            <h2>
              <i class="fa-solid fa-wifi"></i> Technology
            </h2>
            <p className="text-muted">
              Learn about programming, AI, and modern tech trends.
            </p>
            <a style={{ textDecoration: "none" }} href="/">
              Explore→
            </a>
          </div>
          <div className="col-6 mb-4 text-center">
            <h2>
              <i class="fa-solid fa-feather-pointed"></i> History
            </h2>
            <p className="text-muted">
              Read about past events, civilizations, and biographies.
            </p>
            <a style={{ textDecoration: "none" }} href="/">
              Explore→
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
