
import React from "react";
import axios from "axios";
 // We'll create this CSS file

export default function UserList({ users, setUsers, setModalUser }) {
  const token = localStorage.getItem("jwtToken");
  if (!token) return <p>Please login first.</p>;

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) setUsers(users.filter(u => u.id !== id));
      else alert("Delete failed");
    } catch (err) {
      console.error(err);
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="user-grid-container">
      <div className="user-grid-header">
        <div>Username</div>
        <div>Email</div>
        <div>Contact</div>
        <div>Role</div>
        <div>Department</div>
        <div>Actions</div>
      </div>

      {users.map(u => (
        <div className="user-grid-row" key={u.id}>
          <div>{u.username}</div>
          <div>{u.email}</div>
          <div>{u.contact}</div>
          <div>{u.role}</div>
          <div>{u.department}</div>
          <div>
            <button onClick={() => setModalUser(u)}>Edit</button>
            <button onClick={() => handleDelete(u.id)} style={{ marginLeft: "5px" }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
