import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const BG = "#FFF8EC";
const CARD = "#FFFFFF";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";

export default function App() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState("fr");

  const T = {
    fr: { title: "Admin Go Transfer 🔐", subtitle: "Gérez toutes les réservations", total: "Total", pending: "En attente", accepted: "Acceptées", revenue: "Revenu", all: "Toutes", new: "Nouvelle", accept: "✅ Accepter", decline: "❌ Refuser", done: "✅ Terminée", call: "📞 Appeler", wa: "💬 WhatsApp", noBooking: "Aucune réservation", refresh: "🔄 Actualiser", del: "🗑️ Supprimer" },
    ar: { title: "أدمن Go Transfer 🔐", subtitle: "دير جميع الحجوزات", total: "المجموع", pending: "في الانتظار", accepted: "مقبولة", revenue: "المداخيل", all: "الكل", new: "جديدة", accept: "✅ قبول", decline: "❌ رفض", done: "✅ سالات", call: "📞 عيط", wa: "💬 واتساب", noBooking: "حتى حجز ما كاين", refresh: "🔄 تحديث", del: "🗑️ مسح" },
    en: { title: "Admin Go Transfer 🔐", subtitle: "Manage all bookings", total: "Total", pending: "Pending", accepted: "Accepted", revenue: "Revenue", all: "All", new: "New", accept: "✅ Accept", decline: "❌ Decline", done: "✅ Done", call: "📞 Call", wa: "💬 WhatsApp", noBooking: "No bookings", refresh: "🔄 Refresh", del: "🗑️ Delete" }
  }[lang];

  async function load() {
    setLoading(true);
    const { data } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    if (data) setBookings(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  }

  async function deleteBooking(id) {
    if (!window.confirm("واش متأكد بغيتي تمسح هاد الطلبية؟")) return;
    const { error } = await supabase.from("customer_bookings").delete().eq("id", id);
    if (error) { alert("Error: " + error.message); return; }
    setBookings(prev => prev.filter(b => b.id !== id));
    alert("✅ تمسحات");
  }

  const filtered = filter === "All" ? bookings : bookings.filter(b => b.status === filter);
  const totalRevenue = bookings.filter(b => b.status !== "Declined").reduce((s, b) => s + (Number(b.price) || 0), 0);
  const pendingCount = bookings.filter(b => b.status === "Pending").length;
  const acceptedCount = bookings.filter(b => b.status === "Accepted").length;

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", paddingBottom: 30 }}>
      <div style={{ background: GRAD, padding: "20px 18px 24px", borderRadius: "0 0 28px 28px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 900 }}>{T.title}</div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>{T.subtitle}</div>
          </div>
          <div style={{ display: "flex", gap: 6, background: "white", padding: 3, borderRadius: 12 }}>
            {["fr","ar","en"].map(c => (
              <button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : DARK, fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 12 }}>{c}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, maxWidth: 900, margin: "16px auto 0" }}>
          {[
            { l: T.total, v: bookings.length, e: "📋" },
            { l: T.pending, v: pendingCount, e: "⏳" },
            { l: T.accepted, v: acceptedCount, e: "✅" },
            { l: T.revenue, v: totalRevenue + " MAD", e: "💰" },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.95)", color: DARK, padding: 14, borderRadius: 16, textAlign: "center" }}>
              <div style={{ fontSize: 20 }}>{s.e}</div>
              <div style={{ fontSize: 22, fontWeight: 900 }}>{s.v}</div>
              <div style={{ fontSize: 11, color: "#888" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "16px auto", padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          {["All", "Pending", "Accepted", "Declined", "Done"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "10px 16px", borderRadius: 20, border: filter === f ? "2px solid " + GOLD : "1px solid #F5E6D0", background: filter === f ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>
              {f === "All" ? T.all : f === "Pending" ? T.pending : f === "Accepted" ? T.accepted : f}
            </button>
          ))}
          <button onClick={load} style={{ marginLeft: "auto", padding: "10px 16px", borderRadius: 20, border: 0, background: DARK, color: "white", fontWeight: 800, cursor: "pointer" }}>{T.refresh}</button>
        </div>

        {loading && <div style={{ textAlign: "center", padding: 30 }}>⏳ Loading...</div>}
        {!loading && filtered.length === 0 && <div style={{ textAlign: "center", padding: 30, background: CARD, borderRadius: 20 }}>{T.noBooking}</div>}

        {filtered.map(b => (
          <div key={b.id} style={{ background: CARD, borderRadius: 20, padding: 16, marginBottom: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
              <b style={{ fontSize: 16 }}>{b.pickup} → {b.dropoff}</b>
              <b style={{ color: GOLD, fontSize: 18 }}>{b.price} MAD</b>
            </div>
            <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>
              👤 {b.name} • 📱 {b.phone} • 📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b.passengers} • 💵 {b.payment_method || "Cash"}
            </div>
            <div style={{ marginTop: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 800, padding: "4px 10px", borderRadius: 20, background: b.status === "Pending" ? "#FFF4E6" : b.status === "Accepted" ? "#E6F7F3" : b.status === "Declined" ? "#FEE2E2" : "#F0F0F0", color: b.status === "Pending" ? GOLD : b.status === "Accepted" ? TEAL : b.status === "Declined" ? "#EF4444" : "#888" }}>
                {b.status} {b.status === "Pending" ? "• " + T.new : ""}
              </span>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              {b.status === "Pending" && (
                <>
                  <button onClick={() => updateStatus(b.id, "Accepted")} style={{ flex: 1, background: "#22C55E", color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.accept}</button>
                  <button onClick={() => updateStatus(b.id, "Declined")} style={{ flex: 1, background: "#F5F5F5", padding: 12, border: 0, borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{T.decline}</button>
                </>
              )}
              {b.status === "Accepted" && (
                <button onClick={() => updateStatus(b.id, "Done")} style={{ flex: 1, background: TEAL, color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.done}</button>
              )}
              <a href={`https://wa.me/${String(b.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello " + b.name + ", Go Transfer: " + b.pickup + " -> " + b.dropoff + " - " + b.price + " MAD")}`} target="_blank" rel="noreferrer" style={{ flex: 1, background: "#25D366", color: "white", padding: 12, borderRadius: 12, fontWeight: 900, textAlign: "center", textDecoration: "none" }}>{T.wa}</a>
              <a href={`tel:${b.phone}`} style={{ flex: 1, background: DARK, color: "white", padding: 12, borderRadius: 12, fontWeight: 900, textAlign: "center", textDecoration: "none" }}>{T.call}</a>
              <button onClick={() => deleteBooking(b.id)} style={{ flex: 1, background: "#FEE2E2", color: "#EF4444", padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.del}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
