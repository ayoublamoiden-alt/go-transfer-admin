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
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const price = 150;

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true); setError("");
    const { error } = await supabase.from("customer_bookings").insert([{
      pickup, dropoff, travel_date, travel_time,
      passengers: Number(passengers), luggage: Number(luggage),
      name, phone, email: email || null, price, status: "Pending"
    }]);
    setLoading(false);
    if (error) setError(error.message);
    else setDone(true);
  }

  const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
  *{box-sizing:border-box} body{margin:0;font-family:'Plus Jakarta Sans',sans-serif}
  .wrap{min-height:100vh;background:linear-gradient(180deg,#0f2e2b 0%,#0f2e2b 420px,#f6f3ec 420px);padding:20px}
  .top{max-width:1100px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;color:white}
  .logo{font-size:28px;font-weight:900}.logo span{color:#e0ad59}
  .wa-top{background:#25D366;color:white;padding:10px 18px;border-radius:30px;text-decoration:none;font-weight:800;font-size:13px}
  .hero{max-width:1100px;margin:28px auto 0;color:white;display:flex;gap:30px;flex-wrap:wrap;align-items:center}
  .hero h1{font-size:44px;line-height:1.05;margin:0}.hero h1 span{color:#e0ad59}
  .hero p{color:#c8d8d3;font-size:16px;line-height:1.6}
  .badges{display:flex;gap:8px;flex-wrap:wrap}.badge{background:rgba(255,255,255,.12);padding:8px 14px;border-radius:20px;font-size:12px;font-weight:700}
  .card{background:white;border-radius:24px;padding:26px;box-shadow:0 20px 50px rgba(0,0,0,.18);width:100%;max-width:520px}
  .card h2{margin:0 0 4px;font-size:24px}.card small{color:#888}
  label{font-size:12px;font-weight:800;letter-spacing:.5px;color:#333}
  input,select{width:100%;padding:13px;border:1.5px solid #e5e5e5;border-radius:12px;margin:6px 0 14px;font-size:15px;outline:none}
  input:focus{border-color:#0f2e2b}
  .row{display:flex;gap:12px}.row>div{flex:1}
  .price-box{background:#fff8e1;border:1px dashed #e0ad59;padding:14px 16px;border-radius:14px;display:flex;justify-content:space-between;align-items:center;margin:6px 0 14px}
  .price-box b{font-size:26px;color:#0f2e2b}.price-box span{font-size:12px;color:#8a5c00;font-weight:800}
  .btn{width:100%;background:#0f2e2b;color:white;padding:16px;border:0;border-radius:14px;font-weight:900;font-size:16px;cursor:pointer}
  .btn:disabled{opacity:.6}
  .features{max-width:1100px;margin:24px auto;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .feat{background:white;padding:18px;border-radius:18px;text-align:center}.feat b{display:block;margin-top:6px}.feat p{color:#777;font-size:13px;margin:4px 0 0}
  @media(max-width:800px){.hero h1{font-size:32px}.features{grid-template-columns:1fr}.top{flex-wrap:wrap;gap:10px}}
  `;

  if (done) return (
    <div className="wrap"><style>{css}</style>
      <div style={{ maxWidth: 520, margin: "60px auto", background: "white", padding: 32, borderRadius: 24, textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>✅</div>
        <h1 style={{ margin: "10px 0 6px" }}>Booked!</h1>
        <p style={{ color: "#666" }}>We will contact you on WhatsApp to confirm.</p>
        <p><b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} at {travel_time} • <b>{price} MAD</b></p>
        <a className="wa-top" style={{ display: "block", padding: 14, marginTop: 16 }} href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I booked: ${pickup} to ${dropoff} on ${travel_date} at ${travel_time}`)}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Book another →</button>
      </div>
    </div>
  );

  return (
    <div className="wrap"><style>{css}</style>
      <div className="top">
        <div className="logo">GO <span>TRANSFER</span></div>
        <a className="wa-top" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer}>💬 +212 695 205 007</a>
      </div>

      <div className="hero">
        <div style={{ flex: 1, minWidth: 280 }}>
          <div className="badges"><span className="badge">⭐ 4.9 • 2,400+ rides</span><span className="badge">📍 Agadir • Marrakech • Essaouira</span></div>
          <h1 style={{ marginTop: 16 }}>Your Private Transfer,<br /><span>Without Stress.</span></h1>
          <p>Fixed price. No surprises. Your driver waits for you at the airport with your name. Free cancellation.</p>
          <div className="badges"><span className="badge">✈️ Flight tracking</span><span className="badge">💳 Pay on arrival</span><span className="badge">🚐 VIP Van</span></div>
        </div>

        <form className="card" onSubmit={handleBook}>
          <h2>Book Your Private Transfer</h2>
          <small>Confirm in 30 seconds • No prepayment</small>
          <div style={{ height: 14 }} />
          <label>PICKUP LOCATION</label>
          <input value={pickup} onChange={e => setPickup(e.target.value)} />
          <label>DROP-OFF LOCATION</label>
          <input value={dropoff} onChange={e => setDropoff(e.target.value)} />
          <div className="row">
            <div><label>TRAVEL DATE</label><input type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
            <div><label>PICKUP TIME</label><input type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
          </div>
          <div className="row">
            <div><label>PASSENGERS</label><input type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} /></div>
            <div><label>LUGGAGE</label><input type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} /></div>
          </div>
          <label>FULL NAME</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required />
          <label>PHONE / WHATSAPP</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 695205007" required />
          <label>EMAIL (OPTIONAL)</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" />
          <div className="price-box"><div><span>ESTIMATED PRICE</span><br /><b>{price} MAD</b></div><span>Fixed • All included</span></div>
          {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
          <button className="btn" disabled={loading}>{loading ? "Booking..." : "Book Now →"}</button>
          <p style={{ textAlign: "center", color: "#888", fontSize: 12, margin: "12px 0 0" }}>Free cancellation • Pay on arrival • Flight tracking included</p>
        </form>
      </div>

      <div className="features">
        <div className="feat"><div style={{ fontSize: 28 }}>🛬</div><b>Airport Pickup</b><p>Driver waits inside with your name</p></div>
        <div className="feat"><div style={{ fontSize: 28 }}>💰</div><b>Fixed Price</b><p>No meter, no surprise, 150 MAD</p></div>
        <div className="feat"><div style={{ fontSize: 28 }}>⚡</div><b>Instant Confirm</b><p>We reply on WhatsApp in minutes</p></div>
      </div>
    </div>
  );
}
