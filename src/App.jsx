import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("bookings");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const b = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    setBookings(b.data || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);
  async function updateStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    load();
  }
  async function deleteBooking(id) {
    if (!window.confirm("Delete?")) return;
    await supabase.from("customer_bookings").delete().eq("id", id);
    load();
  }
  const revenue = bookings.reduce((s, x) => s + (x.price || 0), 0);
  return (
    <div style={{ fontFamily: "sans-serif", background: "#eef0ea", minHeight: "100vh", padding: 20 }}>
      <h1>GO TRANSFER - Admin</h1>
      <button onClick={load} style={{ padding: "10px 18px", background: "#0f2e2b", color: "white", border: 0, borderRadius: 10 }}>Refresh</button>
      <p>Total: {bookings.length} | Revenue: {revenue} MAD</p>
      {loading && <p>Loading...</p>}
      {bookings.map((b) => (
        <div key={b.id} style={{ background: "white", padding: 16, borderRadius: 12, marginBottom: 10 }}>
          <b>{b.customer_name} - {b.pickup} to {b.destination}</b>
          <p>Phone: {b.phone} | Date: {b.travel_date} {b.travel_time || ""} | Pax: {b.passengers} | Status: {b.status} | Price: {b.price} MAD</p>
          <button onClick={() => updateStatus(b.id, "Confirmed")} style={{ marginRight: 8 }}>Confirm</button>
          <button onClick={() => updateStatus(b.id, "Done")} style={{ marginRight: 8 }}>Done</button>
          <button onClick={() => deleteBooking(b.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

const PRICES = {
  "Agadir Airport|Agadir City": 150,
  "Agadir City|Agadir Airport": 150,
  "Agadir Airport|Taghazout": 250,
  "Taghazout|Agadir Airport": 250,
  "Agadir Airport|Tamraght": 220,
  "Tamraght|Agadir Airport": 220,
  "Agadir Airport|Imsouane": 400,
  "Imsouane|Agadir Airport": 400,
  "Agadir Airport|Essaouira": 700,
  "Essaouira|Agadir Airport": 700,
  "Agadir Airport|Marrakech": 900,
  "Marrakech|Agadir Airport": 900,
};

function getPrice(pickup, destination) {
  if (!pickup || !destination || pickup === destination) return 0;
  return PRICES[`${pickup}|${destination}`] || 300;
}

export default function App() {
  if (window.location.pathname === "/admin") return <Admin />;

  const [pickup, setPickup] = useState("Agadir Airport");
  const [destination, setDestination] = useState("Agadir City");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("10:00");
  const [passengers, setPassengers] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const price = getPrice(pickup, destination);
  const places = ["Agadir Airport", "Agadir City", "Taghazout", "Tamraght", "Imsouane", "Essaouira", "Marrakech"];

  async function book(e) {
    e.preventDefault();
    if (!name || !phone || !travelDate) { setMsg("Please fill Name, Phone and Date"); return; }
    setMsg("Booking...");
    const { error } = await supabase.from("customer_bookings").insert([{
      customer_name: name,
      phone: phone,
      pickup: pickup,
      destination: destination,
      travel_date: travelDate,
      travel_time: travelTime,
      passengers: Number(passengers),
      price: price,
      status: "Pending"
    }]);
    if (error) setMsg("Error: " + error.message);
    else setMsg("✅ Booked! We will contact you on WhatsApp to confirm.");
  }

  const input = { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 6, boxSizing: "border-box" };
  const label = { fontWeight: 700, fontSize: 14 };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0f2e2b", minHeight: "100vh", padding: 20 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontSize: 42, textAlign: "center" }}>GO <span style={{ color: "#e0ad59" }}>TRANSFER</span></h1>
        <p style={{ color: "white", textAlign: "center", fontSize: 18 }}>Private Transfer in Agadir - Airport, Hotel, City</p>

        <form onSubmit={book} style={{ background: "white", borderRadius: 20, padding: 24, marginTop: 20 }}>
          <h2 style={{ margin: 0 }}>Book Your Private Transfer</h2>
          <p style={{ color: "#666" }}>Fixed price - No surprise - Pay on arrival</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div><span style={label}>From</span><select value={pickup} onChange={e => setPickup(e.target.value)} style={input}>{places.map(p => <option key={p}>{p}</option>)}</select></div>
            <div><span style={label}>To</span><select value={destination} onChange={e => setDestination(e.target.value)} style={input}>{places.map(p => <option key={p}>{p}</option>)}</select></div>
            <div><span style={label}>Date</span><input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} style={input} /></div>
            <div><span style={label}>Time</span><input type="time" value={travelTime} onChange={e => setTravelTime(e.target.value)} style={input} /></div>
            <div><span style={label}>Passengers</span><select value={passengers} onChange={e => setPassengers(e.target.value)} style={input}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option></select></div>
            <div><span style={label}>Your Name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={input} /></div>
            <div style={{ gridColumn: "span 2" }}><span style={label}>WhatsApp / Phone</span><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 6XX XX XX XX" style={input} /></div>
          </div>

          <div style={{ background: "#eef0ea", padding: 16, borderRadius: 12, marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b>Total Price:</b><b style={{ fontSize: 24, color: "#0f2e2b" }}>{price} MAD</b>
          </div>

          <button type="submit" style={{ width: "100%", padding: 16, background: "#0f2e2b", color: "white", border: 0, borderRadius: 12, fontSize: 18, fontWeight: 800, marginTop: 14 }}>Book Now</button>
          {msg && <p style={{ textAlign: "center", fontWeight: 700 }}>{msg}</p>}
          <p style={{ textAlign: "center", color: "#666" }}>WhatsApp: +212 600 000 000 - Free child seat - Free WiFi</p>
        </form>
      </div>
    </div>
  );
}