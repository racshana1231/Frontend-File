
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setCurrentUser }) => {
  const [username, setUsername] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [token, setToken] = useState(null); // JWT token
  const [userData, setUserData] = useState(null); // decoded user info
  const [isSignup, setIsSignup] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Load token from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("jwtToken");
    if (storedToken) {
      setToken(storedToken);
      const payload = JSON.parse(atob(storedToken.split(".")[1]));
      setUserData(payload);
      setCurrentUser && setCurrentUser(payload);
    }
  }, [setCurrentUser]);

  const resetForm = () => {
    setUsername("");
    setPassword("");
    setContact("");
    setEmail("");
    setRole("");
    setDepartment("");
    setErrors({});
  };

  // ---------------- Validation ----------------
  const validateLogin = () => {
    const newErrors = {};
    if (!username) newErrors.username = "Please enter username";
    if (!password) newErrors.password = "Please enter password";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignup = () => {
    const newErrors = {};
    let hasError = false;

    if (!username) { newErrors.username = "Please enter username"; hasError = true; }
    if (!password) { newErrors.password = "Please enter password"; hasError = true; }
    
    if (!contact) { newErrors.contact = "Please enter contact"; hasError = true; }
    else if (!/^[0-9]{10}$/.test(contact)) { newErrors.contact = "Contact must be 10 digits"; hasError = true; }

    if (!email) { newErrors.email = "Please enter email"; hasError = true; }
    else if (!/^[a-z0-9]+@gmail\.com$/.test(email.toLowerCase())) { newErrors.email = "Email must be @gmail.com"; hasError = true; }

    if (!role) { newErrors.role = "Please select role"; hasError = true; }
    if (!department) { newErrors.department = "Please select department"; hasError = true; }

    setErrors(newErrors);
    return !hasError;
  };

  // ---------------- Signup ----------------
  

  const handleSignup = async () => {
  const lowerEmail = email.toLowerCase();
  setEmail(lowerEmail);

  if (!validateSignup()) return;

  try {
    const response = await axios.post("http://localhost:5000/signup", {
      username, password, contact, email: lowerEmail, role, department
    });

    if (response.data.success) {
      alert("Signup successful! Please login.");
      setIsSignup(false);
      resetForm();
    } else if (response.data.errors) {
      // If backend returns specific field errors
      setErrors(response.data.errors);
    } else {
      setErrors({ username: response.data.message || "Signup failed" });
    }
  } catch (err) {
    console.error(err);
    if (err.response?.data?.errors) {
      setErrors(err.response.data.errors); // show duplicates
    } else {
      setErrors({ username: "Server error during signup" });
    }
  }
};


  // ---------------- Login ----------------
  const handleLogin = async () => {
    if (!validateLogin()) return;

    try {
      const response = await axios.post("http://localhost:5000/login", {
        username, password
      });

      if (response.data.success && response.data.token) {
        const jwtToken = response.data.token;
        localStorage.setItem("jwtToken", jwtToken);
        setToken(jwtToken);

        const payload = JSON.parse(atob(jwtToken.split(".")[1]));
        setUserData(payload);
        setCurrentUser && setCurrentUser(payload);

        resetForm();

        // Redirect based on role
        if (payload.role === "Admin") navigate("/admin");
        else navigate("/");
      } else {
        setErrors({ username: response.data.message || "Login failed" });
      }
    } catch (err) {
      console.error(err);
      setErrors({ username: "Server error during login" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    setToken(null);
    setUserData(null);
  };

  // ---------------- Render ----------------
  return (
    <div className="container">
      {token && userData ? (
        <div>
          <h2>Successfully logged in!</h2>
          <p>Username: {userData.username}</p>
          <p>Contact: {userData.contact}</p>
          <p>Email: {userData.email}</p>
          {userData.role && <p>Role: {userData.role}</p>}
          {userData.department && <p>Department: {userData.department}</p>}
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div className="login-box">
          <h2>{isSignup ? "Sign Up" : "Login"}</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && <div style={{ color: "red" }}>{errors.username}</div>}

          {isSignup && (
            <>
              <input
                type="text"
                placeholder="Contact (10 digits)"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
              {errors.contact && <div style={{ color: "red" }}>{errors.contact}</div>}

              <input
                type="email"
                placeholder="Email (@gmail.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value.toLowerCase())}
              />
              {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}

              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Select Role</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="Guest">Guest</option>
              </select>
              {errors.role && <div style={{ color: "red" }}>{errors.role}</div>}

              <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="">Select Department</option>
                <option value="HR">HR</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
              </select>
              {errors.department && <div style={{ color: "red" }}>{errors.department}</div>}
            </>
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <div style={{ color: "red" }}>{errors.password}</div>}

          {isSignup ? (
            <button onClick={handleSignup}>Sign Up</button>
          ) : (
            <button onClick={handleLogin}>Login</button>
          )}

          <p
            style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
            onClick={() => {
              setIsSignup(!isSignup);
              resetForm();
            }}
          >
            {isSignup
              ? "Already have an account? Login"
              : "Don't have an account? Sign Up"}
          </p>
        </div>
      )}
    </div>
  );
};

export default Login;
