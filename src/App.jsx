import { useState } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const RIB = "230 411 3615904211014000 95";
const ANIM = "@keyframes float{0%{transform:translateY(0)}50%{transform:translateY(-8px)}100%{transform:translateY(0)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}} .float{animation:float 3s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .morocco-bg{background:linear-gradient(120deg,#0A1F3D,#C1272D,#FFCC33,#1E5B4A,#0A1F3D);background-size:300% 300%;animation:grad 10s ease infinite}";

const T = {
  FR: {
    badge: "🇲🇦 TRANSFERT PRIVE AU MAROC",
    title1: "Votre Trajet au",
    title2: "Maroc",
    title3: "est Prêt.",
    sub: "Choisissez la voiture exacte pour votre voyage. D'Agadir à Marrakech, Taghazout, Essaouira.",
    bookTitle: "Réservez votre trajet",
    bookSub: "30 secondes • Sans prépaiement",
    from: "📍 DEPART - AU MAROC",
    to: "🏁 DESTINATION - AU MAROC",
    date: "📅 DATE",
    time: "🕐 HEURE",
    chooseCar: "🚗 CHOISISSEZ VOTRE VOITURE",
    chooseDriver: "👨‍✈️ CHOISISSEZ VOTRE CHAUFFEUR",
    passengers: "👥 PASSAGERS",
    luggage: "🧳 BAGAGES",
    name: "👤 NOM COMPLET",
    phone: "📱 WHATSAPP",
    payment: "💳 MODE DE PAIEMENT - VIREMENT 15%",
    payArrival: "💵 Payer à l'arrivée",
    payArrivalSub: "Payer tout au chauffeur",
    virement: "🏦 Virement 15%",
    virementSub: "Payer seulement 15% maintenant",
    total: "TOTAL • PRIX FIXE",
    bookBtn: "Réserver Maintenant → 🚀",
    bookVirement: "Réserver avec 15% Virement → 🏦",
    fleet: "Notre Flotte au Maroc 🇲🇦",
    joinTitle: "Vous avez une voiture au Maroc?",
    joinSub: "Gagnez avec nous.",
    joinForm: "Rejoindre comme Chauffeur 🚖",
    joinBtn: "Rejoindre l'Équipe Maroc → 💬",
    booked: "Réservé! ✅",
    thanks: "Merci",
    confirmWa: "💬 Confirmer sur WhatsApp",
    sendReceipt: "📤 Envoyer le Reçu sur WhatsApp",
    another: "Réserver un autre →",
    virementBoxTitle: "🏦 Virement Bancaire - Acompte 15%",
    amountPay: "Montant à payer:",
    restPay: "Reste à payer:",
    steps: "1. Faites le virement\n2. Envoyez le reçu sur WhatsApp\n3. On confirme en 10 min ✅",
    available: "● DISPONIBLE",
    howVirement: "🏦 Virement 15% - Comment ça marche?",
  },
  EN: {
    badge: "🇲🇦 PRIVATE TRANSFER IN MOROCCO",
    title1: "Your Ride in",
    title2: "Morocco",
    title3: "is Ready.",
    sub: "Choose the exact car for your trip. From Agadir to Marrakech, Taghazout, Essaouira.",
    bookTitle: "Book your ride",
    bookSub: "30 seconds • No prepayment",
    from: "📍 FROM - IN MOROCCO",
    to: "🏁 TO - IN MOROCCO",
    date: "📅 DATE",
    time: "🕐 TIME",
    chooseCar: "🚗 CHOOSE YOUR CAR",
    chooseDriver: "👨‍✈️ CHOOSE YOUR DRIVER",
    passengers: "👥 PASSENGERS",
    luggage: "🧳 LUGGAGE",
    name: "👤 FULL NAME",
    phone: "📱 WHATSAPP",
    payment: "💳 PAYMENT METHOD - VIREMENT 15%",
    payArrival: "💵 Pay on Arrival",
    payArrivalSub: "Pay all to driver",
    virement: "🏦 Virement 15%",
    virementSub: "Pay only 15% now",
    total: "TOTAL • FIXED PRICE",
    bookBtn: "Book Now → 🚀",
    bookVirement: "Book with 15% Virement → 🏦",
    fleet: "Our Fleet in Morocco 🇲🇦",
    joinTitle: "Have a car in Morocco?",
    joinSub: "Earn with us.",
    joinForm: "Join as a Driver 🚖",
    joinBtn: "Join Team Morocco → 💬",
    booked: "Booked! ✅",
    thanks: "Thank you",
    confirmWa: "💬 Confirm on WhatsApp",
    sendReceipt: "📤 Send Receipt on WhatsApp",
    another: "Book another →",
    virementBoxTitle: "🏦 Virement Bancaire - 15% Deposit",
    amountPay: "Amount to pay:",
    restPay: "Rest to pay:",
    steps: "1. Make the virement\n2. Send receipt on WhatsApp\n3. We confirm in 10 min ✅",
    available: "● AVAILABLE",
    howVirement: "🏦 Virement 15% - How it works?",
  },
  AR: {
    badge: "🇲🇦 نقل خاص في المغرب",
    title1: "رحلتك في",
    title2: "المغرب",
    title3: "جاهزة.",
    sub: "اختر السيارة المناسبة لرحلتك. من أكادير إلى مراكش، تاغزوت، الصويرة.",
    bookTitle: "احجز رحلتك",
    bookSub: "30 ثانية • بدون دفع مسبق",
    from: "📍 من - في المغرب",
    to: "🏁 إلى - في المغرب",
    date: "📅 التاريخ",
    time: "🕐 الوقت",
    chooseCar: "🚗 اختر سيارتك",
    chooseDriver: "👨‍✈️ اختر سائقك",
    passengers: "👥 المسافرون",
    luggage: "🧳 الأمتعة",
    name: "👤 الاسم الكامل",
    phone: "📱 واتساب",
    payment: "💳 طريقة الدفع - تحويل 15%",
    payArrival: "💵 الدفع عند الوصول",
    payArrivalSub: "ادفع كلشي للسائق",
    virement: "🏦 تحويل 15%",
    virementSub: "ادفع 15% فقط الآن",
    total: "المجموع • ثمن ثابت",
    bookBtn: "احجز الآن → 🚀",
    bookVirement: "احجز بتحويل 15% → 🏦",
    fleet: "أسطولنا في المغرب 🇲🇦",
    joinTitle: "عندك سيارة في المغرب؟",
    joinSub: "اربح معنا.",
    joinForm: "انضم كسائق 🚖",
    joinBtn: "انضم لفريق المغرب → 💬",
    booked: "تم الحجز! ✅",
    thanks: "شكرا",
    confirmWa: "💬 تأكيد على واتساب",
    sendReceipt: "📤 أرسل الوصل على واتساب",
    another: "احجز رحلة أخرى →",
    virementBoxTitle: "🏦 تحويل بنكي - تسبيق 15%",
    amountPay: "المبلغ للدفع:",
    restPay: "الباقي للدفع:",
    steps: "1. قم بالتحويل\n2. أرسل الوصل على واتساب\n3. نؤكد في 10 دقائق ✅",
    available: "● متوفر الآن",
    howVirement: "🏦 تحويل 15% - كيفاش؟",
  }
};

