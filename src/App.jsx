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
        <defs><linearGradient id="gMain" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFB627" /><stop offset="35%" stopColor="#FF6B35" /><stop offset="60%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#0A0F1E" /></linearGradient></defs>
        <path d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gMain)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" />
        <circle cx="165" cy="132" r="7" fill="white" />
      </svg>
      <div style={{ fontSize: 24, fontWeight: 900, color: "#1A1A1A", letterSpacing: 3, lineHeight: 1, marginTop: -8 }}>GO TRANSFER</div>
    </div>
  );
}

const ANIM = `
@keyframes drawG { 0% { stroke-dashoffset: 700; opacity: 0; } 100% { stroke-dashoffset: 0; opacity: 1; } }
@keyframes pinDrop { 0% { opacity: 0; transform: translateY(-40px) scale(0.5); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes textUp { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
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
  const [tab, setTab] = useState("home");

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
      <div style={{ minHeight: "100vh", background: "#F5F0E8", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <style>{ANIM}</style>
        <div style={{ textAlign: "center" }}>
          {step >= 1 && <svg width="240" height="240" viewBox="0 0 220 220" fill="none" style={{ display: "block", margin: "0 auto" }}><defs><linearGradient id="gVideo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFB627" /><stop offset="35%" stopColor="#FF6B35" /><stop offset="60%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#0A0F1E" /></linearGradient></defs><path className="drawG" d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gVideo)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />{step >= 2 && <g className="pinDrop"><path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" /><circle cx="165" cy="132" r="7" fill="white" /></g>}</svg>}
          {step >= 3 && <div className="textUp" style={{ marginTop: -10 }}><div style={{ fontSize: 36, fontWeight: 900, color: "#1A1A1A", letterSpacing: 4 }}>GO TRANSFER</div></div>}
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, color: DARK }}>
        <div style={{ background: CARD, padding: 28, borderRadius: 28, textAlign: "center", maxWidth: 420, width: "100%" }}>
          <LogoVideo size={120} /><div style={{ fontSize: 50 }}>✅</div><h2>Réservé! {name}</h2><p>{pickup} → {dropoff} • {price} MAD</p>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900 }}>💬 Confirmer WhatsApp</a>
          <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Réserver un autre →</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", maxWidth: 520, margin: "0 auto", position: "relative", paddingBottom: 90 }}>
      <style>{ANIM}</style>
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,15,30,0.4)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div style={{ width: 330, maxWidth: "88vw", height: "100%", background: "white", padding: 20, overflowY: "auto", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid #F5E6D0" }}>
              <div style={{ width: 60, height: 60, background: "#FFF8EC", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><LogoVideo size={60} /></div>
              <div><div style={{ fontSize: 18, fontWeight: 800 }}>Ayoub</div><div style={{ fontSize: 13, color: GOLD }}>⭐⭐⭐⭐⭐ 5.0 (10)</div></div><span style={{ marginLeft: "auto", fontSize: 20, color: "#888" }}>›</span>
            </div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column" }}>
              {[["🚗","City rides"],["🕐","Order history"],["📦","Couriers"],["🌍","City to City"],["🔖","Saved places"],["🚛","Freight"],["🔔","Notifications"],["🛡️","Safety"],["⚙️","Settings"],["💬","Support"]].map(([i,l]) => (<button key={l} onClick={() => setMenuOpen(false)} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer" }}>{i} {l}</button>))}
            </div>
            <div style={{ marginTop: "auto", paddingTop: 16 }}><button style={{ width: "100%", padding: 16, borderRadius: 16, border: 0, background: GRAD, color: "white", fontWeight: 900, fontSize: 18 }}>Driver mode</button></div>
          </div>
        </div>
      )}

      <div style={{ position: "relative", width: "100%", overflow: "hidden", background: "#D8E8E0" }}>
        <div style={{ position: "relative", height: 210, width: "100%", overflow: "hidden" }}>
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80" alt="Agadir Sunset" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,15,30,0.15) 0%, rgba(255,107,53,0.15) 55%, rgba(255,248,236,1) 100%)" }}></div>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "12px 12px", display: "flex", gap: 8, alignItems: "center", zIndex: 10 }}>
            <button onClick={() => setMenuOpen(true)} style={{ width: 42, height: 42, background: "rgba(255,255,255,0.95)", borderRadius: 13, border: 0, color: DARK, fontSize: 20, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", flexShrink: 0 }}>☰</button>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.95)", padding: "11px 14px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
              <span style={{ fontSize: 16 }}>🔍</span><span style={{ fontSize: 13, fontWeight: 700, color: "#888" }}>Where to?</span><span style={{ marginLeft: "auto", fontSize: 11, background: "#E6F7F3", color: TEAL, padding: "4px 8px", borderRadius: 20, fontWeight: 800 }}>🟢 Online</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 16, bottom: 18, zIndex: 5, color: "white", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
            <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1 }}>Agadir Sunset 🌅</div>
            <div style={{ fontSize: 12, opacity: 0.95, marginTop: 4 }}>Taghazout • Tamraght • Airport • 8 min away</div>
          </div>
          <div style={{ position: "absolute", right: 16, bottom: 18, zIndex: 5, background: "rgba(255,255,255,0.95)", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, color: DARK }}>⭐ 4.98 • Ayoub</div>
        </div>

        <div style={{ position: "relative", height: 230, width: "100%", overflow: "hidden" }}>
          <div style={{ width: "100%", height: "100%", filter: "sepia(0.12) saturate(1.3) hue-rotate(-8deg)" }}>
            <iframe title="GoTransfer Map" style={{ width: "100%", height: "100%", border: 0, display: "block", marginTop: -46 }} loading="lazy" src={mapMode === "live" ? "https://www.google.com/maps?q=" + encodeURIComponent(dropoff + ", Agadir, Morocco") + "&z=13&output=embed" : "https://www.google.com/maps?saddr=" + encodeURIComponent(pickup + ", Agadir") + "&daddr=" + encodeURIComponent(dropoff + ", Agadir") + "&output=embed"} />
          </div>
          <div style={{ position: "absolute", left: 12, right: 12, bottom: 10, zIndex: 10, background: "white", borderRadius: 16, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "white", fontWeight: 900, flexShrink: 0 }}>A</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800 }}>Ayoub • Driver ⭐ 4.98</div>
              <div style={{ fontSize: 11, color: "#666", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>🚗 Dacia Logan • White • 8 min away • {dropoff}</div>
            </div>
            <div style={{ width: 38, height: 38, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>💬</div>
          </div>
        </div>
      </div>

      <div className="fadeIn" style={{ position: "relative", zIndex: 5, marginTop: -22, background: BG, borderRadius: "28px 28px 0 0", padding: "12px 18px 20px", boxShadow: "0 -10px 30px rgba(0,0,0,0.12)" }}>
        <div style={{ width: 50, height: 5, borderRadius: 10, background: "#DDD", margin: "0 auto 12px" }}></div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 12, scrollbarWidth: "none" }}>
          {[["✈️","Agadir Airport","Agadir Airport"],["🏖️","Taghazout","Taghazout"],["🌴","Tamraght","Tamraght"],["🕌","Marrakech","Marrakech"],["🌊","Essaouira","Essaouira"]].map(([e,l,v]) => (
            <button key={l} type="button" onClick={() => setDropoff(v)} style={{ whiteSpace: "nowrap", padding: "9px 14px", borderRadius: 20, border: dropoff === v ? "2px solid " + GOLD : "1px solid #F5E6D0", background: dropoff === v ? "#FFF4E6" : "white", color: DARK, fontSize: 13, fontWeight: 800, cursor: "pointer" }}>{e} {l}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "white", fontWeight: 900 }}>G</div>
          <div><div style={{ fontSize: 19, fontWeight: 900, lineHeight: 1.1 }}>Your Transfer</div><div style={{ fontSize: 12, color: "#888" }}>Where to & for how much?</div></div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 6, background: "white", padding: 4, borderRadius: 20, border: "1px solid #F5E6D0" }}>
            <button type="button" onClick={() => setMapMode("live")} style={{ padding: "6px 12px", borderRadius: 16, border: 0, background: mapMode === "live" ? DARK : "transparent", color: mapMode === "live" ? "white" : DARK, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>Live</button>
            <button type="button" onClick={() => setMapMode("route")} style={{ padding: "6px 12px", borderRadius: 16, border: 0, background: mapMode === "route" ? TEAL : "transparent", color: mapMode === "route" ? "white" : DARK, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>Route</button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1.2, background: CARD, padding: 12, borderRadius: 16, border: "1px solid #F5E6D0", textAlign: "center" }}><div style={{ fontSize: 32 }}>🚕</div><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>Share your ride</div></div>
          <div style={{ flex: 1, background: CARD, padding: 12, borderRadius: 16, border: "1px solid #F5E6D0", textAlign: "center" }}><div style={{ fontSize: 32 }}>🚙</div><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>Request a car</div></div>
          <div style={{ flex: 1, background: CARD, padding: 12, borderRadius: 16, border: "1px solid #F5E6D0", textAlign: "center" }}><div style={{ fontSize: 32 }}>📦</div><div style={{ fontSize: 12, fontWeight: 800, marginTop: 4 }}>Send parcel</div></div>
        </div>
        <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 24, padding: 18, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <div style={{ position: "relative", paddingLeft: 28, marginBottom: 14 }}>
            <div style={{ position: "absolute", left: 8, top: 14, bottom: 14, borderLeft: "2px dashed #FFB627" }}></div>
            <div style={{ position: "absolute", left: 2, top: 6, width: 14, height: 14, borderRadius: "50%", background: GOLD, border: "3px solid white" }}></div>
            <div style={{ position: "absolute", left: 2, bottom: 6, width: 14, height: 14, borderRadius: "50%", background: TEAL, border: "3px solid white" }}></div>
            <div style={{ background: "#FFFBF5", borderRadius: 14, padding: "12px 14px", border: "1px solid #F5E6D0", marginBottom: 8 }}>
              <div style={{ fontSize: 11, color: GOLD, fontWeight: 800 }}>From</div>
              <select value={pickup} onChange={e => setPickup(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 17, fontWeight: 800, outline: "none", width: "100%" }}><option>Agadir Airport</option><option>Agadir</option><option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Marrakech</option><option>Essaouira</option></select>
            </div>
            <div style={{ background: "#FFFBF5", borderRadius: 14, padding: "12px 14px", border: "1px solid #F5E6D0" }}>
              <div style={{ fontSize: 11, color: TEAL, fontWeight: 800 }}>To</div>
              <select id="toSelect" value={dropoff} onChange={e => setDropoff(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 17, fontWeight: 800, outline: "none", width: "100%" }}><option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Agadir</option><option>Marrakech</option><option>Essaouira</option><option>Casablanca</option></select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <div style={{ flex: 1, background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>📅 <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none", width: "100%" }} /></div>
            <div style={{ background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>🕐 <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none" }} /></div>
            <div style={{ background: "#FFFBF5", padding: "10px 10px", borderRadius: 12, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, border: "1px solid #F5E6D0" }}>👤 <select value={passengers} onChange={e => setPassengers(e.target.value)} style={{ background: "transparent", border: 0, color: DARK, fontSize: 12, outline: "none" }}><option value={1}>1</option><option value={2}>2</option><option value={3}>3</option><option value={4}>4</option><option value={8}>8</option></select></div>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {[{ n: "Standard", e: "🚕", d: "4 seats" }, { n: "Family", e: "🚐", d: "7 seats" }, { n: "VIP", e: "✨", d: "Luxury" }].map(v => (
              <button key={v.n} type="button" onClick={() => setVehicle(v.n)} style={{ flex: 1, padding: "12px 6px", borderRadius: 16, border: vehicle === v.n ? "2px solid " + GOLD : "1px solid #F5E6D0", background: vehicle === v.n ? GRAD : "#FFFBF5", color: vehicle === v.n ? "white" : DARK, cursor: "pointer", textAlign: "center" }}>
                <div style={{ fontSize: 30, lineHeight: 1 }}>{v.e}</div>
                <div style={{ fontSize: 12, fontWeight: 900, marginTop: 4 }}>{v.n}</div>
                <div style={{ fontSize: 10, opacity: 0.8 }}>{v.d}</div>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="👤 Nom" value={name} onChange={e => setName(e.target.value)} style={{ ...input, flex: 1 }} required />
            <input placeholder="📱 WhatsApp" value={phone} onChange={e => setPhone(e.target.value)} style={{ ...input, flex: 1 }} required />
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Pay on Arrival" ? "2px solid " + TEAL : "1px solid #F5E6D0", background: payment === "Pay on Arrival" ? "#E6F7F3" : "#FFFBF5", color: DARK, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>💵 Pay on Arrival</button>
            <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Virement 15%" ? "2px solid " + GOLD : "1px solid #F5E6D0", background: payment === "Virement 15%" ? "#FFF4E6" : "#FFFBF5", color: DARK, fontWeight: 800, cursor: "pointer", fontSize: 12 }}>🏦 Virement 15% - {deposit} MAD</button>
          </div>
          <div style={{ background: BG, padding: "16px 16px 10px", borderRadius: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div><div style={{ fontSize: 12, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 800 }}>Ride Price</div><div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{price} MAD</div><div style={{ color: "#666", fontSize: 12, marginTop: 6 }}>Private sedan • ~35 min • Free cancellation</div></div>
            <div style={{ textAlign: "right", fontSize: 12, color: "#666" }}>⭐ 4.98<br />Driver Ayoub<br />✅ Verified</div>
          </div>
          {payment === "Virement 15%" && <div style={{ marginTop: 10, fontSize: 12, background: "white", color: DARK, padding: 10, borderRadius: 12, border: "1px solid #F5E6D0" }}>RIB: {RIB}<br />Pay {deposit} MAD now, rest on arrival</div>}
          <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 22, cursor: "pointer" }}>Book Now →</button>
          <div style={{ textAlign: "center", fontSize: 12, color: "#888", margin: "10px 0 4px" }}>Secure payment • 24/7 support</div>
        </form>
      </div>

      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, background: "white", borderTop: "1px solid #F5E6D0", padding: "10px 20px 14px", display: "flex", justifyContent: "space-between", zIndex: 50, boxSizing: "border-box" }}>
        {[["🏠","Home","home"],["📋","Orders","orders"],["💬","Chat","chat"],["👤","Profile","profile"]].map(([e,l,v]) => (
          <button key={v} type="button" onClick={() => setTab(v)} style={{ background: "transparent", border: 0, cursor: "pointer", textAlign: "center", color: tab === v ? GOLD : "#888", flex: 1 }}>
            <div style={{ fontSize: 24 }}>{e}</div><div style={{ fontSize: 11, fontWeight: tab === v ? 900 : 400 }}>{l}</div>
          </button>
        ))}
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 84, right: 18, width: 52, height: 52, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, textDecoration: "none", zIndex: 60 }}>💬</a>
    </div>
  );
}
