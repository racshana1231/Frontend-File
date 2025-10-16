
import React, { useState } from "react";
import axios from "axios";

export default function UserEditForm({ user = {}, onClose, onUpdate, isNewUser = false }) {
  const [username, setUsername] = useState(user.username || "");
  const [email, setEmail] = useState(user.email || "");
  const [contact, setContact] = useState(user.contact || "");
  const [role, setRole] = useState(user.role || "");
  const [department, setDepartment] = useState(user.department || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // ---------------- Validation ----------------
  const validateFields = () => {
    const newErrors = {};
    if (!username) newErrors.username = "Required";
    if (!email) newErrors.email = "Required";
    else if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(email)) newErrors.email = "Invalid Gmail address";
    if (!contact) newErrors.contact = "Required";
    else if (!/^\d{10}$/.test(contact)) newErrors.contact = "Contact must be 10 digits";
    if (isNewUser && !password) newErrors.password = "Required";
    if (!role) newErrors.role = "Required";
    if (!department) newErrors.department = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------- Submit ----------------
  const handleSubmit = async () => {
    if (!validateFields()) return;

    setLoading(true);
    const token = localStorage.getItem("jwtToken");
    const payload = { username, email, contact, role, department };
    if (isNewUser || password) payload.password = password;

    try {
      let res;
      if (isNewUser) {
        // Add new user
        res = await axios.post(
          "http://localhost:5000/api/admin/users",
          payload,
          { headers: token ? { Authorization: `Bearer ${token}` } : {} }
        );
      } else {
        // Update user
        if (!user.id) {
          alert("User ID is missing for update!");
          setLoading(false);
          return;
        }
        res = await axios.patch(
          `http://localhost:5000/api/admin/users/${user.id}`,
          payload,
          { headers: token ? { Authorization: `Bearer ${token}` } : {} }
        );
      }

      // Handle backend duplicate errors
      if (!res.data.success) {
        if (res.data.errors) {
          // Display all field errors at once
          setErrors(res.data.errors);
        } else {
          setErrors({ username: res.data.message || "Operation failed" });
        }
        return;
      }

      // Success
      onUpdate(res.data.user);
      onClose();

    } catch (err) {
      console.error(err);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors); // show all duplicates
      } else {
        setErrors({ username: err.response?.data?.message || err.message });
      }
    } finally {
      setLoading(false);
    }
  };

  // ---------------- Styles ----------------
  const gridContainerStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    rowGap: "12px",
    columnGap: "15px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "white",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    maxWidth: "450px",
    margin: "auto"
  };

  const labelStyle = { textAlign: "right", paddingRight: "10px", fontWeight: "bold", alignSelf: "center" };
  const inputStyle = { width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" };
  const buttonContainerStyle = { gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" };

  const renderLabel = (text, field) => (
    <div style={labelStyle}>
      {text}{errors[field] && <span style={{ color: "red" }}> *</span>}
    </div>
  );

  const renderErrorMessage = (field) => (
    errors[field] && (
      <div style={{ gridColumn: "2 / 3", color: "red", fontSize: "12px" }}>
        {errors[field]}
      </div>
    )
  );

  return (
    <div style={gridContainerStyle}>
      <h3 style={{ gridColumn: "1 / -1", textAlign: "center" }}>
        {isNewUser ? "Add New User" : "Edit User"}
      </h3>

      {renderLabel("Username:", "username")}
      <input style={inputStyle} value={username} onChange={e => setUsername(e.target.value)} />
      {renderErrorMessage("username")}

      {renderLabel("Email:", "email")}
      <input style={inputStyle} value={email} onChange={e => setEmail(e.target.value)} />
      {renderErrorMessage("email")}

      {renderLabel("Contact:", "contact")}
      <input style={inputStyle} value={contact} onChange={e => setContact(e.target.value)} />
      {renderErrorMessage("contact")}

      {renderLabel("Password:", "password")}
      <input
        type="password"
        style={inputStyle}
        placeholder={isNewUser ? "Required" : "Optional"}
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      {renderErrorMessage("password")}

      {renderLabel("Role:", "role")}
      <select style={inputStyle} value={role} onChange={e => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="User">User</option>
        <option value="Admin">Admin</option>
        <option value="Guest">Guest</option>
        <option value="Manager">Manager</option>
      </select>
      {renderErrorMessage("role")}

      {renderLabel("Department:", "department")}
      <select style={inputStyle} value={department} onChange={e => setDepartment(e.target.value)}>
        <option value="">Select Department</option>
        <option value="HR">HR</option>
        <option value="IT">IT</option>
        <option value="Finance">Finance</option>
      </select>
      {renderErrorMessage("department")}

      <div style={buttonContainerStyle}>
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? (isNewUser ? "Adding..." : "Updating...") : (isNewUser ? "Add User" : "Update User")}
        </button>
        <button onClick={onClose} disabled={loading}>Cancel</button>
      </div>
    </div>
  );
}
