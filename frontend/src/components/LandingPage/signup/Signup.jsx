import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;

function Signup() {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState({
    name: "",
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const { name, username, password } = inputValue;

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

    if (!name.trim() || !username.trim() || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${API_URL}/auth/signup`,
        {
          name: name.trim(),
          username: username.trim(),
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        toast.success(data.message || "Account created successfully!");

        setInputValue({
          name: "",
          username: "",
          password: "",
        });

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        toast.error(data.message || "Signup failed.");
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong. Please try again."
      );

      console.error("Signup error:", error);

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

                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-2">
                    Create Your Account
                  </h2>

                  <p className="text-muted">
                    Start managing your investments with StockPilot.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  {/* Name */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-medium">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control py-2"
                      id="name"
                      name="name"
                      value={name}
                      placeholder="Enter your full name"
                      onChange={handleOnChange}
                      autoComplete="name"
                      required
                    />
                  </div>

                  {/* Username */}
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label fw-medium">
                      Username
                    </label>

                    <input
                      type="text"
                      className="form-control py-2"
                      id="username"
                      name="username"
                      value={username}
                      placeholder="Choose a username"
                      onChange={handleOnChange}
                      autoComplete="username"
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-medium">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control py-2"
                      id="password"
                      name="password"
                      value={password}
                      placeholder="Create a password"
                      onChange={handleOnChange}
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Create Account"}
                  </button>

                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="text-primary fw-semibold text-decoration-none"
                    >
                      Login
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

export default Signup;
