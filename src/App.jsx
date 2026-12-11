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

function LogoVideo({ size = 120 }) {
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size} viewBox="0 0 220 220" fill="none" style={{ display: "block", margin: "0 auto" }}>
        <defs>
          <linearGradient id="gMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB627" />
            <stop offset="35%" stopColor="#FF6B35" />
            <stop offset="60%" stopColor="#00C2A8" />
            <stop offset="100%" stopColor="#0A0F1E" />
          </linearGradient>
        </defs>
        <path d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gMain)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 165 55 A 80 80 0 1 0 168 165" stroke="#0A0F1E" strokeWidth="2" fill="none" opacity="0.2" />
        <path d="M 120 85 Q 150 75 175 90" stroke="#0A0F1E" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M 115 95 Q 150 85 180 100" stroke="#0A0F1E" strokeWidth="1" fill="none" opacity="0.3" />
        <path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" />
        <circle cx="165" cy="132" r="7" fill="white" />
      </svg>
      <div style={{ fontSize: 24, fontWeight: 900, color: "#1A1A1A", letterSpacing: 3, lineHeight: 1, marginTop: -8 }}>GO TRANSFER</div>
    </div>
  );
}

const ANIM = `
@keyframes drawG {
  0% { stroke-dashoffset: 700; opacity: 0; }
  10% { opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 1; }
}
@keyframes pinDrop {
  0% { opacity: 0; transform: translateY(-40px) scale(0.5); }
  60% { opacity: 1; transform: translateY(5px) scale(1.1); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes waveLeft {
  0% { transform: translateX(-100%); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
}
@keyframes waveRight {
  0% { transform: translateX(100%); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
}
@keyframes textUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes sparkle {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.drawG { stroke-dasharray: 700; animation: drawG 1.5s ease forwards; }
.pinDrop { animation: pinDrop 0.6s ease forwards; }
.textUp { animation: textUp 0.8s ease forwards; }
.fadeIn { animation: fadeIn 0.5s ease; }
`;

