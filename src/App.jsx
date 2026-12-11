import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const RIB = "230 411 3615904211014000 95";
const BG = "#FFF8EC";
const CARD = "#FFFFFF";
const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";
const GRAD_TEXT = "linear-gradient(90deg,#FF6B35,#FFB627,#00C2A8)";

// اللوغو G مرسوم بالكود - كيبان ديما
function Logo({ size = 140 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", margin: "0 auto", background: "#FFF8EC", borderRadius: 32 }}>
      <defs>
        <linearGradient id="gGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="35%" stopColor="#FFB627" />
          <stop offset="60%" stopColor="#00C2A8" />
          <stop offset="100%" stopColor="#0A0F1E" />
        </linearGradient>
      </defs>
      <path d="M 150 55 A 72 72 0 1 0 152 145 L 152 102 L 108 102" fill="none" stroke="url(#gGrad)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 150 55 A 72 72 0 1 0 152 145 L 152 102 L 108 102" fill="none" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      <circle cx="152" cy="102" r="16" fill="#00C2A8" />
      <circle cx="152" cy="102" r="7" fill="white" />
      <circle cx="152" cy="102" r="3" fill="#0A0F1E" />
    </svg>
  );
}

const ANIM = `
@keyframes sunsetSky {
  0% { background: linear-gradient(180deg,#FFD88A,#FFB627); }
  50% { background: linear-gradient(180deg,#FF8A3D,#FF6B35); }
  100% { background: linear-gradient(180deg,#FF6B35,#7A3A8A,#0A0F1E); }
}
@keyframes sunDown {
  0% { transform: translateY(-60px); opacity: 1; }
  100% { transform: translateY(90px); opacity: 0.6; }
}
@keyframes logoUp {
  0% { opacity: 0; transform: scale(0.7) translateY(30px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.logoUp { animation: logoUp 0.8s ease 1.2s forwards; opacity: 0; }
.fadeIn { animation: fadeIn 0.5s ease; }
`;

