import { useState, useEffect } from "react";
import Navbar from "./Navbar";

const API = process.env.REACT_APP_API_URL;

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [msg, setMsg] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`${API}/admin/users`, { headers: { authorization: token } })
      .then(res => res.json()).then(data => Array.isArray(data) && setUsers(data));
    fetch(`${API}/donations`, { headers: { authorization: token } })
      .then(res => res.json()).then(data => Array.isArray(data) && setDonations(data));
  }, []);

  const deleteUser = async (id) => {
    const res = await fetch(`${API}/admin/users/${id}`, { method: "DELETE", headers: { authorization: token } });
    const data = await res.json();
    if (!res.ok) return setMsg(data.msg);
    setMsg("User deleted!");
    setUsers(users.filter(u => u._id !== id));
    setTimeout(() => setMsg(""), 3000);
  };

  const approveNGO = async (id) => {
    const res = await fetch(`${API}/admin/ngo/approve/${id}`, { method: "PUT", headers: { authorization: token } });
    const data = await res.json();
    if (!res.ok) return setMsg(data.msg);
    setMsg("NGO approved!");
    setUsers(users.map(u => u._id === id ? { ...u, verified: true } : u));
    setTimeout(() => setMsg(""), 3000);
  };

  const stats = [
    { label: "Total Users", value: users.length, color: "#6a1b9a" },
    { label: "Total Donations", value: donations.length, color: "#1565c0" },
    { label: "Available", value: donations.filter(d => d.status === "available").length, color: "#f57c00" },
    { label: "Delivered", value: donations.filter(d => d.status === "delivered").length, color: "#2e7d32" }
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px" }}>
        <h2 style={{ color: "#2e7d32" }}>Admin Dashboard</h2>
        <div style={{ display: "flex", gap: "16px", marginBottom: "30px", flexWrap: "wrap" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ flex: 1, minWidth: "140px", backgroundColor: s.color, color: "white", padding: "16px", borderRadius: "8px", textAlign: "center" }}>
              <h2 style={{ margin: 0 }}>{s.value}</h2>
              <p style={{ margin: "4px 0 0", fontSize: "0.85rem" }}>{s.label}</p>
            </div>
          ))}
        </div>
        {msg && <p style={{ color: "green" }}>{msg}</p>}
        <h3>All Users</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#2e7d32", color: "white" }}>
              {["Name", "Email", "Role", "Verified", "Actions"].map(h => (
                <th key={h} style={{ padding: "10px", textAlign: "left" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>{u.name}</td>
                <td style={{ padding: "10px" }}>{u.email}</td>
                <td style={{ padding: "10px" }}>{u.role}</td>
                <td style={{ padding: "10px", color: u.verified ? "green" : "red" }}>{u.verified ? "Yes" : "No"}</td>
                <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                  {u.role === "ngo" && !u.verified && (
                    <button onClick={() => approveNGO(u._id)}
                      style={{ padding: "6px 12px", backgroundColor: "#1565c0", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Approve</button>
                  )}
                  <button onClick={() => deleteUser(u._id)}
                    style={{ padding: "6px 12px", backgroundColor: "#c62828", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
