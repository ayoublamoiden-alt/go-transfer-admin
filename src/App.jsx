import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const ANIM = "@keyframes float{0%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-14px) rotate(4deg)}100%{transform:translateY(0) rotate(-4deg)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}} @keyframes carMove{0%{transform:translateX(-8px)}50%{transform:translateX(8px)}100%{transform:translateX(-8px)}} .float{animation:float 3s ease-in-out infinite} .float2{animation:float 4s ease-in-out infinite} .float3{animation:float 2.2s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .grad-bg{background:linear-gradient(120deg,#0A1F1D,#1E5B4A,#7A2E8A,#FF6B6B,#E0AD59,#0A1F1D);background-size:300% 300%;animation:grad 9s ease infinite} .bounce{animation:bounce 1.6s ease-in-out infinite} .car{animation:carMove 2.2s ease-in-out infinite}";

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
    const res = await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date, travel_time, passengers: Number(passengers), luggage: Number(luggage), name, phone, email: email || null, price, status: "Pending" }]);
    setLoading(false);
    if (res.error) setError(res.error.message);
    else setDone(true);
  }

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi GO TRANSFER! I want to book a transfer from " + pickup + " to " + dropoff);

  if (done) return (
    <div className="grad-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 480, width: "100%", padding: 34, borderRadius: 28, textAlign: "center" }}>
        <div className="float" style={{ fontSize: 68 }}>🎉</div>
        <h1 style={{ margin: "10px 0 6px" }}>Booked! ✅</h1>
        <p style={{ color: "#666", lineHeight: 1.6 }}>Thank you <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time}</p>
        <div style={{ background: "linear-gradient(90deg,#FFE8A3,#FFD1DC)", padding: 16, borderRadius: 16, fontSize: 28, fontWeight: 900 }}>{price} MAD • {vehicle}</div>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 16, fontSize: 16 }}>
          <span style={{ background: "white", width: 34, height: 34, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>💬</span> Confirm on WhatsApp
        </a>
        <button onClick={() => setDone(false)} style={{ marginTop: 14, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another →</button>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 64, height: 64, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: "#FFF8EE", color: "#111" }}>
      <style>{ANIM}</style>
      <div className="grad-bg" style={{ padding: "16px 20px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 18, right: 60, fontSize: 42 }} className="float">✈️</div>
        <div style={{ position: "absolute", top: 130, left: 24, fontSize: 38 }} className="float2">🌴</div>
        <div style={{ position: "absolute", top: 190, right: 110, fontSize: 32 }} className="float3">☀️</div>
        <div style={{ position: "absolute", bottom: 30, left: 70, fontSize: 36 }} className="float">🏖️</div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <div style={{ color: "white", fontSize: 26, fontWeight: 900 }}>GO<span style={{ color: "#FFD166" }}>TRANSFER</span> <span style={{ fontSize: 11, background: "white", color: "#111", padding: "4px 10px", borderRadius: 20 }}>AGADIR 🌊</span></div>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, background: "#25D366", color: "white", padding: "10px 16px", borderRadius: 30, textDecoration: "none", fontWeight: 900, fontSize: 13, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}>
            <span style={{ background: "white", width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>💬</span> +212 695 205 007
          </a>
        </div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "34px 0 52px", alignItems: "flex-start", position: "relative" }}>
          <div style={{ flex: 1, minWidth: 300, color: "white" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.2)", padding: "9px 15px", borderRadius: 30, fontSize: 12, fontWeight: 800 }}><span className="bounce">✨</span> #1 PRIVATE TRANSFER IN MOROCCO <span className="bounce">✨</span></div>
            <h1 style={{ fontSize: 52, lineHeight: 1.02, margin: "18px 0 12px", fontWeight: 900, letterSpacing: -1 }}>Arrive like<br /><span style={{ color: "#FFD166" }}>you own</span><br />the city. <span className="float" style={{ display: "inline-block" }}>👑</span></h1>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>No waiting. No meter. No stress. Your private driver is waiting for you with your name.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
              <div style={{ background: "rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", minWidth: 90 }}><div className="float" style={{ fontSize: 26 }}>🚗</div><b>2,400+</b><div style={{ fontSize: 11, opacity: 0.85 }}>Happy Rides</div></div>
              <div style={{ background: "rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", minWidth: 90 }}><div className="float2" style={{ fontSize: 26 }}>⭐</div><b>4.9 / 5</b><div style={{ fontSize: 11, opacity: 0.85 }}>Rating</div></div>
              <div style={{ background: "rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", minWidth: 90 }}><div className="float3" style={{ fontSize: 26 }}>⚡</div><b>24/7</b><div style={{ fontSize: 11, opacity: 0.85 }}>Always On</div></div>
            </div>
            <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.25)", padding: "12px 16px", borderRadius: 16, maxWidth: 400 }}>
              <span className="car" style={{ fontSize: 34, display: "inline-block" }}>🚖</span>
              <span style={{ fontSize: 13 }}>Your driver is on the way... <b style={{ color: "#FFD166" }}>2 min away</b></span>
            </div>
            <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#25D366", color: "white", padding: "14px 22px", borderRadius: 30, textDecoration: "none", fontWeight: 900, marginTop: 18, fontSize: 15 }}>
              <span style={{ background: "white", width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19 }}>💬</span> Book on WhatsApp in 1 Click
            </a>
          </div>
          <form style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.3)", width: "100%", maxWidth: 540, color: "#111" }} onSubmit={handleBook}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><h2 style={{ margin: 0, fontSize: 22 }}>Book your ride <span className="bounce" style={{ display: "inline-block" }}>🎯</span></h2><p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>30 seconds • No prepayment</p></div>
              <span style={{ background: "#E6F7EE", color: "#0A7A4A", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>● AVAILABLE</span>
            </div>
            <div style={{ height: 14 }} />
            <label style={label}>📍 FROM</label>
            <input style={input} value={pickup} onChange={e => setPickup(e.target.value)} />
            <div style={{ textAlign: "center", fontSize: 20 }}>⬇️</div>
            <label style={label}>🏁 TO</label>
            <input style={input} value={dropoff} onChange={e => setDropoff(e.target.value)} />
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>📅 DATE</label><input style={input} type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>🕐 TIME</label><input style={input} type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
            </div>
            <label style={label}>🚘 CHOOSE YOUR VEHICLE</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              {["Premium Sedan", "Luxury SUV", "VIP Van"].map(v => (
                <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: "12px 6px", borderRadius: 14, border: vehicle === v ? "2px solid #7A2E8A" : "1px solid #E8E8E8", background: vehicle === v ? "linear-gradient(135deg,#FFE8A3,#FFD1DC)" : "white", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>{v === "Premium Sedan" ? "🚗 Sedan" : v === "Luxury SUV" ? "🚙 SUV" : "🚐 Van"}<div style={{ fontSize: 10, marginTop: 3 }}>{v === "Premium Sedan" ? "150 MAD" : v === "Luxury SUV" ? "200 MAD" : "250 MAD"}</div></button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>👥 PASSENGERS</label><input style={input} type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>🧳 LUGGAGE</label><input style={input} type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} /></div>
            </div>
            <label style={label}>👤 FULL NAME</label>
            <input style={input} value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required />
            <label style={label}>📱 WHATSAPP</label>
            <input style={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 6 95 20 50 07" required />
            <div style={{ background: "linear-gradient(90deg,#7A2E8A,#FF6B6B,#E0AD59)", color: "white", padding: "16px 18px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "4px 0 14px" }}>
              <div><div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1 }}>TOTAL • FIXED PRICE</div><div style={{ fontSize: 12, opacity: 0.9 }}>{vehicle} • All included</div></div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{price} MAD</div>
            </div>
            {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
            <button style={{ width: "100%", background: "linear-gradient(90deg,#FFD166,#FF6B6B)", padding: 17, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer", color: "#111" }} disabled={loading}>{loading ? "Booking..." : "Book Now → 🚀"}</button>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#E6F7EE", color: "#0A7A4A", padding: 13, borderRadius: 14, textDecoration: "none", fontWeight: 800, marginTop: 10, fontSize: 13 }}>
              <span style={{ background: "#25D366", width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>💬</span> Or Book Directly on WhatsApp
            </a>
            <p style={{ textAlign: "center", color: "#888", fontSize: 12, margin: "10px 0 0" }}>🔒 Free cancellation • Pay on arrival</p>
          </form>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "22px 20px 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><div className="float" style={{ fontSize: 38 }}>🛬</div><b style={{ display: "block", marginTop: 10 }}>We wait for you</b><p style={{ color: "#777", fontSize: 13 }}>Driver inside with your name, even if flight is late.</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><div className="float2" style={{ fontSize: 38 }}>💎</div><b style={{ display: "block", marginTop: 10 }}>Premium cars only</b><p style={{ color: "#777", fontSize: 13 }}>Clean, AC, WiFi, water. No old taxis.</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 22, borderRadius: 20, boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><div className="float3" style={{ fontSize: 38 }}>⚡</div><b style={{ display: "block", marginTop: 10 }}>Confirm in 2 min</b><p style={{ color: "#777", fontSize: 13 }}>Book now, we confirm on WhatsApp instantly.</p></div>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 68, height: 68, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, textDecoration: "none", zIndex: 99, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>💬</a>
      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 32, right: 96, background: "white", padding: "10px 14px", borderRadius: 20, fontSize: 12, fontWeight: 800, textDecoration: "none", color: "#111", boxShadow: "0 10px 20px rgba(0,0,0,0.15)", zIndex: 99 }}>Chat with us! 👋</a>
    </div>
  );
}
