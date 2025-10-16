
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import UserDashboard from "./UserDashboard";
import AdminDashboard from "./AdminDashboard.jsx"; 
import About from "./About";
import Contact from "./Contact";
import Login from "./Login";
import Footer from "./Footer";

export default function Routing({ currentUser, setCurrentUser }) {
  return (
    <Router>
      <InnerRoutes currentUser={currentUser} setCurrentUser={setCurrentUser} />
    </Router>
  );
}

function InnerRoutes({ currentUser, setCurrentUser }) {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("jwtToken");
    setCurrentUser(null);
    navigate("/login");
  };

  // Navigation bar
  const renderNav = () => {
    if (!currentUser) return null;

    return (
      <nav style={{ marginBottom: "10px" }}>
        <Link
          to={currentUser.role === "Admin" ? "/admin" : "/user"}
          style={{ marginRight: "10px" }}
        >
          Home
        </Link>
        <Link to="/about" style={{ marginRight: "10px" }}>About</Link>
        <Link to="/contact" style={{ marginRight: "10px" }}>Contact</Link>
        <button onClick={handleLogout} style={{ marginLeft: "10px" }}>Logout</button>
      </nav>
    );
  };

  return (
    <div className="card1" style={{ padding: "20px" }}>
      {renderNav()}
      <hr />

      <Routes>
        {/* Public Login */}
        <Route path="/login" element={<Login  setCurrentUser={setCurrentUser} />} />

        {/* Admin and User Dashboards */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
         
    
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Default route redirects based on currentUser */}
        <Route
          path="/"
          element={
            currentUser
              ? <Navigate to={currentUser.role === "Admin" ? "/admin" : "/user"} />
              : <Navigate to="/login" />
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {currentUser && <Footer />}
    </div>
  );
}