export default function App() {
  const [splash, setSplash] = useState(true);
  const [step, setStep] = useState(0);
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
  const [mapMode, setMapMode] = useState("live");

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 200);
    const t2 = setTimeout(() => setStep(2), 1600);
    const t3 = setTimeout(() => setStep(3), 2400);
    const t4 = setTimeout(() => setSplash(false), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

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
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hello GoTransfer! " + pickup + " -> " + dropoff + " - " + price + " MAD - " + name);

  async function handleBook(e) {
    e.preventDefault();
    await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date: date, travel_time: time, passengers: Number(passengers), name, phone, price, status: "Pending", driver: "Any Driver", payment_method: payment }]);
    setDone(true);
  }

  if (splash) {
    return (
      <div style={{ minHeight: "100vh", background: "#F5F0E8", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <style>{ANIM}</style>
        <div style={{ position: "absolute", top: "15%", left: "12%", fontSize: 18, animation: "sparkle 1s infinite" }}>✨</div>
        <div style={{ position: "absolute", top: "70%", right: "10%", fontSize: 16, animation: "sparkle 1.2s infinite" }}>✨</div>
        <div style={{ position: "absolute", top: "25%", right: "15%", fontSize: 14, animation: "sparkle 0.8s infinite" }}>✨</div>
        {step >= 3 && (
          <>
            <div style={{ position: "absolute", left: 0, top: "55%", width: "60%", height: 60, background: "linear-gradient(90deg,transparent,#00C2A8)", borderRadius: "0 100px 100px 0", opacity: 0.25, animation: "waveLeft 0.8s ease forwards" }}></div>
            <div style={{ position: "absolute", right: 0, top: "62%", width: "60%", height: 60, background: "linear-gradient(270deg,transparent,#FFB627)", borderRadius: "100px 0 0 100px", opacity: 0.25, animation: "waveRight 0.8s ease forwards" }}></div>
          </>
        )}
        <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          {step >= 1 && (
            <svg width="240" height="240" viewBox="0 0 220 220" fill="none" style={{ display: "block", margin: "0 auto" }}>
              <defs>
                <linearGradient id="gVideo" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFB627" />
                  <stop offset="35%" stopColor="#FF6B35" />
                  <stop offset="60%" stopColor="#00C2A8" />
                  <stop offset="100%" stopColor="#0A0F1E" />
                </linearGradient>
              </defs>
              <path className="drawG" d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gVideo)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 165 55 A 80 80 0 1 0 168 165" stroke="#0A0F1E" strokeWidth="2" fill="none" opacity="0.2" />
              <path d="M 120 85 Q 150 75 175 90" stroke="#0A0F1E" strokeWidth="1.5" fill="none" opacity="0.4" />
              <path d="M 115 95 Q 150 85 180 100" stroke="#0A0F1E" strokeWidth="1" fill="none" opacity="0.3" />
              {step >= 2 && (
                <g className="pinDrop">
                  <path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" />
                  <circle cx="165" cy="132" r="7" fill="white" />
                </g>
              )}
            </svg>
          )}
          {step >= 3 && (
            <div className="textUp" style={{ marginTop: -10 }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#1A1A1A", letterSpacing: 4, lineHeight: 1 }}>GO TRANSFER</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, color: DARK }}>
        <div style={{ background: CARD, padding: 28, borderRadius: 28, textAlign: "center", maxWidth: 420, width: "100%", boxShadow: "0 10px 30px rgba(255,107,53,0.15)" }}>
          <LogoVideo size={120} />
          <div style={{ fontSize: 50 }}>✅</div><h2>Réservé! {name}</h2><p style={{ color: "#666" }}>{pickup} → {dropoff} • {price} MAD</p>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900 }}>💬 Confirmer WhatsApp</a>
          <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Réserver un autre →</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", position: "relative" }}>
      <style>{ANIM}</style>
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,15,30,0.4)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div style={{ width: 330, maxWidth: "88vw", height: "100%", background: "white", padding: 20, overflowY: "auto", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid #F5E6D0" }}>
              <div style={{ width: 60, height: 60, background: "#FFF8EC", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><LogoVideo size={60} /></div>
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

      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: "62vh", zIndex: 0 }}>
        <div style={{ width: "100%", height: "100%", filter: "sepia(0.18) saturate(1.35) hue-rotate(-8deg) contrast(1.05) brightness(0.95)" }}>
          <iframe title="GoTransfer Map" style={{ width: "100%", height: "100%", border: 0, display: "block" }} loading="lazy" src={mapMode === "live" ? "https://www.google.com/maps?q=" + encodeURIComponent(dropoff + ", Agadir, Morocco") + "&z=13&output=embed" : "https://www.google.com/maps?saddr=" + encodeURIComponent(pickup + ", Agadir") + "&daddr=" + encodeURIComponent(dropoff + ", Agadir") + "&output=embed"} />
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(180deg,transparent,#FFF8EC)" }}></div>
      </div>

      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 10, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 520, margin: "0 auto" }}>
        <button onClick={() => setMenuOpen(true)} style={{ width: 44, height: 44, background: "rgba(10,15,30,0.85)", borderRadius: 14, border: 0, color: "white", fontSize: 22, cursor: "pointer" }}>☰</button>
        <div style={{ background: "rgba(255,255,255,0.95)", padding: "8px 12px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>🟢 Online</div>
      </div>

      <div onClick={() => setMapMode(mapMode === "live" ? "route" : "live")} style={{ position: "fixed", top: 72, left: "50%", transform: "translateX(-50%)", zIndex: 10, width: "100%", maxWidth: 480, padding: "0 20px", boxSizing: "border-box", cursor: "pointer" }}>
        <div style={{ background: "rgba(10,15,30,0.9)", color: "white", padding: "12px 16px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: "#AAA" }}>Pickup point</div>
            <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{pickup}, Morocco</div>
          </div>
          <div style={{ fontSize: 20 }}>›</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <div style={{ width: 36, height: 36, background: "white", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>🧍</div>
        </div>
      </div>

      <div className="fadeIn" style={{ position: "relative", zIndex: 5, marginTop: "58vh", background: BG, borderRadius: "28px 28px 0 0", padding: "12px 20px 20px", maxWidth: 520, marginLeft: "auto", marginRight: "auto", boxShadow: "0 -10px 30px rgba(0,0,0,0.2)" }}>
        <div style={{ width: 50, height: 5, borderRadius: 10, background: "#DDD", margin: "0 auto 14px" }}></div>

        <div style={{ background: DARK, color: "white", padding: "16px 16px", borderRadius: 20, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 32 }}>🚗</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.1 }}>Where to & for</div>
              <div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.1 }}>how much?</div>
            </div>
          </div>
          <div style={{ fontSize: 28 }}>→</div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1.3, background: CARD, padding: 14, borderRadius: 18, border: "1px solid #F5E6D0" }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Share your ride</div>
            <div style={{ fontSize: 32, textAlign: "center", marginTop: 10 }}>🚗👥</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ background: CARD, padding: 12, borderRadius: 18, border: "1px solid #F5E6D0", flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Request a car</div>
              <div style={{ fontSize: 28, textAlign: "right" }}>🚙</div>
            </div>
            <div style={{ background: CARD, padding: 12, borderRadius: 18, border: "1px solid #F5E6D0", flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Send parcel</div>
              <div style={{ fontSize: 28, textAlign: "right" }}>📦</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 14, background: "white", padding: 4, borderRadius: 20, border: "1px solid #F5E6D0", width: "fit-content" }}>
          <button type="button" onClick={() => setMapMode("live")} style={{ padding: "6px 14px", borderRadius: 16, border: 0, background: mapMode === "live" ? DARK : "transparent", color: mapMode === "live" ? "white" : DARK, fontSize: 12, fontWeight: 800, cursor: "pointer" }}>Live Map</button>
          <button type="button" onClick={() => setMapMode("route")} style={{ padding: "6px 14px", borderRadius: 16, border: 0, background: mapMode === "route" ? TEAL : "transparent", color: mapMode === "route" ? "white" : DARK, fontSize: 12, fontWeight: 800, cursor: "pointer" }}>Route</button>
        </div>

        <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 24, padding: 18, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 22 }}>Your Transfer</h2>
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
            <div style={{ color: "#666", fontSize: 13, marginTop: 8 }}>Private sedan • Approx. 35 min • Free cancellation • Driver Ayoub • 4.98 ⭐</div>
            {payment === "Virement 15%" && <div style={{ marginTop: 10, fontSize: 12, background: "white", color: DARK, padding: 10, borderRadius: 12, border: "1px solid #F5E6D0" }}>RIB: {RIB}<br />Pay {deposit} MAD now, rest on arrival</div>}
            <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 22, cursor: "pointer", boxShadow: "0 8px 20px rgba(255,107,53,0.35)" }}>Book Now</button>
            <div style={{ textAlign: "center", fontSize: 12, color: "#888", margin: "10px 0 4px" }}>Secure payment • 24/7 support</div>
          </div>
        </form>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
          <div style={{ background: DARK, padding: 6, borderRadius: 30, display: "flex", gap: 4 }}>
            <button type="button" style={{ padding: "10px 20px", borderRadius: 24, border: 0, background: "#3A4A6B", color: "white", fontWeight: 800 }}>🔀 Ride</button>
            <button type="button" style={{ padding: "10px 20px", borderRadius: 24, border: 0, background: "transparent", color: "white", fontWeight: 800 }}>📋 My orders</button>
          </div>
        </div>
      </div>

      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 20, right: 20, width: 56, height: 56, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
