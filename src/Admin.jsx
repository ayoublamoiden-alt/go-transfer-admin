import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const CARD = { background: "#FFFFFF", borderRadius: 20, padding: 16, boxShadow: "0 8px 20px rgba(0,0,0,0.08)", border: "1px solid #A5F3FC" };
const BTN_GREEN = { flex: 1, background: "#22C55E", color: "white", border: "none", padding: 14, borderRadius: 14, fontWeight: 800, cursor: "pointer" };
const BTN_RED = { flex: 1, background: "#EF4444", color: "white", border: "none", padding: 14, borderRadius: 14, fontWeight: 800, cursor: "pointer" };
const BTN_DARK = { width: "100%", background: "linear-gradient(180deg,#0B3D2E,#0F766E,#2DD4BF)", color: "white", border: "none", padding: 14, borderRadius: 14, fontWeight: 800, cursor: "pointer" };

export default function Admin({ onBack }) {
  const [drivers, setDrivers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("pending");
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    const { data: d } = await supabase.from("drivers").select("*").order("created_at", { ascending: false });
    if (d) setDrivers(d);
    alert("Drivers: " + (d ? d.length : 0));
    alert("Drivers: " + (d ? d.length : 0));
    const { data: b } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false }).limit(50);
    if (b) setBookings(b);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
    const ch = supabase.channel("admin-drivers")
      .on("postgres_changes", { event: "*", schema: "public", table: "drivers" }, () => fetchAll())
      .on("postgres_changes", { event: "*", schema: "public", table: "customer_bookings" }, () => fetchAll())
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  const approve = async (id) => {
    const { error } = await supabase.from("drivers").update({ status: "approved" }).eq("id", id);
    if (error) return alert(error.message);
    setDrivers(prev => prev.map(x => x.id === id ? { ...x, status: "approved" } : x));
    alert("Chauffeur approuve - Daba y9der ykhdem");
  };

  const reject = async (id) => {
    if (!window.confirm("Refuser ce chauffeur ?")) return;
    const { error } = await supabase.from("drivers").update({ status: "rejected" }).eq("id", id);
    if (error) return alert(error.message);
    setDrivers(prev => prev.map(x => x.id === id ? { ...x, status: "rejected" } : x));
    alert("Chauffeur refuse");
  };

  const block = async (id) => {
    const { error } = await supabase.from("drivers").update({ status: "blocked", is_online: false }).eq("id", id);
    if (error) return alert(error.message);
    setDrivers(prev => prev.map(x => x.id === id ? { ...x, status: "blocked" } : x));
  };

  const unblock = async (id) => {
    const { error } = await supabase.from("drivers").update({ status: "approved" }).eq("id", id);
    if (error) return alert(error.message);
    setDrivers(prev => prev.map(x => x.id === id ? { ...x, status: "approved" } : x));
  };

  const pending = drivers.filter(d => d.status === "pending");
  const approved = drivers.filter(d => d.status === "approved");
  const rejected = drivers.filter(d => d.status === "rejected");
  const blocked = drivers.filter(d => d.status === "blocked");
  const totalRevenue = bookings.filter(b => b.status !== "Cancelled").reduce((s, b) => s + Number(b.price || 0), 0);
  const totalCommission = Math.round(totalRevenue * 0.15);

  if (loading) return <div style={{ padding: 20, textAlign: "center" }}>Chargement Admin...</div>;

  return (
    <div style={{ padding: 16, background: "#E0F2FE", minHeight: "100vh", paddingBottom: 120 }}>
      <button onClick={onBack} style={{ background: "white", border: "1px solid #A5F3FC", padding: "10px 18px", borderRadius: 99, fontWeight: 800 }}>Retour</button>
      <h2 style={{ color: "#0B3D2E", marginTop: 14 }}>🛡️ Admin - GO TRANSFER</h2>
      <p style={{ color: "#666", fontSize: 14 }}>Nta li مسؤول - Nta li kat9bel wla katrefed les chauffeurs</p>

      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ ...CARD, flex: 1, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#0B3D2E" }}>{pending.length}</div><div style={{ fontSize: 12, color: "#666" }}>En attente</div></div>
        <div style={{ ...CARD, flex: 1, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#22C55E" }}>{approved.length}</div><div style={{ fontSize: 12, color: "#666" }}>Approuves</div></div>
        <div style={{ ...CARD, flex: 1, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#0B3D2E" }}>{bookings.length}</div><div style={{ fontSize: 12, color: "#666" }}>Courses</div></div>
        <div style={{ ...CARD, flex: 1, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#0B3D2E" }}>{totalCommission} DH</div><div style={{ fontSize: 12, color: "#666" }}>Commission 15%</div></div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button onClick={() => setTab("pending")} style={{ flex: 1, background: tab === "pending" ? "#0B3D2E" : "white", color: tab === "pending" ? "white" : "#0B3D2E", border: "1px solid #A5F3FC", padding: 12, borderRadius: 99, fontWeight: 800 }}>En attente ({pending.length})</button>
        <button onClick={() => setTab("approved")} style={{ flex: 1, background: tab === "approved" ? "#0B3D2E" : "white", color: tab === "approved" ? "white" : "#0B3D2E", border: "1px solid #A5F3FC", padding: 12, borderRadius: 99, fontWeight: 800 }}>Approuves ({approved.length})</button>
        <button onClick={() => setTab("bookings")} style={{ flex: 1, background: tab === "bookings" ? "#0B3D2E" : "white", color: tab === "bookings" ? "white" : "#0B3D2E", border: "1px solid #A5F3FC", padding: 12, borderRadius: 99, fontWeight: 800 }}>Courses</button>
      </div>

      {tab === "pending" && (
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {pending.length === 0 && <div style={CARD}>Aucun chauffeur en attente - Kolchi m9ad</div>}
          {pending.map(d => (
            <div key={d.id} style={CARD}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <b style={{ fontSize: 18 }}>{d.name}</b>
                <span style={{ background: "#FEF3C7", padding: "6px 12px", borderRadius: 99, fontSize: 12, fontWeight: 800 }}>En attente</span>
              </div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>{d.phone} - {d.vehicle} - Plaque {d.plate}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{new Date(d.created_at).toLocaleString()}</div>
              {d.photo_url && <><div style={{ fontWeight: 800, fontSize: 13, marginTop: 12 }}>Photo Profil</div><img src={d.photo_url} style={{ width: "100%", borderRadius: 12, marginTop: 6 }} /></>}
              {d.cin_image && <><div style={{ fontWeight: 800, fontSize: 13, marginTop: 12 }}>CIN</div><img src={d.cin_image} style={{ width: "100%", borderRadius: 12, marginTop: 6 }} /></>}
              {d.license_image && <><div style={{ fontWeight: 800, fontSize: 13, marginTop: 12 }}>Permis</div><img src={d.license_image} style={{ width: "100%", borderRadius: 12, marginTop: 6 }} /></>}
              {d.car_image && <><div style={{ fontWeight: 800, fontSize: 13, marginTop: 12 }}>Voiture</div><img src={d.car_image} style={{ width: "100%", borderRadius: 12, marginTop: 6 }} /></>}
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button onClick={() => approve(d.id)} style={BTN_GREEN}>Approuver ✓</button>
                <button onClick={() => reject(d.id)} style={BTN_RED}>Refuser ✕</button>
              </div>
            </div>
          ))}
          {rejected.length > 0 && <h3 style={{ color: "#0B3D2E" }}>Refuses</h3>}
          {rejected.map(d => (
            <div key={d.id} style={{ ...CARD, opacity: 0.7 }}><b>{d.name}</b><div style={{ fontSize: 13, color: "#666" }}>{d.phone} - {d.vehicle} - Refuse</div></div>
          ))}
          {blocked.length > 0 && <h3 style={{ color: "#0B3D2E" }}>Bloques</h3>}
          {blocked.map(d => (
            <div key={d.id} style={{ ...CARD, opacity: 0.7 }}><b>{d.name}</b><div style={{ fontSize: 13, color: "#666" }}>{d.phone} - Bloque</div><button onClick={() => unblock(d.id)} style={{ ...BTN_DARK, marginTop: 10 }}>Debloquer</button></div>
          ))}
        </div>
      )}

      {tab === "approved" && (
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {approved.length === 0 && <div style={CARD}>Aucun chauffeur approuve</div>}
          {approved.map(d => (
            <div key={d.id} style={{ ...CARD, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><b>{d.name}</b><div style={{ fontSize: 13, color: "#666" }}>{d.phone} - {d.vehicle} - {d.plate} - {d.is_online ? "🟢 Online" : "🔴 Offline"}</div></div>
              <button onClick={() => block(d.id)} style={{ background: "#EF4444", color: "white", border: "none", padding: "10px 14px", borderRadius: 99, fontWeight: 800 }}>Bloquer</button>
            </div>
          ))}
        </div>
      )}

      {tab === "bookings" && (
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {bookings.map(b => (
            <div key={b.id} style={CARD}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b>{b.pickup} → {b.dropoff}</b><b>{b.price} DH</b></div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>{b.name} - {b.phone} - {b.travel_date} {b.travel_time} - {b.status} - Code {b.track_code}</div>
              <div style={{ fontSize: 12, color: "#888" }}>Chauffeur: {b.driver_name || "Pas encore"} - Commission: {Math.round(Number(b.price || 0) * 0.15)} DH</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
