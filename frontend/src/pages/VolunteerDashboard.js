import { useState, useEffect } from "react";
import Navbar from "./Navbar";

const API = process.env.REACT_APP_API_URL;

function VolunteerDashboard() {
  const [donations, setDonations] = useState([]);
  const [msg, setMsg] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`${API}/donations`, { headers: { authorization: token } })
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDonations(data));
  }, []);

  const updateStatus = async (id, status) => {
    const res = await fetch(`${API}/donations/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) return setMsg(data.msg);
    setMsg(`Marked as ${status}!`);
    setDonations(donations.map(d => d._id === id ? { ...d, status } : d));
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 20px" }}>
        <h2 style={{ color: "#2e7d32" }}>Volunteer Dashboard</h2>
        {msg && <p style={{ color: "green" }}>{msg}</p>}
        <h3>All Donations</h3>
        {donations.length === 0 ? <p style={{ color: "#888" }}>No donations found.</p> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#2e7d32", color: "white" }}>
                {["Food Type", "Quantity", "Location", "Status", "Update"].map(h => (
                  <th key={h} style={{ padding: "10px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donations.map((d, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{d.foodType}</td>
                  <td style={{ padding: "10px" }}>{d.quantity}</td>
                  <td style={{ padding: "10px" }}>{d.location}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "4px 10px", borderRadius: "12px", fontSize: "0.85rem", backgroundColor: d.status === "delivered" ? "#c8e6c9" : d.status === "available" ? "#fff9c4" : "#ffe0b2", color: "#333" }}>
                      {d.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                    <button onClick={() => updateStatus(d._id, "picked")}
                      style={{ padding: "6px 10px", backgroundColor: "#f57c00", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Picked</button>
                    <button onClick={() => updateStatus(d._id, "delivered")}
                      style={{ padding: "6px 10px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delivered</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default VolunteerDashboard;
