import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const [cases, setCases] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      nav("/login");
      return;
    }

    axios.get("http://localhost:5000/api/cases", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setCases(res.data))
      .catch(err => {
        console.error("Error fetching cases:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          nav("/login");
        }
      });
  }, [nav]);

  const updateStatus = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(`http://localhost:5000/api/cases/${id}`, {
        status: "Contacted"
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      window.location.reload();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Cases Dashboard</h2>
        <button onClick={handleLogout} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}>
          Logout
        </button>
      </div>
      {cases.length === 0 ? <p>No cases found.</p> : null}
      <div style={{ display: 'grid', gap: '15px' }}>
        {cases.map(c => (
          <div key={c._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <h3>{c.name || "Anonymous"}</h3>
            <p><strong>Email:</strong> {c.email}</p>
            <p><strong>Phone:</strong> {c.phone}</p>
            <p><strong>Risk Level:</strong> {c.riskLevel}</p>
            <p><strong>Status:</strong> {c.status}</p>
            {c.status !== "Contacted" && (
              <button onClick={() => updateStatus(c._id)} style={{ padding: '5px 10px', cursor: 'pointer' }}>
                Mark Contacted
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
