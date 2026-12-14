import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [isAdmin, setIsAdmin] = useState(()=>localStorage.getItem('go_admin_logged')==='1');
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [tab, setTab] = useState("drivers");

  async function loadAll() {
    const { data: b } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    if (b) setBookings(b);
    const { data: d } = await supabase.from("driver_profiles").select("*").order("created_at", { ascending: false });
    if (d) setDrivers(d);
    setLoading(false);
  }

  useEffect(() => { if (isAdmin) loadAll(); }, [isAdmin]);

  async function handleLogin() {
    if(!email.trim() || !pass.trim()) return alert("عمر Email و Password");
    // 1. نقلبو في Supabase - admin_users
    const { data, error } = await supabase.from("admin_users").select("*").eq("email", email.trim().toLowerCase()).eq("password", pass).single();
    if (data) {
      localStorage.setItem('go_admin_logged','1');
      localStorage.setItem('go_admin_email', data.email);
      setIsAdmin(true);
      return;
    }
    // 2. إلا الطابلة باقي خاوية - نسمحو بالحساب القديم مرة وحدة باش ما تبقاش محبوس
    if (email === "admin@gotransfer.ma" && pass === "GO2026") {
      await supabase.from("admin_users").upsert({ email: "admin@gotransfer.ma", password: "GO2026" }, { onConflict: "email" });
      localStorage.setItem('go_admin_logged','1');
      setIsAdmin(true);
      return;
    }
    alert("Email / Password Admin غالط");
  }

  function handleLogout(){
    localStorage.removeItem('go_admin_logged');
    localStorage.removeItem('go_admin_email');
    setIsAdmin(false);
    setEmail(""); setPass("");
  }

  async function approveDriver(id) {
    await supabase.from("driver_profiles").update({ status: "approved" }).eq("id", id);
    alert("✅ السائق ولى رسمي");
    loadAll();
  }

  async function rejectDriver(id) {
    if (!window.confirm("ترفض هاد السائق؟")) return;
    await supabase.from("driver_profiles").update({ status: "rejected" }).eq("id", id);
    alert("❌ السائق ترفض");
    loadAll();
  }

  async function deleteBooking(id) {
    if (!window.confirm("تمسح هاد الرحلة؟")) return;
    await supabase.from("customer_bookings").delete().eq("id", id);
    alert("✅ الرحلة تمسحات");
    loadAll();
  }

  async function deleteDriver(id) {
    if (!window.confirm("تمسح هاد السائق نهائيا؟")) return;
    await supabase.from("driver_profiles").delete().eq("id", id);
    alert("✅ السائق تمسح");
    loadAll();
  }

  if (!isAdmin) {
    return (
      <div style={{ maxWidth: 400, margin: "60px auto", background: "white", padding: 20, borderRadius: 20, fontFamily: "sans-serif" }}>
        <h2>🔐 Admin - GO TRANSFER</h2>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Admin" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #DDD", marginTop: 10, boxSizing: "border-box" }} />
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Password Admin" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #DDD", marginTop: 10, boxSizing: "border-box" }} />
        <button onClick={handleLogin} style={{ width: "100%", marginTop: 12, background: "#0A0F1E", color: "white", padding: 14, border: 0, borderRadius: 12, fontWeight: 900 }}>دخول Admin</button>
        <p style={{ fontSize: 12, color: "#888", textAlign: "center", marginTop: 10 }}>الحساب كاين في Supabase - admin_users</p>
      </div>
    );
  }

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", direction: "ltr", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>👑 Admin Dashboard</h1>
        <button onClick={handleLogout} style={{ background: "#EEE", border: 0, padding: "8px 14px", borderRadius: 99, fontWeight: 800 }}>🚪 خروج</button>
      </div>
      <p>Connecté: {localStorage.getItem('go_admin_email') || email}</p>
      <p>Total bookings: {bookings.length} | Total drivers: {drivers.length} | Pending: {drivers.filter(d => d.status === "pending").length}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={() => setTab("drivers")} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: tab === "drivers" ? "#0A0F1E" : "#EEE", color: tab === "drivers" ? "white" : "black", fontWeight: 800 }}>🚕 السائقين</button>
        <button onClick={() => setTab("bookings")} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: tab === "bookings" ? "#D4AF37" : "#EEE", fontWeight: 800 }}>🗑️ الرحلات</button>
      </div>
      <button onClick={loadAll} style={{ width: "100%", marginTop: 10, padding: 10, borderRadius: 12, border: "1px solid #DDD", background: "white" }}>🔄 تحديث</button>

      {tab === "drivers" && (
        <div style={{ marginTop: 16 }}>
          {drivers.length === 0 && <p>No drivers yet.</p>}
          {drivers.map((d) => (
            <div key={d.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 15, marginBottom: 12 }}>
              <p><b>{d.full_name}</b> - {d.phone}</p>
              <p>Email: {d.email} | CIN: {d.cin} | Permis: {d.license} | Plaque: {d.plate} | Voiture: {d.vehicle}</p>
              <p><b>Status:</b> <span style={{ color: d.status === "approved" ? "green" : d.status === "pending" ? "#D4AF37" : "red" }}>{d.status}</span></p>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <b style={{ fontSize: 12 }}>🪪 CIN</b>
                  {d.cin_photo ? <a href={d.cin_photo} target="_blank"><img src={d.cin_photo} style={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 12, border: "1px solid #EEE", marginTop: 4 }} /></a> : <p style={{ fontSize: 12, color: "red", background: "#FFECEC", padding: 8, borderRadius: 10 }}>⚠️ ما كايناش تصويرة CIN</p>}
                </div>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <b style={{ fontSize: 12 }}>🚗 Permis</b>
                  {d.license_photo ? <a href={d.license_photo} target="_blank"><img src={d.license_photo} style={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 12, border: "1px solid #EEE", marginTop: 4 }} /></a> : <p style={{ fontSize: 12, color: "red", background: "#FFECEC", padding: 8, borderRadius: 10 }}>⚠️ ما كايناش تصويرة Permis</p>}
                </div>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <b style={{ fontSize: 12 }}>🚕 Voiture</b>
                  {d.car_photo ? <a href={d.car_photo} target="_blank"><img src={d.car_photo} style={{ width: "100%", height: 110, objectFit: "cover", borderRadius: 12, border: "1px solid #EEE", marginTop: 4 }} /></a> : <p style={{ fontSize: 12, color: "red", background: "#FFECEC", padding: 8, borderRadius: 10 }}>⚠️ ما كايناش تصويرة Voiture</p>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <button onClick={() => setSelectedDriver(d)} style={{ flex: 1, padding: 10, borderRadius: 10, background: "#0A0F1E", color: "white", border: 0 }}>📄 شوف الوثائق كبار</button>
                {d.status !== "approved" && <button onClick={() => approveDriver(d.id)} style={{ flex: 1, padding: 10, borderRadius: 10, background: "green", color: "white", border: 0, fontWeight: 900 }}>✅ قبول</button>}
                {d.status !== "rejected" && <button onClick={() => rejectDriver(d.id)} style={{ flex: 1, padding: 10, borderRadius: 10, background: "#FFECEC", color: "red", border: 0 }}>❌ رفض</button>}
                <button onClick={() => deleteDriver(d.id)} style={{ padding: 10, borderRadius: 10, background: "#DDD", border: 0 }}>🗑️ مسح</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "bookings" && (
        <div style={{ marginTop: 16 }}>
          {bookings.length === 0 && <p>No bookings yet.</p>}
          {bookings.map((b) => (
            <div key={b.id} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 15, marginBottom: 12 }}>
              <p><b>Name:</b> {b.name}</p>
              <p><b>Phone:</b> {b.phone}</p>
              <p><b>De:</b> {b.pickup} → <b>À:</b> {b.dropoff}</p>
              <p><b>Date:</b> {b.travel_date} {b.travel_time}</p>
              <p><b>Voiture:</b> {b.vehicle} | <b>Passagers:</b> {b.passengers} | <b>Prix:</b> {b.price} DH</p>
              <p><b>Code:</b> {b.track_code} | <b>Status:</b> {b.status}</p>
              <p style={{ fontSize: 12, color: "#666" }}>{b.created_at}</p>
              <button onClick={() => deleteBooking(b.id)} style={{ background: "#FFECEC", color: "red", border: 0, padding: "10px 16px", borderRadius: 10, fontWeight: 800 }}>🗑️ مسح الرحلة</button>
            </div>
          ))}
        </div>
      )}

      {selectedDriver && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "white", borderRadius: 20, padding: 20, width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto" }}>
            <h3>📄 وثائق - {selectedDriver.full_name}</h3>
            <p>CIN: {selectedDriver.cin}</p>
            <p>Permis: {selectedDriver.license}</p>
            <p>Plaque: {selectedDriver.plate} | Voiture: {selectedDriver.vehicle}</p>
            <p style={{ fontWeight: 800 }}>CIN:</p>
            {selectedDriver.cin_photo ? <a href={selectedDriver.cin_photo} target="_blank"><img src={selectedDriver.cin_photo} style={{ width: "100%", borderRadius: 12 }} /></a> : <p style={{ color: "red", background: "#FFECEC", padding: 10, borderRadius: 10 }}>⚠️ ما كايناش تصويرة CIN</p>}
            <p style={{ fontWeight: 800, marginTop: 12 }}>Permis:</p>
            {selectedDriver.license_photo ? <a href={selectedDriver.license_photo} target="_blank"><img src={selectedDriver.license_photo} style={{ width: "100%", borderRadius: 12 }} /></a> : <p style={{ color: "red", background: "#FFECEC", padding: 10, borderRadius: 10 }}>⚠️ ما كايناش تصويرة Permis</p>}
            <p style={{ fontWeight: 800, marginTop: 12 }}>Voiture:</p>
            {selectedDriver.car_photo ? <a href={selectedDriver.car_photo} target="_blank"><img src={selectedDriver.car_photo} style={{ width: "100%", borderRadius: 12 }} /></a> : <p style={{ color: "red", background: "#FFECEC", padding: 10, borderRadius: 10 }}>⚠️ ما كايناش تصويرة Voiture</p>}
            <button onClick={() => setSelectedDriver(null)} style={{ width: "100%", marginTop: 14, background: "#0A0F1E", color: "white", padding: 12, border: 0, borderRadius: 12 }}>إغلاق</button>
          </div>
        </div>
      )}
    </div>
  );
}
