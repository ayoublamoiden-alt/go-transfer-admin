import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const CAR_IMG = "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop";
const VAN_IMG = "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=500&fit=crop";
const ANIM = "@keyframes float{0%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-12px) rotate(4deg)}100%{transform:translateY(0) rotate(-4deg)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} @keyframes shine{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}} .float{animation:float 3s ease-in-out infinite} .float2{animation:float 4s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .mercedes-bg{background:linear-gradient(120deg,#000000,#1A1A1A,#3A3A3A,#C0C0C0,#1A1A1A,#000000);background-size:300% 300%;animation:grad 10s ease infinite}";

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
  const [vehicle, setVehicle] = useState("Mercedes V-Class");
  const [driver, setDriver] = useState("Any Driver - Fastest Available");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const price = vehicle === "Mercedes Sprinter VIP" ? 300 : vehicle === "Mercedes V-Class" ? 220 : 180;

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
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi GO TRANSFER! I want to book Mercedes from " + pickup + " to " + dropoff + " with driver: " + driver);

  if (done) return (
    <div className="mercedes-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 500, width: "100%", padding: 30, borderRadius: 28, textAlign: "center" }}>
        <img src={VAN_IMG} alt="Mercedes Van" style={{ width: "100%", height: 190, objectFit: "cover", borderRadius: 18 }} />
        <h1 style={{ margin: "14px 0 6px" }}>Booked! ✅</h1>
        <p style={{ color: "#666" }}>Thank you <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time}<br />Driver: <b>{driver}</b><br />Vehicle: <b>{vehicle}</b></p>
        <div style={{ background: "linear-gradient(90deg,#111,#444,#C0C0C0)", color: "white", padding: 16, borderRadius: 16, fontSize: 26, fontWeight: 900 }}>{price} MAD</div>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 16 }}>💬 Confirm on WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 14, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another →</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: "#0F0F0F", color: "#111" }}>
      <style>{ANIM}</style>
      <div className="mercedes-bg" style={{ padding: "16px 20px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 18, right: 60, fontSize: 42 }} className="float">✈️</div>
        <div style={{ position: "absolute", top: 130, left: 24, fontSize: 38 }} className="float2">🌴</div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <div style={{ color: "white", fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>GO<span style={{ color: "#C0C0C0" }}>TRANSFER</span> <span style={{ fontSize: 11, background: "linear-gradient(90deg,#C0C0C0,#fff)", color: "#111", padding: "4px 10px", borderRadius: 20, fontWeight: 900 }}>✦ MERCEDES-BENZ</span></div>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, background: "#25D366", color: "white", padding: "10px 16px", borderRadius: 30, textDecoration: "none", fontWeight: 900, fontSize: 13 }}>💬 +212 695 205 007</a>
        </div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "34px 0 52px", alignItems: "flex-start", position: "relative" }}>
          <div style={{ flex: 1, minWidth: 300, color: "white" }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", padding: "9px 15px", borderRadius: 30, fontSize: 12, fontWeight: 800 }}>✦ MERCEDES-BENZ • LUXURY TRANSFER IN MOROCCO</div>
            <h1 style={{ fontSize: 52, lineHeight: 1.02, margin: "18px 0 12px", fontWeight: 900, letterSpacing: -1 }}>Travel in<br /><span style={{ color: "#C0C0C0" }}>Mercedes</span><br />Luxury. <span className="float" style={{ display: "inline-block" }}>⭐</span></h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>Mercedes-Benz V-Class & Sprinter only. Leather seats, AC, WiFi, quiet ride. No ordinary taxis.</p>
            <div style={{ marginTop: 20, maxWidth: 460, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.5)", border: "2px solid #C0C0C0" }}>
              <img src={VAN_IMG} alt="Mercedes-Benz Van" style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} />
              <div style={{ background: "linear-gradient(90deg,#111,#333)", color: "white", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><b>Mercedes-Benz V-Class</b><div style={{ fontSize: 12, color: "#C0C0C0" }}>7 Seats • Leather • Panoramic Roof • WiFi</div></div>
                <span style={{ background: "#C0C0C0", color: "#111", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 900 }}>● AVAILABLE</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <span style={{ background: "rgba(255,255,255,0.15)", padding: "8px 12px", borderRadius: 20, fontSize: 12 }}>💎 Leather Seats</span>
              <span style={{ background: "rgba(255,255,255,0.15)", padding: "8px 12px", borderRadius: 20, fontSize: 12 }}>❄️ Climate Control</span>
              <span style={{ background: "rgba(255,255,255,0.15)", padding: "8px 12px", borderRadius: 20, fontSize: 12 }}>📶 Free WiFi</span>
            </div>
          </div>
          <form style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", width: "100%", maxWidth: 540, color: "#111" }} onSubmit={handleBook}>
            <h2 style={{ margin: 0, fontSize: 22 }}>Book your Mercedes 🎯</h2>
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
            <label style={label}>✦ CHOOSE YOUR MERCEDES</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              {["Mercedes E-Class", "Mercedes V-Class", "Mercedes Sprinter VIP"].map(v => (
                <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: "8px 6px", borderRadius: 14, border: vehicle === v ? "3px solid #111" : "1px solid #E8E8E8", background: vehicle === v ? "linear-gradient(135deg,#111,#555)" : "white", color: vehicle === v ? "white" : "#111", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  <img src={v === "Mercedes E-Class" ? CAR_IMG : VAN_IMG} alt={v} style={{ width: "100%", height: 52, objectFit: "cover", borderRadius: 8 }} />
                  <div style={{ marginTop: 5 }}>{v === "Mercedes E-Class" ? "✦ E-Class" : v === "Mercedes V-Class" ? "✦ V-Class" : "✦ Sprinter VIP"}</div>
                  <div style={{ fontSize: 10, opacity: 0.7 }}>{v === "Mercedes E-Class" ? "180 MAD" : v === "Mercedes V-Class" ? "220 MAD" : "300 MAD"}</div>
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
            <div style={{ background: "linear-gradient(90deg,#000,#333,#888)", color: "white", padding: "16px 18px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "4px 0 14px" }}>
              <div><div style={{ fontSize: 11, fontWeight: 800, color: "#C0C0C0" }}>TOTAL • FIXED PRICE • MERCEDES</div><div style={{ fontSize: 12 }}>{vehicle} • Driver: {driver.split(" ")[0]}</div></div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{price} MAD</div>
            </div>
            {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
            <button style={{ width: "100%", background: "linear-gradient(90deg,#111,#555)", color: "white", padding: 17, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer" }} disabled={loading}>{loading ? "Booking..." : "Book Mercedes Now → ✦"}</button>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#E6F7EE", color: "#0A7A4A", padding: 13, borderRadius: 14, textDecoration: "none", fontWeight: 800, marginTop: 10, fontSize: 13 }}>💬 Or Book Directly on WhatsApp</a>
          </form>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "24px 20px 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220, background: "linear-gradient(135deg,#111,#333)", color: "white", padding: 20, borderRadius: 20 }}><img src={CAR_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12 }} /><b style={{ display: "block", marginTop: 10 }}>✦ E-Class • 180 MAD</b><p style={{ color: "#C0C0C0", fontSize: 13 }}>3 passengers • Business • Leather</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "linear-gradient(135deg,#222,#555)", color: "white", padding: 20, borderRadius: 20 }}><img src={VAN_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12 }} /><b style={{ display: "block", marginTop: 10 }}>✦ V-Class • 220 MAD</b><p style={{ color: "#C0C0C0", fontSize: 13 }}>7 passengers • Family • Panoramic</p></div>
        <div style={{ flex: 1, minWidth: 220, background: "linear-gradient(135deg,#000,#444)", color: "white", padding: 20, borderRadius: 20 }}><img src={VAN_IMG} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12, filter: "brightness(1.2)" }} /><b style={{ display: "block", marginTop: 10 }}>✦ Sprinter VIP • 300 MAD</b><p style={{ color: "#C0C0C0", fontSize: 13 }}>8 passengers • VIP • Group Travel</p></div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 20px 34px" }}>
        <div style={{ background: "linear-gradient(135deg,#000,#222,#444)", border: "1px solid #555", borderRadius: 28, padding: 28, display: "flex", gap: 28, flexWrap: "wrap", color: "white" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <span style={{ background: "#C0C0C0", color: "#111", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 900 }}>🚀 JOIN OUR MERCEDES TEAM</span>
            <h2 style={{ fontSize: 32, lineHeight: 1.1, margin: "16px 0 10px" }}>Are you a driver?<br /><span style={{ color: "#C0C0C0" }}>Drive Mercedes with us.</span></h2>
            <p style={{ color: "#C0C0C0", lineHeight: 1.6, fontSize: 15 }}>Join GO TRANSFER Mercedes fleet. Daily bookings from tourists in Agadir, Marrakech, Taghazout & Essaouira.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>💰 <b>Up to 900 MAD / day</b></div>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>📅 <b>Flexible</b></div>
              <div style={{ background: "rgba(255,255,255,0.12)", padding: "10px 14px", borderRadius: 14, fontSize: 13 }}>⚡ <b>Weekly Payment</b></div>
            </div>
          </div>
          <form onSubmit={handleJoinDriver} style={{ flex: 1, minWidth: 300, background: "white", color: "#111", borderRadius: 22, padding: 24 }}>
            {dDone ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div className="float" style={{ fontSize: 58 }}>🎉</div>
                <h3>Welcome aboard, {dName}!</h3>
                <p style={{ color: "#666", fontSize: 14 }}>We opened WhatsApp for you. Send the message and we will contact you in less than 2 hours.</p>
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
                <input style={input} value={dCar} onChange={e => setDCar(e.target.value)} placeholder="Ex: Mercedes V-Class 2022..." required />
                <button style={{ width: "100%", background: "#111", color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 15, cursor: "pointer" }} disabled={dLoading}>{dLoading ? "Sending..." : "Join Mercedes Team → 💬"}</button>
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
