import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("bookings");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const b = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    setBookings(b.data || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);
  async function updateStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    load();
  }
  async function deleteBooking(id) {
    if (!window.confirm("Delete?")) return;
    await supabase.from("customer_bookings").delete().eq("id", id);
    load();
  }
  const revenue = bookings.reduce((s, x) => s + (x.price || 0), 0);
  return (
    <div style={{ fontFamily: "sans-serif", background: "#eef0ea", minHeight: "100vh", padding: 20 }}>
      <h1>GO TRANSFER - Admin</h1>
      <button onClick={load} style={{ padding: "10px 18px", background: "#0f2e2b", color: "white", border: 0, borderRadius: 10 }}>Refresh</button>
      <p>Total: {bookings.length} | Revenue: {revenue} MAD</p>
      {loading && <p>Loading...</p>}
      {bookings.map((b) => (
        <div key={b.id} style={{ background: "white", padding: 16, borderRadius: 12, marginBottom: 10 }}>
          <b>{b.customer_name} - {b.pickup} to {b.destination}</b>
          <p>Phone: {b.phone} | Date: {b.travel_date} | Status: {b.status} | Price: {b.price} MAD</p>
          <button onClick={() => updateStatus(b.id, "Confirmed")} style={{ marginRight: 8 }}>Confirm</button>
          <button onClick={() => updateStatus(b.id, "Done")} style={{ marginRight: 8 }}>Done</button>
          <button onClick={() => deleteBooking(b.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  if (window.location.pathname === "/admin") return <Admin />;
  return (
    <div style={{ fontFamily: "sans-serif", background: "#eef0ea", minHeight: "100vh", padding: 20 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", background: "white", borderRadius: 20, padding: 30 }}>
        <h1 style={{ color: "#0f2e2b", fontSize: 40 }}>GO <span style={{ color: "#e0ad59" }}>TRANSFER</span></h1>
        <p style={{ fontSize: 18 }}>Private Transfer in Agadir - Airport, Hotel, City</p>
        <a href="/admin" style={{ display: "inline-block", background: "#0f2e2b", color: "white", padding: "12px 20px", borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>Go to Admin Dashboard</a>
        <p style={{ marginTop: 20 }}>WhatsApp: +212 600 000 000</p>
      </div>
    </div>
  );
}