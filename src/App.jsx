import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const WHATSAPP = "212695205007";
const RIB = "230 411 3615904211014000 95";
const BG = "#0A0F1E";
const GOLD = "#FFD88A";
const TEAL = "#2BB5A0";
const GRAD = "linear-gradient(90deg,#FF8A3D,#FFCC33)";

const ANIM = `
@keyframes carRun {
  0% { transform: translateX(-120vw); opacity: 1; }
  40% { transform: translateX(0); opacity: 1; }
  60% { transform: translateX(0); opacity: 1; }
  100% { transform: translateX(120vw); opacity: 1; }
}
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.carAnim { animation: carRun 2.8s ease-in-out forwards; }
.fadeIn { animation: fadeIn 0.5s ease; }
`;

export default function App() {
  const [splash, setSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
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
  const [driverPos, setDriverPos] = useState([30.4278, -9.5981]);
  const [clientPos] = useState([30.3250, -9.4850]);

  // Splash 2.8s و من بعد كتبان الصفحة الرئيسية
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2900);
    return () => clearTimeout(t);
  }, []);

  // GPS ديال السائق - Live
  useEffect(() => {
    if (navigator.geolocation) {
      const w = navigator.geolocation.watchPosition(p => setDriverPos([p.coords.latitude, p.coords.longitude]), null, { enableHighAccuracy: true });
      return () => navigator.geolocation.clearWatch(w);
    }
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
  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid rgba(255,255,255,0.12)", background: "#1A2236", color: "white", margin: "6px 0 12px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(`Hello GoTransfer! ${pickup} -> ${dropoff} - ${price} MAD`);

  async function handleBook(e) {
    e.preventDefault();
    await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date: date, travel_time: time, passengers: Number(passengers), name, phone, price, status: "Pending", driver: "Any Driver", payment_method: payment }]);
    setDone(true);
  }

  // ===== 1. SPLASH - طوموبيل من اليسار لليمين =====
  if (splash) return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div className="carAnim" style={{ display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap" }}>
        <div style={{ fontSize: 64 }}>🚗💨</div>
        <div>
          <div style={{ fontSize: 52, fontWeight: 900, color: GOLD, lineHeight: 1 }}>GoTransfer</div>
          <div style={{ letterSpacing: 10, color: TEAL, fontSize: 16, textAlign: "center" }}>AGADIR</div>
          {/* الثلاث شرط */}
          <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 8 }}>
            <div style={{ width: 32, height: 5, borderRadius: 10, background: "#FF8A3D" }}></div>
            <div style={{ width: 32, height: 5, borderRadius: 10, background: "#FFCC33" }}></div>
            <div style={{ width: 32, height: 5, borderRadius: 10, background: "#2BB5A0" }}></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (done) return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, color: "white", fontFamily: "system-ui" }}>
      <div style={{ background: "#131A2E", padding: 28, borderRadius: 28, textAlign: "center", maxWidth: 420, width: "100%" }}>
        <div style={{ fontSize: 60 }}>✅</div><h2>Réservé! {name}</h2><p style={{ color: "#AAA" }}>{pickup} → {dropoff} • {price} MAD</p>
        <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900 }}>💬 Confirmer WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Réserver un autre →</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: "white", minHeight: "100vh" }}>
      <style>{ANIM}</style>

      {/* ===== MENU - الثلاث خطوط ===== */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div style={{ width: 330, maxWidth: "88vw", height: "100%", background: "#111", padding: 20, overflowY: "auto", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ width: 52, height: 52, background: "#333", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>😊</div>
              <div><div style={{ fontSize: 18, fontWeight: 800 }}>Ayoub</div><div style={{ fontSize: 13, color: GOLD }}>⭐⭐⭐⭐⭐ 5.0 (10)</div></div>
              <span style={{ marginLeft: "auto", fontSize: 20, color: "#888" }}>›</span>
            </div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column" }}>
              {[["🚗","City rides"],["🕐","Order history"],["📦","Couriers"],["🌍","City to City"],["🔖","Saved places"],["🚛","Freight"],["🔔","Notifications"],["🛡️","Safety"],["⚙️","Settings"],["💬","Support"]].map(([icon,label]) => (
                <button key={label} onClick={() => setMenuOpen(false)} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: "white", fontSize: 17, cursor: "pointer" }}>{icon} {label}</button>
              ))}
            </div>
            <div style={{ marginTop: "auto", paddingTop: 16 }}>
              <button onClick={() => { setMode(mode === "client" ? "driver" : "client"); setMenuOpen(false); }} style={{ width: "100%", padding: 16, borderRadius: 16, border: 0, background: "#D4FF00", color: "#111", fontWeight: 900, fontSize: 18, cursor: "pointer" }}>{mode === "driver" ? "Client mode" : "Driver mode"}</button>
              <div style={{ display: "flex", justifyContent: "space-around", marginTop: 20, fontSize: 28 }}><span>🎵</span><span>💬</span><span style={{ fontWeight: 900 }}>f</span><span>📸</span></div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER - فيه الثلاث خطوط */}
      <div style={{ padding: "14px 16px", position: "sticky", top: 0, background: BG, zIndex: 50, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* الثلاث خطوط ☰ */}
            <button onClick={() => setMenuOpen(true)} style={{ width: 44, height: 44, background: "#1A2236", borderRadius: 14, border: "1px solid rgba(255,255,255,0.15)", color: "white", fontSize: 22, cursor: "pointer", lineHeight: 1 }}>☰</button>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900 }}>G</div>
            <div><div style={{ fontSize: 18, fontWeight: 900, color: GOLD, lineHeight: 1 }}>GoTransfer</div><div style={{ fontSize: 9, letterSpacing: 4, color: TEAL }}>AGADIR</div></div>
          </div>
          <div style={{ background: "#1A2236", padding: "8px 12px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>🟢 Online • {mode === "driver" ? "DRIVER" : "CLIENT"}</div>
        </div>
      </div>

      {/* ===== الصفحة الرئيسية - فيها الخريطة ===== */}
      <div className="fadeIn" style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 16px 20px", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 320 }}>
          <h2 style={{ margin: "0 0 10px", fontSize: 24 }}>📍 Live Map - Where is your driver?</h2>
          {/* الخريطة */}
          <div style={{ height: 360, borderRadius: 22, overflow: "hidden", border: "2px solid rgba(255,255,255,0.1)" }}>
            <MapContainer center={[30.4278, -9.5981]} zoom={12} style={{ height: "100%", width: "100%" }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={driverPos}><Popup>🚗 السائق Ayoub - واصل في 8 دقائق</Popup></Marker>
              <Marker position={clientPos}><Popup>📍 انت هنا - Agadir Airport</Popup></Marker>
              <Polyline positions={[driverPos, clientPos]} color="#2BB5A0" weight={4} />
            </MapContainer>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <div style={{ flex: 1, background: "#131A2E", padding: 14, borderRadius: 16, textAlign: "center" }}><div style={{ fontSize: 12, color: "#AAA" }}>🚗 Driver</div><b>Ayoub • 8 min</b></div>
            <div style={{ flex: 1, background: "#131A2E", padding: 14, borderRadius: 16, textAlign: "center" }}><div style={{ fontSize: 12, color: "#AAA" }}>📍 Distance</div><b>12.4 km</b></div>
            <div style={{ flex: 1, background: "#131A2E", padding: 14, borderRadius: 16, textAlign: "center" }}><div style={{ fontSize: 12, color: "#AAA" }}>⭐ Rating</div><b>4.98 ⭐</b></div>
          </div>
          {/* الثلاث شرط */}
          <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 14 }}>
            <div style={{ width: 55, height: 6, borderRadius: 10, background: "#FF8A3D" }}></div>
            <div style={{ width: 55, height: 6, borderRadius: 10, background: "#FFCC33" }}></div>
            <div style={{ width: 55, height: 6, borderRadius: 10, background: "#2BB5A0" }}></div>
          </div>
        </div>

        {/* الحجز */}
        <form onSubmit={handleBook} style={{ background: "#131A2E", borderRadius: 28, padding: 22, width: "100%", maxWidth: 460, flex: 1 }}>
          <h3 style={{ margin: "0 0 12px" }}>Your Transfer</h3>
          <label style={{ fontSize: 12, color: GOLD }}>📍 From:</label>
          <select value={pickup} onChange={e => setPickup(e.target.value)} style={input}><option>Agadir Airport</option><option>Agadir</option><option>Taghazout</option><option>Tamraght</option><option>Aourir</option></select>
          <label style={{ fontSize: 12, color: GOLD }}>📍 To:</label>
          <select value={dropoff} onChange={e => setDropoff(e.target.value)} style={input}><option>Taghazout</option><option>Tamraght</option><option>Aourir</option><option>Agadir</option><option>Marrakech</option><option>Essaouira</option></select>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ ...input, flex: 1 }} />
            <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ ...input, flex: 1 }} />
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {["Standard", "Family", "VIP"].map(v => (
              <button key={v} type="button" onClick={() => setVehicle(v)} style={{ flex: 1, padding: 12, borderRadius: 14, border: vehicle === v ? "2px solid " + GOLD : "1px solid rgba(255,255,255,0.12)", background: vehicle === v ? GRAD : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>{v}</button>
            ))}
          </div>
          <input placeholder="👤 Nom" value={name} onChange={e => setName(e.target.value)} style={input} required />
          <input placeholder="📱 WhatsApp" value={phone} onChange={e => setPhone(e.target.value)} style={input} required />
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Pay on Arrival" ? "2px solid " + TEAL : "1px solid rgba(255,255,255,0.12)", background: payment === "Pay on Arrival" ? "#1A3A35" : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>💵 Pay on Arrival</button>
            <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: 12, borderRadius: 12, border: payment === "Virement 15%" ? "2px solid " + GOLD : "1px solid rgba(255,255,255,0.12)", background: payment === "Virement 15%" ? "#3A2E1A" : "#1A2236", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 12 }}>🏦 Virement 15% - {deposit} MAD</button>
          </div>
          <div style={{ background: BG, padding: 16, borderRadius: 18, textAlign: "center" }}>
            <div style={{ color: GOLD, fontSize: 12 }}>Ride Price</div>
            <div style={{ fontSize: 44, fontWeight: 900 }}>{price} MAD</div>
            {payment === "Virement 15%" && <div style={{ fontSize: 12, background: "#FFF8E1", color: "#111", padding: 8, borderRadius: 10, marginTop: 8 }}>RIB: {RIB} - Pay {deposit} MAD</div>}
          </div>
          <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 18, cursor: "pointer" }}>Book Now →</button>
        </form>
      </div>

      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 20, right: 20, width: 62, height: 62, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
