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
  const [vehicle, setVehicle] = useState("Premium Sedan");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const price = vehicle === "VIP Van" ? 250 : vehicle === "Luxury SUV" ? 200 : 150;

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

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const card = { background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.25)", width: "100%", maxWidth: 540, color: "#111" };

  if (done) return (
    <div style={{ minHeight: "100vh", background: "#0A1F1D", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <div style={{ background: "white", maxWidth: 480, width: "100%", padding: 36, borderRadius: 28, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, background: "#E6F7EE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto" }}>✓</div>
        <h1 style={{ fontSize: 28, margin: "16px 0 6px" }}>Your ride is booked!</h1>
        <p style={{ color: "#666", lineHeight: 1.6 }}>Thank you <b>{name}</b>. Your driver will meet you at <b>{pickup}</b> on <b>{travel_date}</b> at <b>{travel_time}</b>.</p>
        <div style={{ background: "#F6F3EC", padding: 16, borderRadius: 16, margin: "16px 0" }}><span style={{ color: "#888", fontSize: 12 }}>TOTAL • FIXED PRICE</span><div style={{ fontSize: 32, fontWeight: 900 }}>{price} MAD</div></div>
        <a href={"https://wa.me/" + WHATSAPP} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 14, textDecoration: "none", fontWeight: 800 }}>Confirm on WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 14, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another ride</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: "#F6F3EC", color: "#111" }}>
      <div style={{ background: "#0A1F1D", padding: "18px 20px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "white", fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>GO<span style={{ color: "#E0AD59" }}>TRANSFER</span> <span style={{ fontSize: 12, background: "#E0AD59", color: "#0A1F1D", padding: "3px 8px", borderRadius: 20, verticalAlign: "middle" }}>AGADIR</span></div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ color: "white", fontSize: 13, display: "none" }}>⭐ 4.9 (2,400+)</span>
            <a href={"https://wa.me/" + WHATSAPP} target="_blank" rel="noreferrer" style={{ background: "white", color: "#0A1F1D", padding: "10px 16px", borderRadius: 30, textDecoration: "none", fontWeight: 800, fontSize: 13 }}>💬 +212 695 205 007</a>
          </div>
        </div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "42px 0 52px", alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 300, color: "white" }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", padding: "8px 14px", borderRadius: 30, fontSize: 12, fontWeight: 700 }}>✦ #1 PRIVATE TRANSFER IN AGADIR</div>
            <h1 style={{ fontSize: 52, lineHeight: 1.02, margin: "20px 0 14px", letterSpacing: -1.5, fontWeight: 900 }}>Arrive like<br /><span style={{ color: "#E0AD59", fontStyle: "italic" }}>you own</span><br />the city.</h1>
            <p style={{ color: "#B8CBC5", fontSize: 17, lineHeight: 1.65, maxWidth: 440 }}>No waiting. No meter. No stress. Your private driver is already waiting for you at the airport with your name.</p>
            <div style={{ display: "flex", gap: 24, marginTop: 26 }}>
              <div><b style={{ fontSize: 22 }}>2,400+</b><div style={{ color: "#8AA39B", fontSize: 12 }}>Happy Rides</div></div>
              <div><b style={{ fontSize: 22 }}>4.9 / 5</b><div style={{ color: "#8AA39B", fontSize: 12 }}>Google Rating</div></div>
              <div><b style={{ fontSize: 22 }}>24/7</b><div style={{ color: "#8AA39B", fontSize: 12 }}>Always Available</div></div>
            </div>
            <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span style={{ background: "#1A3632", padding: "9px 14px", borderRadius: 20, fontSize: 12 }}>✈️ Flight Tracking</span>
              <span style={{ background: "#1A3632", padding: "9px 14px", borderRadius: 20, fontSize: 12 }}>🧒 Free Child Seat</span>
              <span style={{ background: "#1A3632", padding: "9px 14px", borderRadius: 20, fontSize: 12 }}>💧 Free Water</span>
            </div>
          </div>
          <form style={card} onSubmit={handleBook}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><h2 style={{ margin: 0, fontSize: 22, letterSpacing: -0.5 }}>Book your ride</h2><p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>Takes 30 seconds • No prepayment</p></div>
              <span style={{ background: "#E6F7EE", color: "#0A7A4A", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>● AVAILABLE NOW</span>
            </div>
            <div style={{ height: 18 }} />
            <label style={label}>FROM</label>
            <input style={input} value={pickup} onChange={e => setPickup(e.target.value)} />
            <div style={{ textAlign: "center", margin: "-8px 0 4px", fontSize: 18 }}>↕</div>
            <label style={label}>TO</label>
            <input style={input} value={dropoff} onChange={e => setDropoff(e.target.value)} />
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>DATE</label><input style={input} type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>TIME</label><input style={input} type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
            </div>
            <label style={label}>CHOOSE YOUR VEHICLE</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              {["Premium Sedan", "Luxury SUV", "VIP Van"].map(v => (
                <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: "12px 6px", borderRadius: 14, border: vehicle === v ? "2px solid #0A1F1D" : "1px solid #E8E8E8", background: vehicle === v ? "#0A1F1D" : "white", color: vehicle === v ? "white" : "#111", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>{v === "Premium Sedan" ? "🚗 Sedan" : v === "Luxury SUV" ? "🚙 SUV" : "🚐 Van"}<div style={{ fontSize: 10, opacity: 0.7, marginTop: 3 }}>{v === "Premium Sedan" ? "150 MAD" : v === "Luxury SUV" ? "200 MAD" : "250 MAD"}</div></button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>PASSENGERS</label><input style={input} type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>LUGGAGE</label><input style={input} type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} /></div>
            </div>
            <label style={label}>FULL NAME</label>
            <input style={input} value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required />
            <label style={label}>WHATSAPP NUMBER</label>
            <input style={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 6 95 20 50 07" required />
            <div style={{ background: "#0A1F1D", color: "white", padding: "16px 18px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "4px 0 14px" }}>
              <div><div style={{ fontSize: 11, color: "#E0AD59", fontWeight: 800, letterSpacing: 1 }}>TOTAL • FIXED PRICE</div><div style={{ fontSize: 12, color: "#B8CBC5" }}>{vehicle} • All included</div></div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{price} <span style={{ fontSize: 14 }}>MAD</span></div>
            </div>
            {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
            <button style={{ width: "100%", background: "#E0AD59", color: "#0A1F1D", padding: 17, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer" }} disabled={loading}>{loading ? "Booking..." : "Book Now →"}</button>
            <p style={{ textAlign: "center", color: "#888", fontSize: 12, margin: "12px 0 0" }}>🔒 Free cancellation • Pay on arrival • No hidden fees</p>
          </form>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 20px 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20 }}><div style={{ fontSize: 28 }}>🛬</div><b style={{ display: "block", marginTop: 10, fontSize: 16 }}>We wait for you</b><p style={{ color: "#777", fontSize: 13, lineHeight: 1.5 }}>Driver inside the airport holding your name. Even if your flight is late.</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20 }}><div style={{ fontSize: 28 }}>💎</div><b style={{ display: "block", marginTop: 10, fontSize: 16 }}>Premium cars only</b><p style={{ color: "#777", fontSize: 13, lineHeight: 1.5 }}>Clean, air-conditioned, WiFi, water. No old taxis, no surprises.</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20 }}><div style={{ fontSize: 28 }}>⚡</div><b style={{ display: "block", marginTop: 10, fontSize: 16 }}>Confirm in 2 minutes</b><p style={{ color: "#777", fontSize: 13, lineHeight: 1.5 }}>Book now, we confirm on WhatsApp instantly. Pay when you arrive.</p></div>
      </div>
      <div style={{ maxWidth: 1180, margin: "18px auto 0", padding: "10px 20px 34px", textAlign: "center", color: "#888", fontSize: 13 }}>Popular routes: Airport → Agadir • Airport → Taghazout • Airport → Marrakech • Airport → Essaouira</div>
    </div>
  );
}
