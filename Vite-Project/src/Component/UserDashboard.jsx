// import React, { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";
// import axios from "axios";

// export default function UserDashboard() {
//   const currentUser = JSON.parse(localStorage.getItem("currentUser"));
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Redirect if not logged in or not a "User"
//   if (!currentUser || currentUser.role !== "User") {
//     return <Navigate to="/login" />;
//   }

//   useEffect(() => {
//     const token = localStorage.getItem("jwtToken");

//     if (!token) {
//       setLoading(false);
//       return;
//     }

//     axios
//       .get("http://localhost:5000/api/admin/users", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         if (res.data.success && res.data.users) {
//           // Find the current user from the users list
//           const current = res.data.users.find(u => u.id === currentUser.id);
//           setUser(current || null);
//         } else {
//           setUser(null);
//         }
//       })
//       .catch((err) => {
//         console.error("Error fetching user:", err);
//         setUser(null);
//       })
//       .finally(() => setLoading(false));
//   }, [currentUser]);

//   if (loading) return <p>Loading User Dashboard...</p>;
//   if (!user) return <p>User not found.</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>User Dashboard</h2>
//       <p><strong>Username:</strong> {user.username}</p>
//       <p><strong>Email:</strong> {user.email}</p>
//       <p><strong>Contact:</strong> {user.contact}</p>
//       <p><strong>Role:</strong> {user.role}</p>
//       <p><strong>Department:</strong> {user.department}</p>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default function UserDashboard() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Redirect if not logged in or not a "User"
  if (!currentUser || currentUser.role !== "User") {
    return <Navigate to="/login" />;
  }

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");

    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.success && res.data.users) {
          const current = res.data.users.find(u => u.id === currentUser.id);
          setUser(current || null);
        } else {
          setUser(null);
        }
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [currentUser]);

  if (loading) return <p>Loading User Dashboard...</p>;
  if (!user) return <p>User not found.</p>;

  // Grid container style
  const gridContainerStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    rowGap: "12px",
    columnGap: "20px",
    maxWidth: "600px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: "#f8f9fa",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  };

  const labelStyle = {
    fontWeight: "bold",
    textAlign: "right"
  };

  const valueStyle = {
    textAlign: "left"
  };

  const headerStyle = {
    gridColumn: "1 / -1",
    textAlign: "center",
    marginBottom: "20px"
  };

  return (
    <div style={gridContainerStyle}>
      <h2 style={headerStyle}>User Dashboard</h2>

      <div style={labelStyle}>Username:</div>
      <div style={valueStyle}>{user.username}</div>

      <div style={labelStyle}>Email:</div>
      <div style={valueStyle}>{user.email}</div>

      <div style={labelStyle}>Contact:</div>
      <div style={valueStyle}>{user.contact}</div>

      <div style={labelStyle}>Role:</div>
      <div style={valueStyle}>{user.role}</div>

      <div style={labelStyle}>Department:</div>
      <div style={valueStyle}>{user.department}</div>
    </div>
  );
}
