import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";

export default function App() {
  const [pickup, setPickup] = useState("Agadir Airport (AGA)");
  const [dropoff, setDropoff] = useState("Agadir");
  const [travel_date, setTravelDate] = useState("2026-12-10");
  const [travel_time, setTravelTime] = useState("11:00");
  const [passengers, setPassengers] = useState(1);
  const [luggage, setLuggage] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const price = 150;

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.from("customer_bookings").insert([{
      pickup,
      dropoff,
      travel_date,
      travel_time,
      passengers: Number(passengers),
      luggage: Number(luggage),
      name,
      phone,
      email: email || null,
      price,
      status: "Pending"
    }]);
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setDone(true);
    }
  }

  if (done) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f6f3ec", padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
        <div style={{ background: "white", padding: 32, borderRadius: 20, maxWidth: 420, width: "100%" }}>
          <div style={{ fontSize: 48 }}>✅</div>
          <h1>Booked!</h1>
          <p>We will contact you on WhatsApp to confirm.</p>
          <p><b>{name}</b> • {pickup} → {dropoff}<br />{travel_date} at {travel_time} • {price} MAD</p>
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I booked: ${pickup} to ${dropoff} on ${travel_date} at ${travel_time}, ${passengers} passengers. Name: ${name}`)}`} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 14, borderRadius: 12, textDecoration: "none", fontWeight: 800, marginTop: 16 }}>Chat on WhatsApp</a>
          <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#666", cursor: "pointer" }}>Book another</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f6f3ec", fontFamily: "sans-serif", padding: 20 }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 32, fontWeight: 900 }}>GO <span style={{ color: "#d4a017" }}>TRANSFER</span></div>
          <p style={{ color: "#666", margin: 0 }}>Private Transfers • Agadir</p>
        </div>

        <form onSubmit={handleBook} style={{ background: "white", padding: 24, borderRadius: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}>
          <h2 style={{ marginTop: 0 }}>Book Your Private Transfer</h2>

          <label>Pickup Location</label>
          <input value={pickup} onChange={e => setPickup(e.target.value)} style={input} />

          <label>Drop-off Location</label>
          <input value={dropoff} onChange={e => setDropoff(e.target.value)} style={input} />

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label>Travel Date</label>
              <input type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} style={input} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Pickup Time</label>
              <input type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} style={input} />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label>Passengers</label>
              <input type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} style={input} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Luggage</label>
              <input type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} style={input} />
            </div>
          </div>

          <label>Full Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required style={input} />

          <label>Phone / WhatsApp</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 695205007" required style={input} />

          <label>Email (optional)</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" style={input} />

          <div style={{ background: "#fff8e1", padding: 14, borderRadius: 12, display: "flex", justifyContent: "space-between", fontWeight: 800, margin: "12px 0" }}>
            <span>Estimated Price</span><span>{price} MAD</span>
          </div>

          {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}

          <button disabled={loading} style={{ width: "100%", background: "#0f2e2b", color: "white", padding: 16, border: 0, borderRadius: 12, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>
            {loading ? "Booking..." : "Book Now →"}
          </button>

          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" style={{ display: "block", textAlign: "center", marginTop: 12, color: "#25D366", fontWeight: 800, textDecoration: "none" }}>💬 WhatsApp: +212 695 205 007</a>
          <p style={{ textAlign: "center", color: "#888", fontSize: 12 }}>Free cancellation • Pay on arrival • Flight tracking included</p>
        </form>
      </div>
    </div>
  );
}

const input = { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", margin: "6px 0 12px", boxSizing: "border-box", fontSize: 15 };
