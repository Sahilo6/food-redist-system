import { useState, useEffect } from "react";
import Navbar from "./Navbar";

const API = process.env.REACT_APP_API_URL;

function DonorDashboard() {
  const [form, setForm] = useState({ foodType: "", quantity: "", expiryTime: "", location: "" });
  const [donations, setDonations] = useState([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`${API}/donations`, { headers: { authorization: token } })
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDonations(data));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.foodType || !form.quantity || !form.expiryTime || !form.location) {
      return setError("Please fill in all fields.");
    }
    setError("");
    const res = await fetch(`${API}/donations`, {
      method: "POST",
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) return setError(data.msg);
    setMsg("Donation added!");
    setDonations([...donations, data.donation]);
    setForm({ foodType: "", quantity: "", expiryTime: "", location: "" });
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 20px" }}>
        <h2 style={{ color: "#2e7d32" }}>Donor Dashboard</h2>
        <div style={{ backgroundColor: "#f1f8e9", padding: "20px", borderRadius: "8px", marginBottom: "30px" }}>
          <h3 style={{ marginTop: 0 }}>Add New Donation</h3>
          {error && <p style={{ color: "red", margin: "0 0 10px" }}>{error}</p>}
          {msg && <p style={{ color: "green", margin: "0 0 10px" }}>{msg}</p>}
          {["foodType", "quantity", "expiryTime", "location"].map(field => (
            <input key={field} name={field} placeholder={field === "expiryTime" ? "Expiry Time (e.g. 6pm today)" : field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]} onChange={handleChange}
              style={{ display: "block", width: "100%", padding: "10px", margin: "8px 0", borderRadius: "4px", border: "1px solid #ccc", boxSizing: "border-box" }} />
          ))}
          <button onClick={handleSubmit}
            style={{ padding: "10px 24px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "6px" }}>
            Add Donation
          </button>
        </div>
        <h3>My Donations</h3>
        {donations.length === 0 ? <p style={{ color: "#888" }}>No donations yet.</p> : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#2e7d32", color: "white" }}>
                {["Food Type", "Quantity", "Expiry", "Location", "Status"].map(h => (
                  <th key={h} style={{ padding: "10px", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donations.map((d, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{d.foodType}</td>
                  <td style={{ padding: "10px" }}>{d.quantity}</td>
                  <td style={{ padding: "10px" }}>{d.expiryTime}</td>
                  <td style={{ padding: "10px" }}>{d.location}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "4px 10px", borderRadius: "12px", fontSize: "0.85rem", backgroundColor: d.status === "delivered" ? "#c8e6c9" : d.status === "available" ? "#fff9c4" : "#ffe0b2", color: "#333" }}>
                      {d.status}
                    </span>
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

export default DonorDashboard;
