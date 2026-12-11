import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const RIB = "230 411 3615904211014000 95";
const BG = "#0A0F1E";
const GRAD = "linear-gradient(90deg,#FF8A3D,#2BB5A0)";
const GRAD2 = "linear-gradient(90deg,#FF9A3D,#FFCC33)";
const GOLD = "#FFD88A";
const TEAL = "#2BB5A0";

const PRICES = {
  "Agadir Airport->Agadir": 219,
  "Agadir Airport->Aourir": 249,
  "Agadir Airport->Taghazout": 299,
  "Agadir Airport->Tamraght": 299,
  "Agadir Airport->Marrakech": 680,
  "Agadir Airport->Essaouira": 480,
  "Agadir->Marrakech": 680,
  "Agadir->Essaouira": 480,
  "Agadir->Casablanca": 1300,
  "Agadir->Rabat": 1550,
};

const ROUTES = [
  { from: "Agadir Airport", to: "Agadir", price: 219, time: "25 min" },
  { from: "Agadir Airport", to: "Aourir", price: 249, time: "30 min" },
  { from: "Agadir Airport", to: "Taghazout", price: 299, time: "35 min" },
  { from: "Agadir Airport", to: "Tamraght", price: 299, time: "35 min" },
  { from: "Agadir Airport", to: "Essaouira", price: 480, time: "2h 45" },
  { from: "Agadir Airport", to: "Marrakech", price: 680, time: "3h 30" },
];

