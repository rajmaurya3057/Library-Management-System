import React from "react";

function Footer() {
  return (
    <div
      className="container-fluid mt-5"
      style={{ backgroundColor: " rgb(243, 244, 246)" }}
    >
      <div className="row">
        <p className="text-center text-muted">
          We provide access to thousands of books across different categories,
          helping readers explore, learn, and enjoy.
        </p>

        <div className="text-center p-4">
          <i class="fa-brands fa-square-facebook"></i> &nbsp;
          <i class="fa-brands fa-square-instagram"></i> &nbsp;
          <i class="fa-brands fa-linkedin"></i>
        </div>
        <div className="text-center mb-3">
          &copy;2025 Library. All rights reserved
        </div>
        <div className="text-center">
          <a style={{ textDecoration: "none" }} href="/privacy">
            Privacy
          </a>{" "}
          &nbsp;
          <a style={{ textDecoration: "none" }} href="/terms">
            Terms
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
