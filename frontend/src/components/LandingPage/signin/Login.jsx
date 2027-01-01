import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;

function Login() {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { username, password } = inputValue;

  // Handle input changes
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      toast.error("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${API_URL}/auth/login`,
        {
          username: username.trim(),
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        toast.success(data.message || "Login successful!");

        setInputValue({
          username: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);

      } else {
        toast.error(data.message || "Invalid username or password.");
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

      console.error("Signin error:", error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center align-items-center">

          <div className="col-12 col-md-8 col-lg-5">

            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4 p-md-5">

                {/* Heading */}
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-2">
                    Welcome Back!
                  </h2>

                  <p className="text-muted">
                    Sign in to continue to StockPilot.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  {/* Username */}
                  <div className="mb-3">
                    <label
                      htmlFor="username"
                      className="form-label fw-medium"
                    >
                      Username
                    </label>

                    <input
                      type="text"
                      className="form-control py-2"
                      id="username"
                      name="username"
                      value={username}
                      placeholder="Enter your username"
                      onChange={handleOnChange}
                      autoComplete="username"
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label
                      htmlFor="password"
                      className="form-label fw-medium"
                    >
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control py-2"
                      id="password"
                      name="password"
                      value={password}
                      placeholder="Enter your password"
                      onChange={handleOnChange}
                      autoComplete="current-password"
                      required
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? "Signing In..." : "Sign In"}
                  </button>

                </form>

                {/* Signup Link */}
                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    Don't have an account?{" "}
                    <Link
                      to="/signup"
                      className="text-primary fw-semibold text-decoration-none"
                    >
                      Create Account
                    </Link>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}

export default Login;
