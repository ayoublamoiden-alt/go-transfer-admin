import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const CAR_IMG = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop";
const ANIM = "@keyframes float{0%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-12px) rotate(4deg)}100%{transform:translateY(0) rotate(-4deg)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} .float{animation:float 3s ease-in-out infinite} .float2{animation:float 4s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .grad-bg{background:linear-gradient(120deg,#0A1F1D,#1E5B4A,#7A2E8A,#FF6B6B,#E0AD59,#0A1F1D);background-size:300% 300%;animation:grad 9s ease infinite}";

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
  const [driver, setDriver] = useState("Any Driver - Fastest Available");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const price = vehicle === "VIP Van" ? 250 : vehicle === "Luxury SUV" ? 200 : 150;

  const [dName, setDName] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dCity, setDCity] = useState("Agadir");
  const [dCar, setDCar] = useState("");
  const [dExp, setDExp] = useState("2+ years");
  const [dDone, setDDone] = useState(false);
  const [dLoading, setDLoading] = useState(false);

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date, travel_time, passengers: Number(passengers), luggage: Number(luggage), name, phone, email: email || null, price, status: "Pending", driver: driver }]);
    setLoading(false);
    if (res.error) setError(res.error.message);
    else setDone(true);
  }

  async function handleJoinDriver(e) {
    e.preventDefault();
    setDLoading(true);
    const msg = "Hi! I want to join GO TRANSFER as driver. Name: " + dName + " - Phone: " + dPhone + " - City: " + dCity + " - Car: " + dCar + " - Experience: " + dExp;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
    setDLoading(false);
    setDDone(true);
  }

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi GO TRANSFER! I want to book from " + pickup + " to " + dropoff + " with driver: " + driver);

  if (done) return (
    <div className="grad-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 500, width: "100%", padding: 34, borderRadius: 28, textAlign: "center" }}>
        <img src={CAR_IMG} alt="car" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 18 }} />
        <h1 style={{ margin: "14px 0 6px" }}>Booked! ✅</h1>
        <p style={{ color: "#666" }}>Thank you <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time}<br />Driver: <b>{driver}</b></p>
        <div style={{ background: "linear-gradient(90deg,#FFE8A3,#FFD1DC)", padding: 16, borderRadius: 16, fontSize: 26, fontWeight: 900 }}>{price} MAD • {vehicle}</div>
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
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>No waiting. No meter. Your private driver is waiting for you with your name.</p>
            <div style={{ marginTop: 20, maxWidth: 440, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.3)", border: "3px solid rgba(255,255,255,0.5)" }}>
              <img src={CAR_IMG} alt="premium car" style={{ width: "100%", height: 210, objectFit: "cover", display: "block" }} />
              <div style={{ background: "white", color: "#111", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><b>Premium Fleet</b><div style={{ fontSize: 12, color: "#888" }}>Clean • AC • WiFi • Water • Child Seat</div></div>
                <span style={{ background: "#E6F7EE", color: "#0A7A4A", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>● AVAILABLE</span>
              </div>
            </div>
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
            <label style={label}>🚘 CHOOSE YOUR VEHICLE</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              {["Premium Sedan", "Luxury SUV", "VIP Van"].map(v => (
                <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: "10px 6px", borderRadius: 14, border: vehicle === v ? "2px solid #7A2E8A" : "1px solid #E8E8E8", background: vehicle === v ? "linear-gradient(135deg,#FFE8A3,#FFD1DC)" : "white", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  <img src={CAR_IMG} alt={v} style={{ width: "100%", height: 52, objectFit: "cover", borderRadius: 8 }} />
                  <div style={{ marginTop: 5 }}>{v === "Premium Sedan" ? "🚗 Sedan" : v === "Luxury SUV" ? "🚙 SUV" : "🚐 Van"}</div>
                  <div style={{ fontSize: 10, color: "#888" }}>{v === "Premium Sedan" ? "150 MAD" : v === "Luxury SUV" ? "200 MAD" : "250 MAD"}</div>
                </button>
              ))}
            </div>
            <label style={label}>👨‍✈️ CHOOSE YOUR DRIVER</label>
            <select value={driver} onChange={e => setDriver(e.target.value)} style={input}>
              <option>Any Driver - Fastest Available</option>
              <option>Ayoub Lamoiden</option>
              <option>Youssef El Idrissi</option>
              <option>Karim Benali</option>
            </select>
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
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "22px 20px 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 20, borderRadius: 20 }}><img src={CAR_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12 }} /><b style={{ display: "block", marginTop: 10 }}>Premium Sedan • 150 MAD</b><p style={{ color: "#777", fontSize: 13 }}>3 passengers • 2 luggage • AC + WiFi</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 20, borderRadius: 20 }}><img src={CAR_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12, filter: "hue-rotate(40deg)" }} /><b style={{ display: "block", marginTop: 10 }}>Luxury SUV • 200 MAD</b><p style={{ color: "#777", fontSize: 13 }}>5 passengers • 4 luggage • VIP Comfort</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "white", padding: 20, borderRadius: 20 }}><img src={CAR_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12, filter: "hue-rotate(120deg)" }} /><b style={{ display: "block", marginTop: 10 }}>VIP Van • 250 MAD</b><p style={{ color: "#777", fontSize: 13 }}>7 passengers • 7 luggage • Family & Groups</p></div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 20px 34px" }}>
        <div style={{ background: "#0A1F1D", borderRadius: 28, padding: 28, display: "flex", gap: 28, flexWrap: "wrap", color: "white", overflow: "hidden" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <span style={{ background: "#FFD166", color: "#111", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 900 }}>🚀 JOIN OUR TEAM</span>
            <h2 style={{ fontSize: 32, lineHeight: 1.1, margin: "16px 0 10px" }}>Are you a driver?<br /><span style={{ color: "#FFD166" }}>Earn with us.</span></h2>
            <p style={{ color: "#B8CBC5", lineHeight: 1.6, fontSize: 15 }}>Join GO TRANSFER and get daily bookings from tourists in Agadir, Marrakech, Taghazout & Essaouira. No commission on your first month!</p>
            <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>💰 <b>Up to 800 MAD / day</b></div>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>📅 <b>Flexible Schedule</b></div>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>⚡ <b>Weekly Payment</b></div>
            </div>
            <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 48, height: 48, background: "#FFD166", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👨‍✈️</div>
              <div><b>Already 12 drivers joined</b><div style={{ fontSize: 12, color: "#B8CBC5" }}>⭐ 4.9 average driver rating</div></div>
            </div>
          </div>
          <form onSubmit={handleJoinDriver} style={{ flex: 1, minWidth: 300, background: "white", color: "#111", borderRadius: 22, padding: 24 }}>
            {dDone ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div className="float" style={{ fontSize: 58 }}>🎉</div>
                <h3 style={{ margin: "10px 0 6px" }}>Welcome aboard, {dName}!</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6 }}>We opened WhatsApp for you. Send the message and we will contact you in less than 2 hours to activate your account.</p>
                <button type="button" onClick={() => setDDone(false)} style={{ marginTop: 10, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Add another driver →</button>
              </div>
            ) : (
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 20 }}>Join as a Driver 🚖</h3>
                <p style={{ margin: "0 0 14px", color: "#888", fontSize: 13 }}>Fill this form, we will contact you on WhatsApp</p>
                <label style={label}>👤 FULL NAME</label>
                <input style={input} value={dName} onChange={e => setDName(e.target.value)} placeholder="Your full name" required />
                <label style={label}>📱 WHATSAPP NUMBER</label>
                <input style={input} value={dPhone} onChange={e => setDPhone(e.target.value)} placeholder="+212 6 XX XX XX XX" required />
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1 }}><label style={label}>📍 YOUR CITY</label><select value={dCity} onChange={e => setDCity(e.target.value)} style={input}><option>Agadir</option><option>Marrakech</option><option>Taghazout</option><option>Essaouira</option><option>Casablanca</option></select></div>
                  <div style={{ flex: 1 }}><label style={label}>⭐ EXPERIENCE</label><select value={dExp} onChange={e => setDExp(e.target.value)} style={input}><option>Less than 1 year</option><option>2+ years</option><option>5+ years</option><option>10+ years</option></select></div>
                </div>
                <label style={label}>🚗 YOUR CAR MODEL</label>
                <input style={input} value={dCar} onChange={e => setDCar(e.target.value)} placeholder="Ex: Renault Trafic 2022, Dacia Logan..." required />
                <button style={{ width: "100%", background: "#25D366", color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 15, cursor: "pointer" }} disabled={dLoading}>{dLoading ? "Sending..." : "Join Now on WhatsApp → 💬"}</button>
                <p style={{ textAlign: "center", color: "#888", fontSize: 11, margin: "10px 0 0" }}>100% Free to join • No hidden fees</p>
              </div>
            )}
          </form>
        </div>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 68, height: 68, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
