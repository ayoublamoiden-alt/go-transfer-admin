import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";

export default function App() {
  const [pickup, setPickup] = useState("Agadir Airport (AGA)");
  const [dropoff, setDropoff] = useState("Agadir");
  const [travel_date, setTravelDate] = useState("2026-12-10");
  const [travel_time, setTravelTime] = useState("11:00");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const price = 150;

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await supabase.from("customer_bookings").insert([{
      pickup, dropoff, travel_date, travel_time,
      passengers: Number(passengers), luggage: Number(luggage),
      name, phone, email: email || null, price, status: "Pending"
    }]);
    setLoading(false);
    if (res.error) setError(res.error.message);
    else setDone(true);
  }

  const wrap = { minHeight: "100vh", background: "#0f2e2b", padding: 20, fontFamily: "sans-serif" };
  const top = { maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" };
  const hero = { maxWidth: 1100, margin: "28px auto 0", color: "white", display: "flex", gap: 30, flexWrap: "wrap", alignItems: "flex-start" };
  const card = { background: "white", color: "#111", borderRadius: 24, padding: 26, boxShadow: "0 20px 50px rgba(0,0,0,0.25)", width: "100%", maxWidth: 520 };
  const input = { width: "100%", padding: 13, borderRadius: 12, border: "1.5px solid #e5e5e5", margin: "6px 0 14px", fontSize: 15, boxSizing: "border-box" };
  const label = { fontSize: 12, fontWeight: 800, color: "#333" };
  const row = { display: "flex", gap: 12 };
  const badge = { background: "rgba(255,255,255,0.15)", padding: "8px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700, display: "inline-block", marginRight: 8, marginBottom: 8 };
  const btn = { width: "100%", background: "#0f2e2b", color: "white", padding: 16, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" };

  if (done) return (
    <div style={wrap}>
      <div style={{ maxWidth: 520, margin: "60px auto", background: "white", padding: 32, borderRadius: 24, textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>✅</div>
        <h1>Booked!</h1>
        <p style={{ color: "#666" }}>We will contact you on WhatsApp to confirm.</p>
        <p><b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time} • <b>{price} MAD</b></p>
        <a href={"https://wa.me/" + WHATSAPP} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 14, borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>Chat on WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another</button>
      </div>
    </div>
  );

  return (
    <div style={wrap}>
      <div style={top}>
        <div style={{ fontSize: 28, fontWeight: 900 }}>GO <span style={{ color: "#e0ad59" }}>TRANSFER</span></div>
        <a href={"https://wa.me/" + WHATSAPP} target="_blank" rel="noreferrer" style={{ background: "#25D366", color: "white", padding: "10px 18px", borderRadius: 30, textDecoration: "none", fontWeight: 800, fontSize: 13 }}>💬 +212 695 205 007</a>
      </div>
      <div style={hero}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div><span style={badge}>⭐ 4.9 • 2,400+ rides</span><span style={badge}>📍 Agadir • Marrakech • Essaouira</span></div>
          <h1 style={{ fontSize: 42, lineHeight: 1.1, margin: "16px 0" }}>Your Private Transfer,<br /><span style={{ color: "#e0ad59" }}>Without Stress.</span></h1>
          <p style={{ color: "#c8d8d3", fontSize: 16, lineHeight: 1.6 }}>Fixed price. No surprises. Your driver waits for you at the airport with your name. Free cancellation.</p>
          <div><span style={badge}>✈️ Flight tracking</span><span style={badge}>💳 Pay on arrival</span><span style={badge}>🚐 VIP Van</span></div>
        </div>
        <form style={card} onSubmit={handleBook}>
          <h2 style={{ margin: "0 0 4px", fontSize: 24 }}>Book Your Private Transfer</h2>
          <small style={{ color: "#888" }}>Confirm in 30 seconds • No prepayment</small>
          <div style={{ height: 14 }} />
          <label style={label}>PICKUP LOCATION</label>
          <input style={input} value={pickup} onChange={e => setPickup(e.target.value)} />
          <label style={label}>DROP-OFF LOCATION</label>
          <input style={input} value={dropoff} onChange={e => setDropoff(e.target.value)} />
          <div style={row}>
            <div style={{ flex: 1 }}><label style={label}>TRAVEL DATE</label><input style={input} type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
            <div style={{ flex: 1 }}><label style={label}>PICKUP TIME</label><input style={input} type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
          </div>
          <div style={row}>
            <div style={{ flex: 1 }}><label style={label}>PASSENGERS</label><input style={input} type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} /></div>
            <div style={{ flex: 1 }}><label style={label}>LUGGAGE</label><input style={input} type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} /></div>
          </div>
          <label style={label}>FULL NAME</label>
          <input style={input} value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required />
          <label style={label}>PHONE / WHATSAPP</label>
          <input style={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 695205007" required />
          <label style={label}>EMAIL (OPTIONAL)</label>
          <input style={input} value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" />
          <div style={{ background: "#fff8e1", padding: "14px 16px", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "6px 0 14px" }}>
            <div><span style={{ fontSize: 12, fontWeight: 800, color: "#8a5c00" }}>ESTIMATED PRICE</span><br /><b style={{ fontSize: 26 }}>{price} MAD</b></div>
            <span style={{ fontSize: 12, fontWeight: 800 }}>Fixed • All included</span>
          </div>
          {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
          <button style={btn} disabled={loading}>{loading ? "Booking..." : "Book Now →"}</button>
          <p style={{ textAlign: "center", color: "#888", fontSize: 12 }}>Free cancellation • Pay on arrival • Flight tracking included</p>
        </form>
      </div>
      <div style={{ maxWidth: 1100, margin: "24px auto", display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 200, background: "white", padding: 18, borderRadius: 18, textAlign: "center" }}><div style={{ fontSize: 28 }}>🛬</div><b>Airport Pickup</b><p style={{ color: "#777", fontSize: 13 }}>Driver waits inside with your name</p></div>
        <div style={{ flex: 1, minWidth: 200, background: "white", padding: 18, borderRadius: 18, textAlign: "center" }}><div style={{ fontSize: 28 }}>💰</div><b>Fixed Price</b><p style={{ color: "#777", fontSize: 13 }}>No meter, no surprise, 150 MAD</p></div>
        <div style={{ flex: 1, minWidth: 200, background: "white", padding: 18, borderRadius: 18, textAlign: "center" }}><div style={{ fontSize: 28 }}>⚡</div><b>Instant Confirm</b><p style={{ color: "#777", fontSize: 13 }}>We reply on WhatsApp in minutes</p></div>
      </div>
    </div>
  );
}
