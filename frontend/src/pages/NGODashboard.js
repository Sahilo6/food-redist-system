import { useState, useEffect } from "react";
import Navbar from "./Navbar";

const API = process.env.REACT_APP_API_URL;

function NGODashboard() {
  const [donations, setDonations] = useState([]);
  const [msg, setMsg] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`${API}/donations`, { headers: { authorization: token } })
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDonations(data));
  }, []);

  const requestDonation = async (donationId) => {
    const res = await fetch(`${API}/requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify({ donationId })
    });
    const data = await res.json();
    if (!res.ok) return setMsg(data.msg);
    setMsg("Request placed!");
    setDonations(donations.map(d => d._id === donationId ? { ...d, status: "requested" } : d));
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 20px" }}>
        <h2 style={{ color: "#2e7d32" }}>NGO Dashboard</h2>
        {msg && <p style={{ color: "green" }}>{msg}</p>}
        <h3>Available Donations</h3>
        {donations.length === 0 ? <p style={{ color: "#888" }}>No donations available right now.</p> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#2e7d32", color: "white" }}>
                {["Food Type", "Quantity", "Location", "Expiry", "Status", "Action"].map(h => (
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
                  <td style={{ padding: "10px" }}>{d.expiryTime}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "4px 10px", borderRadius: "12px", fontSize: "0.85rem", backgroundColor: d.status === "delivered" ? "#c8e6c9" : d.status === "available" ? "#fff9c4" : "#ffe0b2", color: "#333" }}>
                      {d.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>
                    {d.status === "available" && (
                      <button onClick={() => requestDonation(d._id)}
                        style={{ padding: "6px 12px", backgroundColor: "#1565c0", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                        Request
                      </button>
                    )}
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

export default NGODashboard;