export default function App() {
  const [splash, setSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickup, setPickup] = useState("Agadir Airport");
  const [dropoff, setDropoff] = useState("Taghazout");
  const [date, setDate] = useState("2026-12-11");
  const [time, setTime] = useState("15:30");
  const [passengers, setPassengers] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("Standard");
  const [payment, setPayment] = useState("Pay on Arrival");
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setSplash(false), 3000); return () => clearTimeout(t); }, []);
  function getPrice() {
    const map = { "Agadir Airport->Agadir": 219, "Agadir Airport->Aourir": 249, "Agadir Airport->Taghazout": 299, "Agadir Airport->Tamraght": 299, "Agadir Airport->Marrakech": 680, "Agadir Airport->Essaouira": 480 };
    let b = map[pickup + "->" + dropoff] || 299;
    if (vehicle === "Family") b = Math.round(b * 1.33);
    if (vehicle === "VIP") b = Math.round(b * 1.67);
    return b;
  }
  const price = getPrice();
  const deposit = Math.round(price * 0.15);
  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #F5E6D0", background: "#FFFBF5", color: DARK, margin: "6px 0 12px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(`Hello GoTransfer! ${pickup} -> ${dropoff} - ${price} MAD - ${name}`);
  async function handleBook(e) { e.preventDefault(); await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date: date, travel_time: time, passengers: Number(passengers), name, phone, price, status: "Pending", driver: "Any Driver", payment_method: payment }]); setDone(true); }

  if (splash) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", animation: "sunsetSky 3s ease forwards" }}>
      <style>{ANIM}</style>
      <div style={{ position: "absolute", top: "16%", width: 110, height: 110, borderRadius: "50%", background: "radial-gradient(circle,#FFD88A,#FF8A3D)", boxShadow: "0 0 60px #FFD88A", animation: "sunDown 3s ease forwards" }}></div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "28%", background: "linear-gradient(180deg,#00C2A8,#0A0F1E)", opacity: 0.9 }}></div>
      <div style={{ position: "absolute", bottom: "22%", left: "8%", fontSize: 56 }}>🌴</div>
      <div style={{ position: "absolute", bottom: "22%", right: "8%", fontSize: 56 }}>🌴</div>
      <div className="logoUp" style={{ position: "relative", zIndex: 2, textAlign: "center", background: "rgba(255,248,236,0.95)", padding: 22, borderRadius: 36, boxShadow: "0 20px 50px rgba(0,0,0,0.25)" }}>
        <Logo size={170} />
        <div style={{ fontSize: 38, fontWeight: 900, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginTop: 8 }}>GoTransfer</div>
        <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 10 }}><div style={{ width: 28, height: 5, borderRadius: 10, background: "#FF6B35" }}></div><div style={{ width: 28, height: 5, borderRadius: 10, background: "#FFB627" }}></div><div style={{ width: 28, height: 5, borderRadius: 10, background: "#00C2A8" }}></div><div style={{ width: 28, height: 5, borderRadius: 10, background: "#0A0F1E" }}></div></div>
      </div>
    </div>
  );

  if (done) return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, color: DARK }}>
      <div style={{ background: CARD, padding: 28, borderRadius: 28, textAlign: "center", maxWidth: 420, width: "100%", boxShadow: "0 10px 30px rgba(255,107,53,0.15)" }}>
        <Logo size={110} />
        <div style={{ fontSize: 60 }}>✅</div><h2>Réservé! {name}</h2><p style={{ color: "#666" }}>{pickup} → {dropoff} • {price} MAD</p>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900 }}>💬 Confirmer WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Réserver un autre →</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh" }}>
      <style>{ANIM}</style>
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,15,30,0.4)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div style={{ width: 330, maxWidth: "88vw", height: "100%", background: "white", padding: 20, overflowY: "auto", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid #F5E6D0" }}>
              <Logo size={52} />
              <div><div style={{ fontSize: 18, fontWeight: 800 }}>Ayoub</div><div style={{ fontSize: 13, color: GOLD }}>⭐⭐⭐⭐⭐ 5.0 (10)</div></div><span style={{ marginLeft: "auto", fontSize: 20, color: "#888" }}>›</span>
            </div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column" }}>
              {[["🚗","City rides"],["🕐","Order history"],["📦","Couriers"],["🌍","City to City"],["🔖","Saved places"],["🚛","Freight"],["🔔","Notifications"],["🛡️","Safety"],["⚙️","Settings"],["💬","Support"]].map(([i,l]) => (
                <button key={l} onClick={() => setMenuOpen(false)} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer" }}>{i} {l}</button>
              ))}
            </div>
            <div style={{ marginTop: "auto", paddingTop: 16 }}><button style={{ width: "100%", padding: 16, borderRadius: 16, border: 0, background: GRAD, color: "white", fontWeight: 900, fontSize: 18, cursor: "pointer" }}>Driver mode</button><div style={{ display: "flex", justifyContent: "space-around", marginTop: 20, fontSize: 28 }}><span>🎵</span><span>💬</span><span style={{ fontWeight: 900 }}>f</span><span>📸</span></div></div>
          </div>
        </div>
      )}
      <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 520, margin: "0 auto" }}>
        <button onClick={() => setMenuOpen(true)} style={{ width: 44, height: 44, background: CARD, borderRadius: 14, border: "1px solid #F5E6D0", color: DARK, fontSize: 22, cursor: "pointer", boxShadow: "0 2px 10px rgba(255,107,53,0.1)" }}>☰</button>
        <div style={{ background: CARD, padding: "8px 12px", borderRadius: 20, fontSize: 12, fontWeight: 800, border: "1px solid #F5E6D0" }}>🟢 Online</div>
      </div>
      <div className="fadeIn" style={{ maxWidth: 520, margin: "0 auto", padding: "0 20px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <Logo size={140} />
          <div style={{ fontSize: 34, fontWeight: 900, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginTop: 10, lineHeight: 1 }}>GoTransfer</div>
          <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 10 }}><div style={{ width: 32, height: 5, borderRadius: 10, background: "#FF6B35" }}></div><div style={{ width: 32, height: 5, borderRadius: 10, background: "#FFB627" }}></div><div style={{ width: 32, height: 5, borderRadius: 10, background: "#00C2A8" }}></div><div style={{ width: 32, height: 5, borderRadius: 10, background: "#0A0F1E" }}></div></div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 18, color: DARK }}>📍 Live Map - Where is your driver?</h3>
          <div style={{ borderRadius: 20, overflow: "hidden", border: "2px solid white", boxShadow: "0 8px 24px rgba(255,107,53,0.15)" }}>
            <iframe title="map" style={{ width: "100%", height: 280, border: 0, display: "block" }} src={`https://www.google.com/maps?q=${encodeURIComponent(dropoff + ", Agadir, Morocco")}&output=embed`} />
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <div style={{ flex: 1, background: CARD, padding: 12, borderRadius: 14, textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}><div style={{ fontSize: 11, color: "#888" }}>🚗 Driver</div><b style={{ fontSize: 13 }}>Ayoub • 8 min</b></div>
            <div style={{ flex: 1, background: CARD, padding: 12, borderRadius: 14, textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}><div style={{ fontSize: 11, color: "#888" }}>📍 To</div><b style={{ fontSize: 13 }}>{dropoff}</b></div>
            <div style={{ flex: 1, background: CARD, padding: 12, borderRadius: 14, textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}><div style={{ fontSize: 11, color: "#888" }}>⭐ Rating</div><b style={{ fontSize: 13 }}>4.98 ⭐</b></div>
          </div>
        </div>
        <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 28, padding: 22, boxShadow: "0 10px 30px rgba(255,107,53,0.12)" }}>
          <h2 style={{ margin: "0 0 16px", fontSize: 26, color: DARK }}>Your Transfer</h2>
          <div style={{ background: "#FFFBF5", borderRadius: 16, padding: "16px 16px 16px 56px", position: "relative", marginBottom: 10, border: "1px solid #F5E6D0" }}>
            <div style={{ position: "absolute", left: 16, top: 18, fontSize: 26 }}>📍</div>
            <div style={{ fontSize: 12, color: GOLD, fontWeight: 800 }}>From:</div>
            <select value={pickup} onChange={e => setPickup(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 20, fontWeight: 800, outline: "none", width: "100%" }}>
              <option>Agadir Airport</option><option>Agadir</option><option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Marrakech</option><option>Essaouira</option>
            </select>
            <div style={{ position: "absolute", right: 14, top: 22, color: "#888", fontSize: 20 }}>›</div>
          </div>
          <div style={{ background: "#FFFBF5", borderRadius: 16, padding: "16px 16px 16px 56px", position: "relative", marginBottom: 14, border: "1px solid #F5E6D0" }}>
            <div style={{ position: "absolute", left: 16, top: 18, fontSize: 26 }}>📍</div>
            <div style={{ fontSize: 12, color: TEAL, fontWeight: 800 }}>To:</div>
            <select value={dropoff} onChange={e => setDropoff(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 20, fontWeight: 800, outline: "none", width: "100%" }}>
              <option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Agadir</option><option>Marrakech</option><option>Essaouira</option><option>Casablanca</option>
            </select>
            <div style={{ position: "absolute", right: 14, top: 22, color: "#888", fontSize: 20 }}>›</div>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <div style={{ flex: 1, background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>📅 <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none", width: "100%" }} /></div>
            <div style={{ background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>🕐 <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none" }} /></div>
            <div style={{ background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>👤 <select value={passengers} onChange={e => setPassengers(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none" }}><option value={1}>1</option><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option><option value={8}>8</option></select> Passengers</div>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {["Standard", "Family", "VIP"].map(v => (
              <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: 11, borderRadius: 12, border: vehicle === v ? "2px solid " + GOLD : "1px solid #F5E6D0", background: vehicle === v ? GRAD : "#FFFBF5", color: vehicle === v ? "white" : DARK, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>{v}</button>
            ))}
          </div>
          <input placeholder="👤 Nom complet" value={name} onChange={e => setName(e.target.value)} style={input} required />
          <input placeholder="📱 WhatsApp +212..." value={phone} onChange={e => setPhone(e.target.value)} style={input} required />
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Pay on Arrival" ? "2px solid " + TEAL : "1px solid #F5E6D0", background: payment === "Pay on Arrival" ? "#E6F7F3" : "#FFFBF5", color: DARK, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>💵 Pay on Arrival</button>
            <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Virement 15%" ? "2px solid " + GOLD : "1px solid #F5E6D0", background: payment === "Virement 15%" ? "#FFF4E6" : "#FFFBF5", color: DARK, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>🏦 Virement 15% - {deposit} MAD</button>
          </div>
          <div style={{ background: BG, padding: "18px 18px 10px", borderRadius: 20 }}>
            <div style={{ fontSize: 13, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 800 }}>Ride Price</div>
            <div style={{ fontSize: 62, fontWeight: 900, lineHeight: 1, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{price} MAD</div>
            <div style={{ color: "#666", fontSize: 13, marginTop: 8 }}>Private sedan • Approx. 35 min • Free cancellation</div>
            {payment === "Virement 15%" && <div style={{ marginTop: 10, fontSize: 12, background: "white", color: DARK, padding: 10, borderRadius: 12, border: "1px solid #F5E6D0" }}>RIB: {RIB}<br />Pay {deposit} MAD now, rest on arrival</div>}
            <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 22, cursor: "pointer", boxShadow: "0 8px 20px rgba(255,107,53,0.35)" }}>Book Now</button>
            <div style={{ textAlign: "center", fontSize: 12, color: "#888", margin: "10px 0 4px" }}>Secure payment • 24/7 support</div>
          </div>
        </form>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 20, right: 20, width: 62, height: 62, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
