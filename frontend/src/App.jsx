import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/LandingPage/Navbar";
import HomePage from "./components/LandingPage/home/HomePage";
import Footer from "./components/LandingPage/Footer";
import Signup from "./components/LandingPage/signup/Signup";
import AboutPage from "./components/LandingPage/about/AboutPage";
import ContactPage from "./components/LandingPage/contact/ContactPage";
import Home from "./components/Dashboard/Home";
import NotFound from "./components/LandingPage/NotFound";
import Login from "./components/LandingPage/signin/Login";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <HomePage />
              <Footer />
            </>
          }
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={
            <>
              <Navbar />
              <Signup />
              <Footer />
            </>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <AboutPage />
              <Footer />
            </>
          }
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={
            <>
              <Navbar />
              <ContactPage />
              <Footer />
            </>
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
              <Footer />
            </>
          }
        />

        {/* Protected Dashboard */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard/*" element={<Home />} />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />


      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;