const VEHICLES = [
  { id: "Standard", emoji: "🚗", car: "Dacia Logan - Sedan", bg: "linear-gradient(135deg,#3B82F6,#0A1F3D)", price: 150, seats: "3 Passagers • 2 Bagages", desc: "Transfert Aéroport Économique", place: "📍 Aéroport Agadir → Agadir Ville • Inezgane" },
  { id: "Family", emoji: "🚐", car: "Renault Trafic - Van 9 Places", bg: "linear-gradient(135deg,#FF8A00,#C1272D)", price: 220, seats: "8 Passagers • 8 Bagages", desc: "Familles & Groupes Touristiques", place: "📍 Agadir → Taghazout • Tamraght • Essaouira" },
  { id: "VIP", emoji: "👑", car: "Mercedes V-Class - Van Luxe", bg: "linear-gradient(135deg,#111,#555,#C0C0C0)", price: 280, seats: "7 Passagers • Cuir • VIP", desc: "Luxe & Affaires", place: "📍 Agadir → Marrakech • Casablanca • Essaouira" },
];

export default function App() {
  const [lang, setLang] = useState("FR");
  const t = T[lang];
  const [pickup, setPickup] = useState("Agadir Airport (AGA)");
  const [dropoff, setDropoff] = useState("Agadir");
  const [travel_date, setTravelDate] = useState("2026-12-10");
  const [travel_time, setTravelTime] = useState("11:00");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [vehicle, setVehicle] = useState("Standard");
  const [driver, setDriver] = useState("Any Driver");
  const [payment, setPayment] = useState("Pay on Arrival");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const selected = VEHICLES.find(v => v.id === vehicle) || VEHICLES[0];
  const price = selected.price;
  const deposit = Math.round(price * 0.15);
  const rest = price - deposit;

  const [dName, setDName] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dCity, setDCity] = useState("Agadir");
  const [dCar, setDCar] = useState("");
  const [dExp, setDExp] = useState("2+ ans");
  const [dDone, setDDone] = useState(false);
  const [dLoading, setDLoading] = useState(false);

  async function handleBook(e) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date, travel_time, passengers: Number(passengers), luggage: Number(luggage), name, phone, email: email || null, price, status: "Pending", driver: driver, payment_method: payment }]);
    setLoading(false);
    if (res.error) setError(res.error.message);
    else setDone(true);
  }

  async function handleJoinDriver(e) {
    e.preventDefault();
    setDLoading(true);
    const msg = "Bonjour! Je veux rejoindre GO TRANSFER comme chauffeur. Nom: " + dName + " - Tel: " + dPhone + " - Ville: " + dCity + " - Voiture: " + dCar + " - Exp: " + dExp;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
    setDLoading(false);
    setDDone(true);
  }

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Bonjour GO TRANSFER! Je veux réserver " + selected.car + " de " + pickup + " à " + dropoff);
  const waReceipt = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Bonjour! J'ai réservé " + selected.car + " de " + pickup + " à " + dropoff + " le " + travel_date + ". Nom: " + name + ". J'ai payé " + deposit + " MAD par Virement au RIB " + RIB + ". Voici mon reçu.");

  if (done) return (
    <div className="morocco-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 520, width: "100%", padding: 30, borderRadius: 28, textAlign: "center" }}>
        <div style={{ background: selected.bg, padding: 24, borderRadius: 18, fontSize: 64 }}>{selected.emoji}</div>
        <h1>{t.booked}</h1>
        <p style={{ color: "#666" }}>{t.thanks} <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} à {travel_time}<br /><b>{selected.car}</b></p>
        {payment === "Virement 15%" ? (
          <div style={{ background: "#FFF8E1", border: "1px dashed #FFCC33", padding: 16, borderRadius: 16, fontSize: 13, lineHeight: 1.6, textAlign: "left" }}>
            <b>{t.virementBoxTitle}</b><br /><b>RIB:</b> {RIB}<br /><b>{t.amountPay}</b> <b>{deposit} MAD</b><br /><b>{t.restPay}</b> {rest} MAD<br /><br />{t.steps}
          </div>
        ) : (
          <div style={{ background: "linear-gradient(90deg,#0A1F3D,#FFCC33)", color: "white", padding: 16, borderRadius: 16, fontSize: 26, fontWeight: 900 }}>{price} MAD</div>
        )}
        <a href={payment === "Virement 15%" ? waReceipt : waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 14 }}>{payment === "Virement 15%" ? t.sendReceipt : t.confirmWa}</a>
        <button onClick={() => setDone(false)} style={{ marginTop: 14, background: "none", border: 0, color: "#888", cursor: "pointer" }}>{t.another}</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: "#FFF8EE", color: "#111", direction: lang === "AR" ? "rtl" : "ltr" }}>
      <style>{ANIM}</style>
      <div className="morocco-bg" style={{ padding: "16px 20px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ color: "white", fontSize: 26, fontWeight: 900 }}>GO<span style={{ color: "#FFCC33" }}>TRANSFER</span> <span style={{ fontSize: 11, background: "#FFCC33", color: "#111", padding: "4px 10px", borderRadius: 20 }}>🇲🇦 MOROCCO</span></div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ display: "flex", background: "rgba(255,255,255,0.2)", padding: 4, borderRadius: 30 }}>
              {["FR", "EN", "AR"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{ padding: "8px 14px", borderRadius: 20, border: 0, background: lang === l ? "white" : "transparent", color: lang === l ? "#111" : "white", fontWeight: 900, cursor: "pointer", fontSize: 12 }}>{l === "FR" ? "🇫🇷 FR" : l === "EN" ? "🇬🇧 EN" : "🇲🇦 عربي"}</button>
              ))}
            </div>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ background: "#25D366", color: "white", padding: "10px 16px", borderRadius: 30, textDecoration: "none", fontWeight: 900, fontSize: 13 }}>💬 +212 695 205 007</a>
          </div>
        </div>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "34px 0 52px", alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 300, color: "white" }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.15)", padding: "9px 15px", borderRadius: 30, fontSize: 12, fontWeight: 800 }}>{t.badge}</div>
            <h1 style={{ fontSize: 52, lineHeight: 1.02, margin: "18px 0 12px", fontWeight: 900 }}>{t.title1}<br /><span style={{ color: "#FFCC33" }}>{t.title2}</span><br />{t.title3}</h1>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>{t.sub}</p>
            <div style={{ marginTop: 20, maxWidth: 460, borderRadius: 20, overflow: "hidden", border: "3px solid white", background: selected.bg, padding: 24, textAlign: "center" }}>
              <div className="float" style={{ fontSize: 90 }}>{selected.emoji}</div>
              <div style={{ background: "white", color: "#111", padding: "14px 16px", borderRadius: 14, marginTop: 16, textAlign: "left" }}>
                <b style={{ fontSize: 18 }}>{selected.car}</b>
                <div style={{ fontSize: 12, color: "#888" }}>{selected.seats} • {selected.desc}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#0A1F3D", marginTop: 3 }}>{selected.place}</div>
                <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ background: "#E6F7EE", color: "#0A7A4A", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{t.available}</span><b style={{ fontSize: 22, color: "#C1272D" }}>{price} MAD</b></div>
              </div>
            </div>
            <div style={{ marginTop: 16, background: "rgba(255,255,255,0.12)", padding: 16, borderRadius: 16 }}>
              <b>{t.howVirement}</b>
              <div style={{ fontSize: 13, lineHeight: 1.6, marginTop: 6, whiteSpace: "pre-line" }}>{t.steps}<br />RIB: <b>{RIB}</b></div>
            </div>
          </div>
          <form style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.4)", width: "100%", maxWidth: 540, color: "#111", direction: "ltr" }} onSubmit={handleBook}>
            <h2 style={{ margin: 0, fontSize: 22 }}>{t.bookTitle} 🎯</h2>
            <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>{t.bookSub}</p>
            <div style={{ height: 14 }} />
            <label style={label}>{t.from}</label>
            <input style={input} value={pickup} onChange={e => setPickup(e.target.value)} />
            <label style={label}>{t.to}</label>
            <input style={input} value={dropoff} onChange={e => setDropoff(e.target.value)} />
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>{t.date}</label><input style={input} type="date" value={travel_date} onChange={e => setTravelDate(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>{t.time}</label><input style={input} type="time" value={travel_time} onChange={e => setTravelTime(e.target.value)} /></div>
            </div>
            <label style={label}>{t.chooseCar}</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 15px" }}>
              {VEHICLES.map(v => (
                <button key={v.id} type="button" onClick={() => setVehicle(v.id)} style={{ flex: 1, padding: "12px 6px", borderRadius: 16, border: vehicle === v.id ? "3px solid #0A1F3D" : "1px solid #E8E8E8", background: vehicle === v.id ? v.bg : "white", color: vehicle === v.id ? "white" : "#111", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
                  <div style={{ fontSize: 42 }}>{v.emoji}</div>
                  <div style={{ marginTop: 6, fontSize: 13 }}>{v.id === "Standard" ? "🚗 Standard" : v.id === "Family" ? "🚐 Family" : "👑 VIP"}</div>
                  <div style={{ fontSize: 10, lineHeight: 1.3, minHeight: 26 }}>{v.car}</div>
                  <div style={{ fontSize: 11, marginTop: 3, fontWeight: 900 }}>{v.price} MAD</div>
                </button>
              ))}
            </div>
            <label style={label}>{t.chooseDriver}</label>
            <select value={driver} onChange={e => setDriver(e.target.value)} style={input}>
              <option>Any Driver</option>
              <option>Ayoub Lamoiden - Agadir</option>
              <option>Youssef El Idrissi - Marrakech</option>
              <option>Karim Benali - Taghazout</option>
            </select>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}><label style={label}>{t.passengers}</label><input style={input} type="number" min="1" value={passengers} onChange={e => setPassengers(e.target.value)} /></div>
              <div style={{ flex: 1 }}><label style={label}>{t.luggage}</label><input style={input} type="number" min="0" value={luggage} onChange={e => setLuggage(e.target.value)} /></div>
            </div>
            <label style={label}>{t.name}</label>
            <input style={input} value={name} onChange={e => setName(e.target.value)} placeholder="AYOUB LAMOIDEN" required />
            <label style={label}>{t.phone}</label>
            <input style={input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+212 6 95 20 50 07" required />
            <label style={label}>{t.payment}</label>
            <div style={{ display: "flex", gap: 8, margin: "7px 0 12px" }}>
              <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: "14px 8px", borderRadius: 14, border: payment === "Pay on Arrival" ? "2px solid #0A1F3D" : "1px solid #E8E8E8", background: payment === "Pay on Arrival" ? "#E6F7EE" : "white", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{t.payArrival}<br /><span style={{ fontSize: 11, fontWeight: 400 }}>{t.payArrivalSub} {price} MAD</span></button>
              <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: "14px 8px", borderRadius: 14, border: payment === "Virement 15%" ? "2px solid #FFCC33" : "1px solid #E8E8E8", background: payment === "Virement 15%" ? "#FFF8E1" : "white", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{t.virement}<br /><span style={{ fontSize: 11, fontWeight: 400 }}>{t.virementSub} {deposit} MAD</span></button>
            </div>
            {payment === "Virement 15%" && (
              <div style={{ background: "#FFF8E1", border: "1px dashed #FFCC33", padding: 16, borderRadius: 14, marginBottom: 14, fontSize: 13, lineHeight: 1.7 }}>
                <b>{t.virementBoxTitle}</b><br /><b>RIB:</b> {RIB}<br /><b>{t.amountPay}</b> <b>{deposit} MAD</b><br /><b>{t.restPay}</b> {rest} MAD<br /><br />{t.steps}
              </div>
            )}
            <div style={{ background: "linear-gradient(90deg,#0A1F3D,#C1272D,#FFCC33)", color: "white", padding: "16px 18px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "4px 0 14px" }}>
              <div><div style={{ fontSize: 11, fontWeight: 800, color: "#FFCC33" }}>{t.total}</div><div style={{ fontSize: 12 }}>{payment === "Virement 15%" ? deposit + " MAD now • " + rest + " MAD later" : price + " MAD on arrival"}</div></div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{payment === "Virement 15%" ? deposit + " MAD" : price + " MAD"}</div>
            </div>
            {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
            <button style={{ width: "100%", background: "linear-gradient(90deg,#0A1F3D,#FFCC33)", color: "white", padding: 17, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer" }} disabled={loading}>{loading ? "..." : payment === "Virement 15%" ? t.bookVirement : t.bookBtn}</button>
          </form>
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "24px 20px 10px" }}>
        <h2 style={{ fontSize: 26, margin: "0 0 4px" }}>{t.fleet}</h2>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {VEHICLES.map(v => (
            <div key={v.id} style={{ flex: 1, minWidth: 240, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
              <div style={{ background: v.bg, padding: "28px 0", textAlign: "center", fontSize: 72 }}>{v.emoji}</div>
              <div style={{ padding: 16 }}><b>{v.car}</b><p style={{ color: "#777", fontSize: 13, margin: "6px 0" }}>{v.desc}<br />{v.seats}</p><p style={{ fontSize: 12, fontWeight: 800, color: "#0A1F3D" }}>{v.place}</p><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}><b style={{ color: "#C1272D", fontSize: 18 }}>{v.price} MAD</b><button onClick={() => { setVehicle(v.id); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ padding: "9px 14px", borderRadius: 12, border: 0, background: "#0A1F3D", color: "white", fontWeight: 800, cursor: "pointer" }}>Choose →</button></div></div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 20px 34px" }}>
        <div style={{ background: "linear-gradient(135deg,#0A1F3D,#C1272D)", borderRadius: 28, padding: 28, display: "flex", gap: 28, flexWrap: "wrap", color: "white" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <span style={{ background: "#FFCC33", color: "#111", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 900 }}>🚀 JOIN</span>
            <h2 style={{ fontSize: 32, lineHeight: 1.1, margin: "16px 0 10px" }}>{t.joinTitle}<br /><span style={{ color: "#FFCC33" }}>{t.joinSub}</span></h2>
            <p style={{ color: "#E8D5D5" }}>Agadir, Marrakech, Taghazout, Essaouira & Casablanca.</p>
          </div>
          <form onSubmit={handleJoinDriver} style={{ flex: 1, minWidth: 300, background: "white", color: "#111", borderRadius: 22, padding: 24, direction: "ltr" }}>
            {dDone ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}><div style={{ fontSize: 58 }}>🎉</div><h3>Welcome!</h3><button type="button" onClick={() => setDDone(false)} style={{ marginTop: 10, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Add another →</button></div>
            ) : (
              <div>
                <h3 style={{ margin: "0 0 4px" }}>{t.joinForm}</h3>
                <label style={label}>{t.name}</label><input style={input} value={dName} onChange={e => setDName(e.target.value)} placeholder="Nom complet" required />
                <label style={label}>{t.phone}</label><input style={input} value={dPhone} onChange={e => setDPhone(e.target.value)} placeholder="+212 6 XX XX XX XX" required />
                <div style={{ display: "flex", gap: 12 }}><div style={{ flex: 1 }}><label style={label}>📍 Ville</label><select value={dCity} onChange={e => setDCity(e.target.value)} style={input}><option>Agadir</option><option>Marrakech</option><option>Taghazout</option><option>Essaouira</option><option>Casablanca</option></select></div><div style={{ flex: 1 }}><label style={label}>⭐ Expérience</label><select value={dExp} onChange={e => setDExp(e.target.value)} style={input}><option>Moins d'1 an</option><option>2+ ans</option><option>5+ ans</option><option>10+ ans</option></select></div></div>
                <label style={label}>🚗 Votre Voiture</label><input style={input} value={dCar} onChange={e => setDCar(e.target.value)} placeholder="Ex: Dacia Logan, Renault Trafic..." required />
                <button style={{ width: "100%", background: "#0A1F3D", color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }} disabled={dLoading}>{dLoading ? "..." : t.joinBtn}</button>
              </div>
            )}
          </form>
        </div>
      </div>
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 68, height: 68, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
