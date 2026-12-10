import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const ANIM = "@keyframes float{0%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-12px) rotate(4deg)}100%{transform:translateY(0) rotate(-4deg)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} .float{animation:float 3s ease-in-out infinite} .float2{animation:float 4s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .grad-bg{background:linear-gradient(120deg,#0A1F1D,#1E5B4A,#7A2E8A,#FF6B6B,#E0AD59,#0A1F1D);background-size:300% 300%;animation:grad 9s ease infinite}";

const DRIVERS = [
  { name: "Ayoub Lamoiden", role: "Main Driver • Agadir - Marrakech", rating: "4.9", car: "Renault Trafic Green" },
  { name: "Youssef El Idrissi", role: "VIP Driver • English + French", rating: "5.0", car: "Renault Trafic White" },
  { name: "Karim Benali", role: "Family Driver • Taghazout - Essaouira", rating: "4.8", car: "Renault Trafic White" },
];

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
  const [vehicle, setVehicle] = useState("Renault Trafic - Green");
  const [driver, setDriver] = useState("Any Driver - Fastest Available");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const price = vehicle === "Renault Trafic - VIP Van" ? 250 : vehicle === "Renault Trafic - White" ? 200 : 150;

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date, travel_time, passengers: Number(passengers), luggage: Number(luggage), name, phone, email: email || null, price, status: "Pending", driver: driver }]);
    setLoading(false);
    if (res.error) setError(res.error.message);
    else setDone(true);
  }

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi GO TRANSFER! I want to book from " + pickup + " to " + dropoff + " with driver: " + driver + " - Vehicle: " + vehicle);

  if (done) return (
    <div className="grad-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 500, width: "100%", padding: 34, borderRadius: 28, textAlign: "center" }}>
        <img src="/van1.jpg" alt="van" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 18 }} />
        <h1 style={{ margin: "14px 0 6px" }}>Booked! ✅</h1>
        <p style={{ color: "#666" }}>Thank you <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time}<br />Driver: <b>{driver}</b><br />Vehicle: <b>{vehicle}</b></p>
        <div style={{ background: "linear-gradient(90deg,#FFE8A3,#FFD1DC)", padding: 16, borderRadius: 16, fontSize: 26, fontWeight: 900 }}>{price} MAD</div>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 16 }}>💬 Confirm on WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 14, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another →</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: "#FFF8EE", color: "#111" }}>
      <style>{ANIM}</style>
      <div className="grad-bg" style={{ padding: "16px 20px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 18, right: 60, fontSize: 42 }} className="float">✈️</div>
        <div style={{ position: "absolute", top: 130, left: 24, fontSize: 38 }} className="float2">🌴</div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <div style={{ color: "white", fontSize: 26, fontWeight: 900 }}>GO<span style={{ color: "#FFD166" }}>TRANSFER</span> <span style={{ fontSize: 11, background: "white", color: "#111", padding: "4px 10px", borderRadius: 20 }}>AGADIR 🌊</span></div>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, background: "#25D366", color: "white", padding: "10px 16px", borderRadius: 30, textDecoration: "none", fontWeight: 900, fontSize: 13 }}>💬 +212 695 205 007</a>
        </div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "34px 0 52px", alignItems: "flex-start", position: "relative" }}>
          <div style={{ flex: 1, minWidth: 300, color: "white" }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", padding: "9px 15px", borderRadius: 30, fontSize: 12, fontWeight: 800 }}>✨ #1 PRIVATE TRANSFER IN MOROCCO</div>
            <h1 style={{ fontSize: 52, lineHeight: 1.02, margin: "18px 0 12px", fontWeight: 900 }}>Arrive like<br /><span style={{ color: "#FFD166" }}>you own</span><br />the city. 👑</h1>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>Real Renault Trafic vans. No waiting. Your driver is waiting for you with your name.</p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <img src="/van1.jpg" alt="green van agadir" style={{ width: 140, height: 100, objectFit: "cover", borderRadius: 14, border: "3px solid white" }} />
              <img src="/van2.jpg" alt="white van marrakech" style={{ width: 140, height: 100, objectFit: "cover", borderRadius: 14, border: "3px solid white" }} />
              <img src="/van6.jpg" alt="green van beach" style={{ width: 140, height: 100, objectFit: "cover", borderRadius: 14, border: "3px solid white" }} />
            </div>
            <p style={{ fontSize: 12, opacity: 0.85, marginTop: 8 }}>✅ Real vans • Clean • AC • WiFi • Water included</p>
            <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#25D366", color: "white", padding: "14px 22px", borderRadius: 30, textDecoration: "none", fontWeight: 900, marginTop: 14, fontSize: 15 }}>💬 Book on WhatsApp in 1 Click</a>
          </div>
          <form style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.3)", width: "100%", maxWidth: 540, color: "#111" }} onSubmit={handleBook}>
            <h2 style={{ margin: 0, fontSize: 22 }}>Book your ride 🎯</h2>
            <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>30 seconds • No prepayment • Choose your driver</p>
            <div style={{ height: 14 }} />
            <label style={label}>📍 FROM</label>
            <input style={input} value={pickup} onChange={e => setPickup(e.target.value)} />
            <label style={label}>🏁 TO</label>
            <input style={input} value={dropoff} onChange={e => setDropoff(e.target.value)} />
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>📅 DATE</label><input style={input} type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>🕐 TIME</label><input style={input} type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
            </div>
            <label style={label}>🚐 CHOOSE YOUR VAN - REAL PHOTOS</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              <button type="button" onClick={() => setVehicle("Renault Trafic - Green")} style={{ flex: 1, padding: 6, borderRadius: 14, border: vehicle === "Renault Trafic - Green" ? "3px solid #25D366" : "1px solid #E8E8E8", background: "white", cursor: "pointer" }}><img src="/van1.jpg" style={{ width: "100%", height: 70, objectFit: "cover", borderRadius: 10 }} /><div style={{ fontSize: 11, fontWeight: 800, marginTop: 4 }}>🟢 Green Trafic</div><div style={{ fontSize: 10, color: "#888" }}>150 MAD</div></button>
              <button type="button" onClick={() => setVehicle("Renault Trafic - White")} style={{ flex: 1, padding: 6, borderRadius: 14, border: vehicle === "Renault Trafic - White" ? "3px solid #25D366" : "1px solid #E8E8E8", background: "white", cursor: "pointer" }}><img src="/van2.jpg" style={{ width: "100%", height: 70, objectFit: "cover", borderRadius: 10 }} /><div style={{ fontSize: 11, fontWeight: 800, marginTop: 4 }}>⚪ White Trafic</div><div style={{ fontSize: 10, color: "#888" }}>200 MAD</div></button>
              <button type="button" onClick={() => setVehicle("Renault Trafic - VIP Van")} style={{ flex: 1, padding: 6, borderRadius: 14, border: vehicle === "Renault Trafic - VIP Van" ? "3px solid #25D366" : "1px solid #E8E8E8", background: "white", cursor: "pointer" }}><img src="/van5.jpg" style={{ width: "100%", height: 70, objectFit: "cover", borderRadius: 10 }} /><div style={{ fontSize: 11, fontWeight: 800, marginTop: 4 }}>👑 VIP Van</div><div style={{ fontSize: 10, color: "#888" }}>250 MAD</div></button>
            </div>
            <label style={label}>👨‍✈️ CHOOSE YOUR DRIVER</label>
            <select value={driver} onChange={e => setDriver(e.target.value)} style={input}>
              <option>Any Driver - Fastest Available</option>
              <option>Ayoub Lamoiden</option>
              <option>Youssef El Idrissi</option>
              <option>Karim Benali</option>
            </select>
            <div style={{ display: "flex", gap: 8, margin: "-6px 0 14px", flexWrap: "wrap" }}>
              {DRIVERS.map(d => (
                <button key={d.name} type="button" onClick={() => setDriver(d.name)} style={{ flex: 1, padding: "10px 8px", borderRadius: 12, border: driver === d.name ? "2px solid #25D366" : "1px solid #E8E8E8", background: driver === d.name ? "#E6F7EE" : "white", cursor: "pointer", fontSize: 11, fontWeight: 800 }}>👨‍✈️ {d.name}<div style={{ fontSize: 10, fontWeight: 400, color: "#888" }}>⭐ {d.rating} • {d.car}</div></button>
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
              <div><div style={{ fontSize: 11, fontWeight: 800 }}>TOTAL • FIXED PRICE</div><div style={{ fontSize: 12 }}>{vehicle} • Driver: {driver.split(" ")[0]}</div></div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{price} MAD</div>
            </div>
            {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
            <button style={{ width: "100%", background: "linear-gradient(90deg,#FFD166,#FF6B6B)", padding: 17, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer" }} disabled={loading}>{loading ? "Booking..." : "Book Now → 🚀"}</button>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#E6F7EE", color: "#0A7A4A", padding: 13, borderRadius: 14, textDecoration: "none", fontWeight: 800, marginTop: 10, fontSize: 13 }}>💬 Or Book Directly on WhatsApp</a>
          </form>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "24px 20px 10px" }}>
        <h2 style={{ fontSize: 26, margin: "0 0 4px" }}>Our Real Fleet 🚐</h2>
        <p style={{ color: "#888", margin: "0 0 16px" }}>Renault Trafic in Agadir, Marrakech, Taghazout & Essaouira</p>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van1.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>🟢 Green Trafic • Agadir</b><p style={{ color: "#777", fontSize: 13 }}>7 seats • AC • WiFi • Sunset ride</p><b style={{ color: "#7A2E8A" }}>150 MAD</b></div></div>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van2.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>⚪ White Trafic • Marrakech</b><p style={{ color: "#777", fontSize: 13 }}>7 seats • AC • Koutoubia view</p><b style={{ color: "#7A2E8A" }}>200 MAD</b></div></div>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van3.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>🌊 White Trafic • Taghazout</b><p style={{ color: "#777", fontSize: 13 }}>Surf trip • Beach road • 7 seats</p><b style={{ color: "#7A2E8A" }}>200 MAD</b></div></div>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 14 }}>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van4.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>🏖️ White Trafic • Beach</b><p style={{ color: "#777", fontSize: 13 }}>Airport → Beach • Family</p><b style={{ color: "#7A2E8A" }}>150 MAD</b></div></div>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van5.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>🟢 Green Trafic • Marrakech VIP</b><p style={{ color: "#777", fontSize: 13 }}>VIP • 7 seats • Premium</p><b style={{ color: "#7A2E8A" }}>250 MAD</b></div></div>
          <div style={{ flex: 1, minWidth: 220, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}><img src="/van6.jpg" style={{ width: "100%", height: 170, objectFit: "cover" }} /><div style={{ padding: 16 }}><b>🌅 Green Trafic • Ocean Road</b><p style={{ color: "#777", fontSize: 13 }}>Ocean view • Sunset tour</p><b style={{ color: "#7A2E8A" }}>250 MAD</b></div></div>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "20px 20px 30px" }}>
        <h2 style={{ fontSize: 26, margin: "0 0 12px" }}>Meet Your Drivers 👨‍✈️</h2>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {DRIVERS.map(d => (
            <div key={d.name} style={{ flex: 1, minWidth: 220, background: "white", padding: 18, borderRadius: 20 }}>
              <div style={{ width: 54, height: 54, background: "linear-gradient(135deg,#FFD166,#FF6B6B)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>👨‍✈️</div>
              <b style={{ display: "block", marginTop: 10 }}>{d.name} ⭐ {d.rating}</b>
              <p style={{ color: "#777", fontSize: 13, margin: "4px 0" }}>{d.role}<br />🚐 {d.car}</p>
              <button onClick={() => { setDriver(d.name); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ width: "100%", padding: 11, borderRadius: 12, border: 0, background: "#0A1F1D", color: "white", fontWeight: 800, cursor: "pointer" }}>Book with {d.name.split(" ")[0]} →</button>
            </div>
          ))}
        </div>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 68, height: 68, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