export default function App() {
  const [mode, setMode] = useState("client");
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
  const [loading, setLoading] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const h = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);

  function getPrice() {
    const key = pickup + "->" + dropoff;
    let base = PRICES[key] || 299;
    if (vehicle === "Family") base = Math.round(base * 1.33);
    if (vehicle === "VIP") base = Math.round(base * 1.67);
    return base;
  }
  const price = getPrice();
  const deposit = Math.round(price * 0.15);

  async function handleInstall() {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; setShowInstall(false); }
    else setShowInstall(true);
  }

  async function handleBook(e) {
    e.preventDefault(); setLoading(true);
    await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date: date, travel_time: time, passengers: Number(passengers), name, phone, price, status: "Pending", driver: "Any Driver", payment_method: payment }]);
    setLoading(false); setDone(true);
  }

  const input = { width: "100%", padding: "15px 16px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "#1A2236", color: "white", margin: "6px 0 12px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(`Hello GoTransfer! From ${pickup} to ${dropoff} - ${price} MAD - Name: ${name}`);

  if (done) return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui", color: "white" }}>
      <div style={{ background: "#131A2E", maxWidth: 420, width: "100%", padding: 28, borderRadius: 28, textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>✅</div><h2>Réservé! Merci {name}</h2><p style={{ color: "#AAA" }}>{pickup} → {dropoff}<br />{date} à {time} • {vehicle} • {price} MAD</p>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 14 }}>💬 Confirmer sur WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Réserver un autre →</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: "white", minHeight: "100vh" }}>
      {/* INSTALL MODAL */}
      {showInstall && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setShowInstall(false)}>
          <div style={{ background: "white", color: "#111", maxWidth: 420, width: "100%", padding: 24, borderRadius: 24 }} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: 0 }}>📲 Installer GoTransfer Agadir</h3><p style={{ color: "#666", fontSize: 13 }}>Sans App Store - Gratuit</p>
            <div style={{ background: "#F9F9F7", padding: 16, borderRadius: 16, fontSize: 13, lineHeight: 1.8 }}><b>iPhone:</b> Partager ⬆️ → Add to Home Screen<br /><b>Android:</b> ⋮ → Add to Home Screen → Install</div>
            <button onClick={() => setShowInstall(false)} style={{ width: "100%", marginTop: 14, background: BG, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>J'ai compris ✅</button>
          </div>
        </div>
      )}

      {/* HEADER - بحال التصويرة */}
      <div style={{ padding: "14px 16px", position: "sticky", top: 0, background: BG, zIndex: 50, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 900 }}>G</div>
            <div><div style={{ fontSize: 20, fontWeight: 900, color: GOLD, lineHeight: 1 }}>GoTransfer</div><div style={{ fontSize: 10, letterSpacing: 5, color: TEAL }}>AGADIR</div></div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={handleInstall} style={{ background: GOLD, color: "#111", padding: "9px 14px", borderRadius: 30, border: 0, fontWeight: 900, fontSize: 12, cursor: "pointer" }}>📲 Install App</button>
            <button onClick={() => setMode(mode === "client" ? "driver" : "client")} style={{ background: mode === "driver" ? GOLD : "white", color: "#111", padding: "9px 14px", borderRadius: 30, border: 0, fontWeight: 900, fontSize: 12, cursor: "pointer" }}>{mode === "driver" ? "🧑‍💼 Client" : "👨‍✈️ Driver"}</button>
          </div>
        </div>
      </div>

      {mode === "client" ? (
        <div>
          {/* HERO - بحال التصويرة 1 */}
          <div style={{ textAlign: "center", padding: "24px 20px 10px" }}>
            <div style={{ fontSize: 64, lineHeight: 1 }}>🌴<span style={{ fontSize: 30 }}>✈️</span></div>
            <h1 style={{ fontSize: 42, margin: "6px 0 0", color: GOLD, fontWeight: 900 }}>GoTransfer</h1>
            <div style={{ letterSpacing: 8, color: TEAL, fontSize: 13, marginBottom: 12 }}>AGADIR</div>
            <h2 style={{ fontSize: 28, margin: 0, lineHeight: 1.2 }}>Book Your Ride Now<br /><span style={{ color: TEAL }}>Agadir | 24/7 • Private • Reliable</span></h2>
            <p style={{ color: "#AAA", fontSize: 13 }}>Tap WhatsApp to book instantly</p>
          </div>

          <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 20px 20px" }}>
            {/* BOOKING CARD - بحال التصويرة 3 */}
            <form onSubmit={handleBook} style={{ background: "#131A2E", borderRadius: 28, padding: 22, border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 22 }}>Your Transfer</h3>
              <label style={{ fontSize: 12, color: GOLD }}>📍 From:</label>
              <select value={pickup} onChange={e => setPickup(e.target.value)} style={input}>
                <option>Agadir Airport</option><option>Agadir</option><option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Essaouira</option><option>Marrakech</option>
              </select>
              <label style={{ fontSize: 12, color: GOLD }}>📍 To:</label>
              <select value={dropoff} onChange={e => setDropoff(e.target.value)} style={input}>
                <option>Agadir</option><option>Aourir</option><option>Taghazout</option><option>Tamraght</option><option>Essaouira</option><option>Marrakech</option><option>Casablanca</option><option>Rabat</option>
              </select>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ ...input, flex: 1 }} />
                <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ ...input, flex: 1 }} />
                <select value={passengers} onChange={e => setPassengers(e.target.value)} style={{ ...input, flex: 1 }}><option value={1}>1 Pax</option><option value={2}>2 Pax</option><option value={3}>3 Pax</option><option value={4}>4 Pax</option><option value={8}>8 Pax</option></select>
              </div>

              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                {["Standard", "Family", "VIP"].map(v => (
                  <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: "12px 6px", borderRadius: 14, border: vehicle === v ? "2px solid " + GOLD : "1px solid rgba(255,255,255,0.12)", background: vehicle === v ? GRAD : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>{v === "Standard" ? "🚗 Standard" : v === "Family" ? "🚐 Family" : "👑 VIP"}</button>
                ))}
              </div>

              <input placeholder="👤 Nom complet" value={name} onChange={e => setName(e.target.value)} style={input} required />
              <input placeholder="📱 WhatsApp +212..." value={phone} onChange={e => setPhone(e.target.value)} style={input} required />

              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Pay on Arrival" ? "2px solid " + TEAL : "1px solid rgba(255,255,255,0.12)", background: payment === "Pay on Arrival" ? "#1A3A35" : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>💵 Pay on Arrival</button>
                <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Virement 15%" ? "2px solid " + GOLD : "1px solid rgba(255,255,255,0.12)", background: payment === "Virement 15%" ? "#3A2E1A" : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>🏦 Virement 15% - {deposit} MAD</button>
              </div>

              <div style={{ background: "#0A0F1E", padding: 18, borderRadius: 18, textAlign: "center" }}>
                <div style={{ color: GOLD, fontSize: 12 }}>Ride Price</div>
                <div style={{ fontSize: 48, fontWeight: 900, background: GRAD, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{price} MAD</div>
                <div style={{ color: "#AAA", fontSize: 12 }}>Private {vehicle} • Approx. 35 min • Free cancellation</div>
                {payment === "Virement 15%" && <div style={{ marginTop: 8, fontSize: 12, background: "#FFF8E1", color: "#111", padding: 10, borderRadius: 12 }}>RIB: {RIB}<br />Pay {deposit} MAD now, rest on arrival</div>}
              </div>

              <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 18, cursor: "pointer" }} disabled={loading}>{loading ? "..." : "Book Now →"}</button>
              <div style={{ textAlign: "center", fontSize: 11, color: "#888", marginTop: 8 }}>Secure payment • 24/7 support</div>
            </form>

            {/* POPULAR ROUTES */}
            <h3 style={{ margin: "22px 0 10px" }}>🔥 Popular Routes - Prix Fixe</h3>
            {ROUTES.map(r => (
              <div key={r.from + r.to} style={{ background: "#131A2E", padding: 14, borderRadius: 16, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div><b>{r.from} → {r.to}</b><div style={{ fontSize: 12, color: "#888" }}>⏱️ {r.time} • Prix Fixe</div></div>
                <div style={{ textAlign: "right" }}><b style={{ color: GOLD }}>{r.price} MAD</b><br /><button onClick={() => { setPickup(r.from); setDropoff(r.to); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ marginTop: 4, padding: "7px 12px", borderRadius: 10, border: 0, background: GRAD, color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>Book →</button></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* DRIVER APP - بحال التصويرة 2 */
        <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px" }}>
          <h2 style={{ textAlign: "center", color: GOLD, fontSize: 28, margin: "6px 0" }}>GoTransfer<br />DRIVER APP</h2>
          <div style={{ background: GRAD, padding: 20, borderRadius: 20, textAlign: "center", color: "#111" }}>
            <div style={{ fontSize: 13, fontWeight: 800 }}>TODAY'S EARNINGS</div>
            <div style={{ fontSize: 36, fontWeight: 900 }}>$87 • 870 MAD</div>
            <div style={{ fontSize: 12 }}>4 Rides • 42km • 3h 12m</div>
          </div>
          <div style={{ background: "#131A2E", padding: 18, borderRadius: 20, marginTop: 14 }}>
            <div style={{ color: GOLD, fontWeight: 800, fontSize: 13, textAlign: "center" }}>NEW BOOKING REQUEST</div>
            <div style={{ background: "#0A0F1E", padding: 14, borderRadius: 14, marginTop: 10, display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ fontSize: 26 }}>📍</span>
              <div><b>Airport Agadir → Hotel Royal Agadir</b><div style={{ fontSize: 12, color: "#AAA" }}>12.4 km • ~18 min • Cash • Now</div></div>
              <b style={{ marginLeft: "auto", background: TEAL, color: "white", padding: "6px 10px", borderRadius: 20, fontSize: 12 }}>+219 MAD</b>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <button style={{ flex: 1, background: GOLD, color: "#111", padding: 14, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>ACCEPT</button>
              <button style={{ flex: 1, background: "transparent", color: "white", padding: 14, border: "1px solid " + TEAL, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>DECLINE</button>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", marginTop: 20, fontSize: 13 }}>
            <div>💰<br /><b>Earn Money</b><br />870 MAD today</div>
            <div>🚗<br /><b>Rides Completed</b><br />4 rides</div>
            <div>⭐<br /><b>Rating</b><br />4.98 ⭐</div>
          </div>
          <p style={{ textAlign: "center", color: GOLD, marginTop: 16 }}>Drive. Earn. Go Further.</p>
          <button onClick={() => setMode("client")} style={{ width: "100%", padding: 14, borderRadius: 14, border: 0, background: "white", color: "#111", fontWeight: 900, cursor: "pointer" }}>← Back to Client App</button>
        </div>
      )}

      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 20, right: 20, width: 62, height: 62, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
