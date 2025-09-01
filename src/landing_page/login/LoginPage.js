import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container mt-5 p-5">
      <div className="row text-center">
        <h1>Login</h1>
        <p className="text-muted">Login to your account</p>
      </div>
      <div className="row mb-3 mx-5 p-5">
        <label for="exampleFormControlInput1" className="fs-4 form-label">
          Email :
        </label>
        <input
          type="email"
          className="form-control mb-4"
          id="exampleFormControlInput1"
          placeholder="name@example.com"
        />
        <label for="exampleFormControlInput1" className="fs-4 form-label">
          Password :
        </label>
        <input
          type="email"
          className="form-control mb-4"
          id="exampleFormControlInput1"
          placeholder="Enter a strong password"
        />
        <button className="btn btn-primary mx-auto" style={{ width: "40%" }}>
          Login
        </button>
        <div className="mb-3"></div>
        <button className="btn  mx-auto" style={{ width: "40%" }}>
          <Link style={{ textDecoration: "none" }} to="/register">
            Don't have an account? Register
          </Link>
        </button>
      </div>
    </div>
  );
}

export default Login;
