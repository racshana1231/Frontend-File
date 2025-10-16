
// //Login page → user inputs → validation → backend call.

// //Success → JWT & payload store → setCurrentUser → redirect to Home.

// //Home page → useEffect → fetch full user details → display.

// //Logout → clear storage & state → redirect to login.




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Home({ currentUser }) {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       if (!currentUser) {
//         setLoading(false);
//         return;
//       }

//       const token = localStorage.getItem("jwtToken");
//       if (!token) {
//         setError("No token found. Please login again.");
//         setLoading(false);
//         return;
//       }

//       try {
//         if (currentUser.role === "Admin") {
//           // Admin: fetch all users
//           const res = await axios.get("http://localhost:5000/api/admin/users", {
//             headers: { Authorization: `Bearer ${token}` },
//           });

//           if (res.data && res.data.users && res.data.users.length > 0) {
//             setData(res.data.users);
//           } else {
//             setData([]);
//             setError("No users found in database.");
//           }
//         } else {
//           // Normal user: fetch own details
//           const res = await axios.get(`http://localhost:5000/api/users/${currentUser.id}`, {
//             headers: { Authorization: `Bearer ${token}` },
//           });

//           if (res.data && res.data.user) {
//             setData([res.data.user]);
//           } else {
//             setData([]);
//             setError("User details not found.");
//           }
//         }
//       } catch (err) {
//         console.error("Error fetching dashboard data:", err);
//         setError("Server fetch failed. Please check backend.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboard();
//   }, [currentUser]);

//   if (loading) return <p style={{ fontWeight: "bold", color: "gray" }}>Loading Dashboard...</p>;
//   if (!currentUser) return <p>Please login to see your dashboard.</p>;
//   if (error) return <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>;

//   return (
//     <div style={{
//       backgroundColor: "#f8f9fa",
//       padding: "20px",
//       borderRadius: "12px",
//       width: "600px",
//       margin: "auto",
//       boxShadow: "0 0 10px rgba(0,0,0,0.2)"
//     }}>
//       <h2 style={{ color: "#007bff" }}>
//         {currentUser.role === "Admin" ? " Admin Dashboard" : "User Dashboard"}
//       </h2>
//       <h4>{currentUser.role === "Admin" ? `Registered Users (${data.length})` : "Your Details"}</h4>
//       <ul>
//         {data.map((user) => (
//           <li key={user.id} style={{ marginBottom: "10px" }}>
//             <strong>Username:</strong> {user.username} <br />
//             <strong>Email:</strong> {user.email} <br />
//             <strong>Contact:</strong> {user.contact} <br />
//             <strong>Role:</strong> {user.role} <br />
//             <strong>Department:</strong> {user.department}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
