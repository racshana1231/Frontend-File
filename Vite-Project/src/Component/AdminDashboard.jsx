
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import UserList from "./UserList";
// import UserEditForm from "./UserEditForm";

// export default function AdminDashboard() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [modalUser, setModalUser] = useState(null); // null = closed, object = edit, {} = add new

//   useEffect(() => {
//     const fetchUsers = async () => {
//       const token = localStorage.getItem("jwtToken");
//       if (!token) {
//         setError("No token found. Please login again.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await axios.get("http://localhost:5000/api/admin/users", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setUsers(res.data.users || []);
//       } catch (err) {
//         console.error(err);
//         setError("Server fetch failed.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   const handleUpdate = (updatedUser) => {
//     const exists = users.some(u => u.id === updatedUser.id);
//     if (exists) setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
//     else setUsers([...users, updatedUser]); // new user
//     setModalUser(null);
//   };

//   if (loading) return <p>Loading Admin Dashboard...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

//   return (
//     <div style={{ padding: "20px", margin: "auto", width: "700px", backgroundColor: "#f8f9fa", borderRadius: "12px", boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}>
//       <h2>Admin Dashboard</h2>
//       <h4>Registered Users ({users.length})</h4>

//       <button onClick={() => setModalUser({})} style={{ marginBottom: "10px" }}>
//         + Add New User
//       </button>

//       <UserList users={users} setUsers={setUsers} setModalUser={setModalUser} />

//       {modalUser !== null && (
//         <div className="modal-overlay" onClick={() => setModalUser(null)}>
//           <div className="modal-content" onClick={e => e.stopPropagation()}>
//             <UserEditForm
//               user={modalUser}
//               isNewUser={Object.keys(modalUser).length === 0}
//               onClose={() => setModalUser(null)}
//               onUpdate={handleUpdate}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import axios from "axios";
import UserList from "./UserList";
import UserEditForm from "./UserEditForm";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalUser, setModalUser] = useState(null); // null = closed, object = edit, {} = add new

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("jwtToken");
      if (!token) {
        setError("No token found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data.users || []);
      } catch (err) {
        console.error(err);
        setError("Server fetch failed.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUpdate = (updatedUser) => {
    const exists = users.some(u => u.id === updatedUser.id);
    if (exists) setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    else setUsers([...users, updatedUser]); // new user
    setModalUser(null);
  };

  if (loading) return <p>Loading Admin Dashboard...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  // Grid container styles
  const gridContainerStyle = {
    display: "grid",
    gridTemplateRows: "auto auto 1fr",
    rowGap: "20px",
    justifyItems: "center",
    padding: "20px",
    margin: "auto",
    width: "80%",
    maxWidth: "900px",
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)"
  };

  const headerStyle = {
    textAlign: "center"
  };

  const addButtonStyle = {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
    justifySelf: "start"
  };

  return (
    <div style={gridContainerStyle}>
      <div style={headerStyle}>
        <h2>Admin Dashboard</h2>
        <h4>Registered Users ({users.length})</h4>
      </div>

      <button onClick={() => setModalUser({})} style={addButtonStyle}>
        + Add New User
      </button>

      {/* User list using grid */}
      <div style={{ width: "100%", display: "grid", rowGap: "15px" }}>
        <UserList users={users} setUsers={setUsers} setModalUser={setModalUser} />
      </div>

      {/* Modal */}
      {modalUser !== null && (
        <div className="modal-overlay" onClick={() => setModalUser(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <UserEditForm
              user={modalUser}
              isNewUser={Object.keys(modalUser).length === 0}
              onClose={() => setModalUser(null)}
              onUpdate={handleUpdate}
            />
          </div>
        </div>
      )}
    </div>
  );
}
