import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const RIB = "230 411 3615904211014000 95";
const BG = "#0A1F3D";
const GOLD = "#FFCC33";
const ANIM = "@keyframes float{0%{transform:translateY(0)}50%{transform:translateY(-8px)}100%{transform:translateY(0)}} @keyframes waPulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,0.6)}70%{box-shadow:0 0 0 22px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}} @keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}} @keyframes pop{from{transform:scale(0.9);opacity:0}to{transform:scale(1);opacity:1}} .float{animation:float 3s ease-in-out infinite} .waBtn{animation:waPulse 1.8s infinite} .menuSlide{animation:slideIn 0.3s ease} .pop{animation:pop 0.25s ease}";

const T = {
  FR: { badge: "🇲🇦 TRANSFERT PRIVE AU MAROC", title1: "Votre Trajet au", title2: "Maroc", title3: "est Prêt.", sub: "Choisissez la voiture exacte. D'Agadir à Marrakech, Taghazout, Essaouira.", bookTitle: "Réservez votre trajet", bookSub: "30 secondes • Sans prépaiement", from: "📍 DEPART", to: "🏁 DESTINATION", date: "📅 DATE", time: "🕐 HEURE", chooseCar: "🚗 CHOISISSEZ VOTRE VOITURE", chooseDriver: "👨‍✈️ CHOISISSEZ VOTRE CHAUFFEUR", passengers: "👥 PASSAGERS", luggage: "🧳 BAGAGES", name: "👤 NOM COMPLET", phone: "📱 WHATSAPP", payment: "💳 MODE DE PAIEMENT - VIREMENT 15%", payArrival: "💵 Payer à l'arrivée", virement: "🏦 Virement 15%", total: "TOTAL • PRIX FIXE", bookBtn: "Réserver Maintenant → 🚀", bookVirement: "Réserver avec 15% Virement → 🏦", fleet: "Notre Flotte au Maroc 🇲🇦", joinTitle: "Vous avez une voiture au Maroc?", joinSub: "Gagnez avec nous.", joinForm: "Rejoindre comme Chauffeur 🚖", joinBtn: "Rejoindre l'Équipe Maroc → 💬", booked: "Réservé! ✅", thanks: "Merci", confirmWa: "💬 Confirmer sur WhatsApp", sendReceipt: "📤 Envoyer le Reçu sur WhatsApp", another: "Réserver un autre →", installBtn: "📲 Install App", installTitle: "📲 Installer GO TRANSFER", installSub: "Sans App Store, sans Play Store - Gratuit", },
  EN: { badge: "🇲🇦 PRIVATE TRANSFER IN MOROCCO", title1: "Your Ride in", title2: "Morocco", title3: "is Ready.", sub: "Choose the exact car. From Agadir to Marrakech, Taghazout, Essaouira.", bookTitle: "Book your ride", bookSub: "30 seconds • No prepayment", from: "📍 FROM", to: "🏁 TO", date: "📅 DATE", time: "🕐 TIME", chooseCar: "🚗 CHOOSE YOUR CAR", chooseDriver: "👨‍✈️ CHOOSE YOUR DRIVER", passengers: "👥 PASSENGERS", luggage: "🧳 LUGGAGE", name: "👤 FULL NAME", phone: "📱 WHATSAPP", payment: "💳 PAYMENT - VIREMENT 15%", payArrival: "💵 Pay on Arrival", virement: "🏦 Virement 15%", total: "TOTAL • FIXED PRICE", bookBtn: "Book Now → 🚀", bookVirement: "Book with 15% Virement → 🏦", fleet: "Our Fleet in Morocco 🇲🇦", joinTitle: "Have a car in Morocco?", joinSub: "Earn with us.", joinForm: "Join as a Driver 🚖", joinBtn: "Join Team Morocco → 💬", booked: "Booked! ✅", thanks: "Thank you", confirmWa: "💬 Confirm on WhatsApp", sendReceipt: "📤 Send Receipt on WhatsApp", another: "Book another →", installBtn: "📲 Install App", installTitle: "📲 Install GO TRANSFER", installSub: "No App Store, No Play Store - Free", },
  AR: { badge: "🇲🇦 نقل خاص في المغرب", title1: "رحلتك في", title2: "المغرب", title3: "جاهزة.", sub: "اختر السيارة المناسبة. من أكادير إلى مراكش، تاغزوت، الصويرة.", bookTitle: "احجز رحلتك", bookSub: "30 ثانية • بدون دفع مسبق", from: "📍 من", to: "🏁 إلى", date: "📅 التاريخ", time: "🕐 الوقت", chooseCar: "🚗 اختر سيارتك", chooseDriver: "👨‍✈️ اختر سائقك", passengers: "👥 المسافرون", luggage: "🧳 الأمتعة", name: "👤 الاسم الكامل", phone: "📱 واتساب", payment: "💳 طريقة الدفع - تحويل 15%", payArrival: "💵 الدفع عند الوصول", virement: "🏦 تحويل 15%", total: "المجموع • ثمن ثابت", bookBtn: "احجز الآن → 🚀", bookVirement: "احجز بتحويل 15% → 🏦", fleet: "أسطولنا في المغرب 🇲🇦", joinTitle: "عندك سيارة في المغرب؟", joinSub: "اربح معنا.", joinForm: "انضم كسائق 🚖", joinBtn: "انضم لفريق المغرب → 💬", booked: "تم الحجز! ✅", thanks: "شكرا", confirmWa: "💬 تأكيد على واتساب", sendReceipt: "📤 أرسل الوصل على واتساب", another: "احجز رحلة أخرى →", installBtn: "📲 ثبّت التطبيق", installTitle: "📲 ثبّت GO TRANSFER", installSub: "بدون App Store، بدون Play Store - مجاني", },
};

const VEHICLES = [
  { id: "Standard", emoji: "🚗", car: "Dacia Logan - Sedan", bg: "linear-gradient(135deg,#3B82F6,#0A1F3D)", price: 150, seats: "3 Passagers • 2 Bagages", desc: "Transfert Aéroport", place: "📍 Agadir → Agadir Ville" },
  { id: "Family", emoji: "🚐", car: "Renault Trafic - Van 9 Places", bg: "linear-gradient(135deg,#FF8A00,#C1272D)", price: 220, seats: "8 Passagers • 8 Bagages", desc: "Familles & Groupes", place: "📍 Agadir → Taghazout • Essaouira" },
  { id: "VIP", emoji: "👑", car: "Mercedes V-Class - Van Luxe", bg: "linear-gradient(135deg,#111,#555,#C0C0C0)", price: 280, seats: "7 Passagers • Cuir • VIP", desc: "Luxe & Affaires", place: "📍 Agadir → Marrakech • Casablanca" },
];

export default function App() {
  const [lang, setLang] = useState("FR");
  const t = T[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState("client");
  const [page, setPage] = useState("home");
  const [showInstall, setShowInstall] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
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
  const [savedPlaces, setSavedPlaces] = useState(["🏠 Home - Agadir", "🏨 Hotel - Taghazout", "✈️ Airport - AGA"]);
  const [newPlace, setNewPlace] = useState("");
  const [notif, setNotif] = useState(true);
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

  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setDeferredPrompt(null);
      setShowInstall(false);
    } else {
      setShowInstall(true);
    }
  }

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

  function openPage(p) { setPage(p); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function goMode(m) { setMode(m); setMenuOpen(false); setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }

  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #E8E8E8", background: "#F9F9F7", margin: "7px 0 15px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const label = { fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#6B6B6B" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Bonjour GO TRANSFER! Je veux réserver " + selected.car + " de " + pickup + " à " + dropoff);
  const waReceipt = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Bonjour! J'ai réservé " + selected.car + " de " + pickup + " à " + dropoff + ". Nom: " + name + ". J'ai payé " + deposit + " MAD par Virement au RIB " + RIB + ". Voici mon reçu.");
  const menuItem = { width: "100%", textAlign: "left", padding: "13px 12px", borderRadius: 14, border: 0, background: "transparent", color: "white", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 12 };

  const menuLabel = lang === "FR" ? { city: "🚗 City Rides - Agadir", history: "📜 Order History", city2city: "🌍 City to City", courier: "📦 Couriers - Livraison", saved: "🔖 Saved Places", freight: "🚛 Freight", notif: "🔔 Notifications", safety: "🛡️ Safety - Sécurité", settings: "⚙️ Settings - Paramètres", support: "💬 Support - Aide", driverMode: "👨‍✈️ Driver Mode", profileName: "AYOUB LAMOIDEN", profileSub: "⭐ 5.0 • Client VIP • Agadir" } : lang === "AR" ? { city: "🚗 رحلات المدينة - أكادير", history: "📜 تاريخ الطلبات", city2city: "🌍 من مدينة لمدينة", courier: "📦 توصيل", saved: "🔖 الأماكن المحفوظة", freight: "🚛 نقل البضائع", notif: "🔔 الإشعارات", safety: "🛡️ الأمان", settings: "⚙️ الإعدادات", support: "💬 الدعم", driverMode: "👨‍✈️ وضع السائق", profileName: "AYOUB LAMOIDEN", profileSub: "⭐ 5.0 • زبون VIP • أكادير" } : { city: "🚗 City Rides - Agadir", history: "📜 Order History", city2city: "🌍 City to City", courier: "📦 Couriers", saved: "🔖 Saved Places", freight: "🚛 Freight", notif: "🔔 Notifications", safety: "🛡️ Safety", settings: "⚙️ Settings", support: "💬 Support", driverMode: "👨‍✈️ Driver Mode", profileName: "AYOUB LAMOIDEN", profileSub: "⭐ 5.0 • VIP Client • Agadir" };

  if (done) return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <style>{ANIM}</style>
      <div style={{ background: "white", maxWidth: 520, width: "100%", padding: 30, borderRadius: 28, textAlign: "center" }}>
        <div style={{ background: selected.bg, padding: 24, borderRadius: 18, fontSize: 64 }}>{selected.emoji}</div>
        <h1>{t.booked}</h1>
        <p style={{ color: "#666" }}>{t.thanks} <b>{name}</b><br />{pickup} → {dropoff}<br />{travel_date} à {travel_time}<br /><b>{selected.car}</b></p>
        {payment === "Virement 15%" ? (
          <div style={{ background: "#FFF8E1", border: "1px dashed #FFCC33", padding: 16, borderRadius: 16, fontSize: 13, lineHeight: 1.6, textAlign: "left" }}><b>🏦 Virement 15%</b><br /><b>RIB:</b> {RIB}<br /><b>Montant:</b> <b>{deposit} MAD</b><br /><b>Reste:</b> {rest} MAD</div>
        ) : (
          <div style={{ background: BG, color: "white", padding: 16, borderRadius: 16, fontSize: 26, fontWeight: 900 }}>{price} MAD</div>
        )}
        <a href={payment === "Virement 15%" ? waReceipt : waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900, marginTop: 14 }}>{payment === "Virement 15%" ? t.sendReceipt : t.confirmWa}</a>
        <button onClick={() => { setDone(false); setPage("history"); }} style={{ marginTop: 12, background: "#F0F0F0", border: 0, padding: "12px 18px", borderRadius: 12, cursor: "pointer", fontWeight: 800 }}>📜 Voir Order History →</button>
        <br /><button onClick={() => setDone(false)} style={{ marginTop: 10, background: "none", border: 0, color: "#888", cursor: "pointer" }}>{t.another}</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: "#111", direction: lang === "AR" ? "rtl" : "ltr", minHeight: "100vh" }}>
      <style>{ANIM}</style>

      {/* INSTALL MODAL */}
      {showInstall && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setShowInstall(false)}>
          <div className="pop" style={{ background: "white", maxWidth: 420, width: "100%", padding: 26, borderRadius: 24, color: "#111", direction: "ltr" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0 }}>{t.installTitle}</h3>
              <button onClick={() => setShowInstall(false)} style={{ background: "#F0F0F0", border: 0, width: 32, height: 32, borderRadius: "50%", cursor: "pointer" }}>✕</button>
            </div>
            <p style={{ color: "#666", fontSize: 13 }}>{t.installSub}</p>
            <div style={{ background: BG, color: "white", padding: 16, borderRadius: 16, display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
              <div style={{ width: 52, height: 52, background: GOLD, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 900, color: "#111" }}>GO</div>
              <div><b>GO TRANSFER</b><div style={{ fontSize: 12, color: "#AAA" }}>🇲🇦 Morocco • Gratuit • 1 MB</div><div style={{ fontSize: 11, color: GOLD }}>⭐ 5.0 • Sans App Store</div></div>
            </div>
            <div style={{ background: "#F9F9F7", padding: 16, borderRadius: 16, fontSize: 13, lineHeight: 1.8 }}>
              <b>📱 iPhone (Safari):</b><br />1. ورك على <b>Partager ⬆️</b> لتحت<br />2. اختار <b>Add to Home Screen</b><br />3. ورك <b>Add</b><br /><br />
              <b>📱 Android (Chrome):</b><br />1. ورك على <b>⋮ 3 نقاط</b> لفوق<br />2. اختار <b>Add to Home Screen / Install App</b><br />3. ورك <b>Install</b>
            </div>
            <button onClick={() => setShowInstall(false)} style={{ width: "100%", marginTop: 14, background: BG, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>Fermer - J'ai compris ✅</button>
          </div>
        </div>
      )}

      <div style={{ background: BG, padding: "12px 16px", position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setMenuOpen(true)} style={{ width: 48, height: 48, background: "#111", borderRadius: "50%", border: "2px solid white", color: "white", fontSize: 22, cursor: "pointer" }}>☰</button>
            <div style={{ color: "white", fontSize: 22, fontWeight: 900 }}>GO<span style={{ color: GOLD }}>TRANSFER</span></div>
            <span style={{ fontSize: 10, background: mode === "driver" ? GOLD : "white", color: "#111", padding: "4px 8px", borderRadius: 20, fontWeight: 900 }}>{mode === "driver" ? "👨‍✈️ DRIVER" : "🧑‍💼 CLIENT"}</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={handleInstallClick} style={{ background: GOLD, color: "#111", padding: "10px 14px", borderRadius: 30, border: 0, fontWeight: 900, fontSize: 13, cursor: "pointer" }}>{t.installBtn}</button>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ background: "#25D366", color: "white", padding: "10px 14px", borderRadius: 30, textDecoration: "none", fontWeight: 900, fontSize: 13 }}>💬 +212 695 205 007</a>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div className="menuSlide" style={{ width: 340, maxWidth: "88vw", height: "100%", background: "#111", color: "white", padding: 20, overflowY: "auto", direction: "ltr", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 900 }}>GO<span style={{ color: GOLD }}>TRANSFER</span></div>
              <button onClick={() => setMenuOpen(false)} style={{ background: "rgba(255,255,255,0.15)", color: "white", border: 0, width: 36, height: 36, borderRadius: "50%", cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0", background: "#222", padding: 12, borderRadius: 16 }}>
              <div style={{ width: 52, height: 52, background: "linear-gradient(135deg,#FFCC33,#FF6B6B)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👤</div>
              <div><b>{menuLabel.profileName}</b><div style={{ fontSize: 12, color: "#AAA" }}>{menuLabel.profileSub}</div><div style={{ fontSize: 11, color: GOLD, fontWeight: 800 }}>● {mode === "driver" ? "DRIVER MODE" : "CLIENT MODE"}</div></div>
            </div>
            <button onClick={() => { setMenuOpen(false); handleInstallClick(); }} style={{ width: "100%", padding: 14, borderRadius: 14, border: "1px solid " + GOLD, background: GOLD, color: "#111", fontWeight: 900, cursor: "pointer", marginBottom: 16 }}>📲 {t.installBtn} - Sans Store</button>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, color: "#888", marginBottom: 6 }}>🌍 LANGUE / LANGUAGE</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {["FR", "EN", "AR"].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{ flex: 1, padding: "10px 6px", borderRadius: 12, border: lang === l ? "2px solid " + GOLD : "1px solid #333", background: lang === l ? GOLD : "#222", color: lang === l ? "#111" : "white", fontWeight: 900, cursor: "pointer", fontSize: 12 }}>{l === "FR" ? "🇫🇷 FR" : l === "EN" ? "🇬🇧 EN" : "🇲🇦 عربي"}</button>
              ))}
            </div>
            <button style={menuItem} onClick={() => openPage("home")}>{menuLabel.city}</button>
            <button style={menuItem} onClick={() => openPage("history")}>{menuLabel.history} <span style={{ marginLeft: "auto", background: GOLD, color: "#111", fontSize: 10, padding: "3px 8px", borderRadius: 20, fontWeight: 900 }}>2</span></button>
            <button style={menuItem} onClick={() => openPage("city2city")}>{menuLabel.city2city}</button>
            <button style={menuItem} onClick={() => openPage("courier")}>{menuLabel.courier}</button>
            <button style={menuItem} onClick={() => openPage("saved")}>{menuLabel.saved}</button>
            <button style={menuItem} onClick={() => openPage("freight")}>{menuLabel.freight}</button>
            <button style={menuItem} onClick={() => openPage("notif")}>{menuLabel.notif} <span style={{ marginLeft: "auto", background: "#C1272D", color: "white", fontSize: 10, padding: "3px 8px", borderRadius: 20, fontWeight: 900 }}>●</span></button>
            <button style={menuItem} onClick={() => openPage("safety")}>{menuLabel.safety}</button>
            <button style={menuItem} onClick={() => openPage("settings")}>{menuLabel.settings}</button>
            <button style={menuItem} onClick={() => openPage("support")}>{menuLabel.support}</button>
            <button onClick={() => goMode(mode === "client" ? "driver" : "client")} style={{ width: "100%", marginTop: 16, padding: 16, borderRadius: 16, border: 0, background: mode === "driver" ? GOLD : "#25D366", color: mode === "driver" ? "#111" : "white", fontWeight: 900, cursor: "pointer", fontSize: 14 }}>{mode === "driver" ? "🧑‍💼 Switch to Client Mode" : "👨‍✈️ " + menuLabel.driverMode + " →"}</button>
            <div style={{ marginTop: 18, background: "#222", padding: 14, borderRadius: 14, fontSize: 12, lineHeight: 1.6 }}>
              <b>🏦 Virement 15%</b><br />RIB: {RIB}<br /><span style={{ color: "#AAA" }}>Pay 15% now, rest on arrival</span>
            </div>
            <div style={{ marginTop: "auto", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 10 }}>
                <a href={"https://wa.me/" + WHATSAPP} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 18 }}>💬</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" style={{ width: 38, height: 38, background: "#000", border: "1px solid #333", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 16, color: "white" }}>🎵</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ width: 38, height: 38, background: "#1877F2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 16, color: "white" }}>f</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ width: 38, height: 38, background: "linear-gradient(45deg,#F58529,#DD2A7B)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 16 }}>📸</a>
              </div>
              <span style={{ fontSize: 10, color: "#666" }}>v2.1 • 🇲🇦</span>
            </div>
          </div>
        </div>
      )}

      {page === "history" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <div style={{ background: "white", padding: 18, borderRadius: 20, marginBottom: 12 }}><b style={{ color: "#111" }}>Agadir Airport → Agadir</b><div style={{ color: "#888", fontSize: 13 }}>10 Dec 2026 • Dacia Logan • 150 MAD • ✅ Completed</div></div>
          <div style={{ background: "white", padding: 18, borderRadius: 20 }}><b style={{ color: "#111" }}>Agadir → Marrakech</b><div style={{ color: "#888", fontSize: 13 }}>08 Dec 2026 • Renault Trafic • 220 MAD • ✅ Completed</div></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back to Home</button>
        </div>
      )}

      {page === "city2city" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>🌍 City to City - Maroc</h2>
          {[
            { from: "Agadir → Marrakech", price: "280 MAD", time: "3h 30min" },
            { from: "Agadir → Essaouira", price: "220 MAD", time: "2h 45min" },
            { from: "Agadir → Taghazout", price: "150 MAD", time: "30min" },
            { from: "Agadir → Casablanca", price: "450 MAD", time: "6h" },
          ].map(r => (
            <div key={r.from} style={{ background: "white", padding: 18, borderRadius: 20, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><b style={{ color: "#111" }}>{r.from}</b><div style={{ color: "#888", fontSize: 13 }}>⏱️ {r.time}</div></div>
              <div style={{ textAlign: "right" }}><b style={{ color: "#C1272D" }}>{r.price}</b><br /><button onClick={() => { setDropoff(r.from.split("→")[1].trim()); setPage("home"); }} style={{ marginTop: 6, padding: "9px 14px", borderRadius: 12, border: 0, background: BG, color: "white", fontWeight: 800, cursor: "pointer" }}>Book →</button></div>
            </div>
          ))}
          <button onClick={() => setPage("home")} style={{ marginTop: 8, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "saved" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>🔖 Saved Places</h2>
          {savedPlaces.map((p, i) => (
            <div key={i} style={{ background: "white", padding: 16, borderRadius: 16, marginBottom: 10, display: "flex", justifyContent: "space-between", color: "#111" }}><span>{p}</span><button onClick={() => { setDropoff(p.replace("🏠 ", "").replace("🏨 ", "").replace("✈️ ", "")); setPage("home"); }} style={{ background: "#E6F7EE", color: "#0A7A4A", border: 0, padding: "8px 12px", borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>Use →</button></div>
          ))}
          <div style={{ display: "flex", gap: 8 }}><input value={newPlace} onChange={e => setNewPlace(e.target.value)} placeholder="Ex: Hotel Riu Palace Taghazout" style={input} /><button onClick={() => { if (newPlace) { setSavedPlaces([...savedPlaces, "📍 " + newPlace]); setNewPlace(""); } }} style={{ padding: "0 18px", borderRadius: 14, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer", height: 46, marginTop: 7 }}>+ Add</button></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "courier" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>📦 Couriers</h2>
          <div style={{ background: "white", padding: 20, borderRadius: 20, color: "#111" }}><p style={{ color: "#666" }}>Envoyez colis, documents, clés, bagages entre Agadir, Taghazout, Marrakech. Livraison en 1h à Agadir.</p><b>À partir de 50 MAD</b><br /><a href={waLink} target="_blank" rel="noreferrer" style={{ display: "inline-block", background: "#25D366", color: "white", padding: "12px 18px", borderRadius: 12, textDecoration: "none", fontWeight: 800, marginTop: 12 }}>💬 Commander sur WhatsApp</a></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "freight" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>🚛 Freight</h2>
          <div style={{ background: "white", padding: 20, borderRadius: 20, color: "#111" }}><p style={{ color: "#666" }}>Transport de marchandises, meubles, matériel pour hôtels, riads, surf shops.</p><b>Devis gratuit sur WhatsApp</b><br /><a href={waLink} target="_blank" rel="noreferrer" style={{ display: "inline-block", background: "#25D366", color: "white", padding: "12px 18px", borderRadius: 12, textDecoration: "none", fontWeight: 800, marginTop: 12 }}>💬 Demander un Devis</a></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "notif" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>🔔 Notifications</h2>
          <div style={{ background: "white", padding: 16, borderRadius: 16, marginBottom: 10, color: "#111" }}>✅ <b>Your driver Ayoub is on the way</b><div style={{ color: "#888", fontSize: 13 }}>2 min ago • Agadir Airport</div></div>
          <div style={{ background: "white", padding: 16, borderRadius: 16, marginBottom: 10, color: "#111" }}>💰 <b>Promo: -20% Agadir → Taghazout this weekend</b><div style={{ color: "#888", fontSize: 13 }}>1h ago</div></div>
          <div style={{ background: "white", padding: 16, borderRadius: 16, display: "flex", justifyContent: "space-between", color: "#111" }}><span>Notifications {notif ? "ON" : "OFF"}</span><button onClick={() => setNotif(!notif)} style={{ background: notif ? "#25D366" : "#CCC", color: "white", border: 0, padding: "8px 16px", borderRadius: 20, fontWeight: 800, cursor: "pointer" }}>{notif ? "ON" : "OFF"}</button></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "safety" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>🛡️ Safety</h2>
          <div style={{ background: "white", padding: 20, borderRadius: 20, lineHeight: 1.7, color: "#111" }}><b>Chauffeurs vérifiés • GPS en direct • Partage de trajet • Support 24/7</b><p style={{ color: "#666" }}>Tous nos chauffeurs sont vérifiés, permis, assurance.</p><a href={waLink} target="_blank" rel="noreferrer" style={{ display: "inline-block", background: "#C1272D", color: "white", padding: "12px 18px", borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>🆘 Urgence - Contacter Support</a></div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "settings" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>⚙️ Settings</h2>
          <div style={{ background: "white", padding: 20, borderRadius: 20, color: "#111" }}>
            <label style={label}>🌍 Langue</label>
            <div style={{ display: "flex", gap: 8, margin: "8px 0 16px" }}>{["FR", "EN", "AR"].map(l => (<button key={l} onClick={() => setLang(l)} style={{ flex: 1, padding: 12, borderRadius: 12, border: lang === l ? "2px solid " + BG : "1px solid #E8E8E8", background: lang === l ? BG : "white", color: lang === l ? "white" : "#111", fontWeight: 800, cursor: "pointer" }}>{l}</button>))}</div>
            <label style={label}>👤 Nom</label><input value={name} onChange={e => setName(e.target.value)} style={input} placeholder="Votre nom" />
            <label style={label}>📱 Téléphone</label><input value={phone} onChange={e => setPhone(e.target.value)} style={input} placeholder="+212..." />
          </div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "support" && (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: "0 20px" }}>
          <h2 style={{ color: "white" }}>💬 Support</h2>
          <div style={{ background: "white", padding: 20, borderRadius: 20, lineHeight: 1.7, color: "#111" }}>
            <b>Besoin d'aide?</b><p style={{ color: "#666" }}>On répond en moins de 5 minutes sur WhatsApp, 24/7.</p>
            <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", textAlign: "center", padding: 14, borderRadius: 14, textDecoration: "none", fontWeight: 900 }}>💬 Chat WhatsApp - +212 695 205 007</a>
            <p style={{ fontSize: 13, color: "#888", marginTop: 12 }}>FAQ: Annulation gratuite • Paiement Virement 15% RIB: {RIB} • Flight retardé? On vous attend gratuitement.</p>
          </div>
          <button onClick={() => setPage("home")} style={{ marginTop: 16, padding: "12px 18px", borderRadius: 12, border: 0, background: "white", color: BG, fontWeight: 800, cursor: "pointer" }}>← Back</button>
        </div>
      )}

      {page === "home" && (
        <div>
          <div style={{ background: BG, padding: "10px 20px 0" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", padding: "18px 0 52px", alignItems: "flex-start" }}>
              <div style={{ flex: 1, minWidth: 300, color: "white" }}>
                <div style={{ display: "inline-block", background: "rgba(255,255,255,0.12)", padding: "9px 15px", borderRadius: 30, fontSize: 12, fontWeight: 800, border: "1px solid rgba(255,255,255,0.2)" }}>{t.badge}</div>
                <h1 style={{ fontSize: 50, lineHeight: 1.02, margin: "18px 0 12px", fontWeight: 900 }}>{t.title1}<br /><span style={{ color: GOLD }}>{t.title2}</span><br />{t.title3}</h1>
                <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, lineHeight: 1.6, maxWidth: 440 }}>{t.sub}</p>
                <button onClick={handleInstallClick} style={{ marginTop: 16, background: GOLD, color: "#111", border: 0, padding: "13px 20px", borderRadius: 30, fontWeight: 900, cursor: "pointer", fontSize: 14 }}>📲 {t.installBtn} - Sans App Store, Gratuit →</button>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>iPhone & Android • 10 secondes • B7al Yango</p>
                <div style={{ marginTop: 20, maxWidth: 460, borderRadius: 20, overflow: "hidden", border: "2px solid rgba(255,255,255,0.2)", background: selected.bg, padding: 24, textAlign: "center" }}>
                  <div className="float" style={{ fontSize: 90 }}>{selected.emoji}</div>
                  <div style={{ background: "white", color: "#111", padding: "14px 16px", borderRadius: 14, marginTop: 16, textAlign: "left" }}>
                    <b style={{ fontSize: 18 }}>{selected.car}</b>
                    <div style={{ fontSize: 12, color: "#888" }}>{selected.seats} • {selected.desc}</div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: BG, marginTop: 3 }}>{selected.place}</div>
                    <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ background: "#E6F7EE", color: "#0A7A4A", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{t.bookSub}</span><b style={{ fontSize: 22, color: "#C1272D" }}>{price} MAD</b></div>
                  </div>
                </div>
              </div>
              {mode === "client" ? (
                <form style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 20px 50px rgba(0,0,0,0.4)", width: "100%", maxWidth: 540, color: "#111", direction: "ltr" }} onSubmit={handleBook}>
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
                      <button key={v.id} type="button" onClick={() => setVehicle(v.id)} style={{ flex: 1, padding: "12px 6px", borderRadius: 16, border: vehicle === v.id ? "3px solid " + BG : "1px solid #E8E8E8", background: vehicle === v.id ? v.bg : "white", color: vehicle === v.id ? "white" : "#111", fontWeight: 800, fontSize: 11, cursor: "pointer" }}>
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
                    <button type="button" onClick={() => setPayment("Pay on Arrival")} style={{ flex: 1, padding: "14px 8px", borderRadius: 14, border: payment === "Pay on Arrival" ? "2px solid " + BG : "1px solid #E8E8E8", background: payment === "Pay on Arrival" ? "#E6F7EE" : "white", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{t.payArrival}<br /><span style={{ fontSize: 11, fontWeight: 400 }}>{price} MAD</span></button>
                    <button type="button" onClick={() => setPayment("Virement 15%")} style={{ flex: 1, padding: "14px 8px", borderRadius: 14, border: payment === "Virement 15%" ? "2px solid " + GOLD : "1px solid #E8E8E8", background: payment === "Virement 15%" ? "#FFF8E1" : "white", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{t.virement}<br /><span style={{ fontSize: 11, fontWeight: 400 }}>{deposit} MAD</span></button>
                  </div>
                  {payment === "Virement 15%" && (
                    <div style={{ background: "#FFF8E1", border: "1px dashed " + GOLD, padding: 16, borderRadius: 14, marginBottom: 14, fontSize: 13, lineHeight: 1.7 }}><b>🏦 Virement 15%</b><br /><b>RIB:</b> {RIB}<br /><b>Montant:</b> <b>{deposit} MAD</b> • <b>Reste:</b> {rest} MAD</div>
                  )}
                  <div style={{ background: BG, color: "white", padding: "16px 18px", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", margin: "4px 0 14px", border: "1px solid " + GOLD }}>
                    <div><div style={{ fontSize: 11, fontWeight: 800, color: GOLD }}>{t.total}</div><div style={{ fontSize: 12 }}>{payment === "Virement 15%" ? deposit + " MAD now" : price + " MAD on arrival"}</div></div>
                    <div style={{ fontSize: 28, fontWeight: 900 }}>{payment === "Virement 15%" ? deposit + " MAD" : price + " MAD"}</div>
                  </div>
                  {error && <p style={{ color: "red", fontSize: 13 }}>{error}</p>}
                  <button style={{ width: "100%", background: BG, color: "white", padding: 17, border: "2px solid " + GOLD, borderRadius: 16, fontWeight: 900, fontSize: 16, cursor: "pointer" }} disabled={loading}>{loading ? "..." : payment === "Virement 15%" ? t.bookVirement : t.bookBtn}</button>
                </form>
              ) : (
                <div style={{ background: "white", borderRadius: 28, padding: 26, boxShadow: "0 20px 50px rgba(0,0,0,0.4)", width: "100%", maxWidth: 540, color: "#111", direction: "ltr" }}>
                  <h2 style={{ margin: 0, fontSize: 22 }}>{t.joinTitle} 🚖</h2>
                  <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>{t.joinSub} • Up to 900 MAD / day</p>
                  <div style={{ height: 14 }} />
                  {dDone ? (
                    <div style={{ textAlign: "center", padding: "20px 0" }}><div style={{ fontSize: 58 }}>🎉</div><h3>Welcome {dName}!</h3><button type="button" onClick={() => setDDone(false)} style={{ marginTop: 10, background: "none", border: 0, color: "#888", cursor: "pointer" }}>Add another →</button></div>
                  ) : (
                    <form onSubmit={handleJoinDriver}>
                      <label style={label}>{t.name}</label><input style={input} value={dName} onChange={e => setDName(e.target.value)} placeholder="Nom complet" required />
                      <label style={label}>{t.phone}</label><input style={input} value={dPhone} onChange={e => setDPhone(e.target.value)} placeholder="+212 6 XX XX XX XX" required />
                      <div style={{ display: "flex", gap: 12 }}><div style={{ flex: 1 }}><label style={label}>📍 Ville</label><select value={dCity} onChange={e => setDCity(e.target.value)} style={input}><option>Agadir</option><option>Marrakech</option><option>Taghazout</option><option>Essaouira</option><option>Casablanca</option></select></div><div style={{ flex: 1 }}><label style={label}>⭐ Expérience</label><select value={dExp} onChange={e => setDExp(e.target.value)} style={input}><option>Moins d'1 an</option><option>2+ ans</option><option>5+ ans</option><option>10+ ans</option></select></div></div>
                      <label style={label}>🚗 Votre Voiture</label><input style={input} value={dCar} onChange={e => setDCar(e.target.value)} placeholder="Ex: Dacia Logan, Renault Trafic..." required />
                      <button style={{ width: "100%", background: BG, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }} disabled={dLoading}>{dLoading ? "..." : t.joinBtn}</button>
                    </form>
                  )}
                  <button onClick={() => setMode("client")} style={{ width: "100%", marginTop: 12, padding: 12, borderRadius: 12, border: "1px solid #E8E8E8", background: "white", cursor: "pointer", fontWeight: 800, fontSize: 13 }}>← Back to Client Mode</button>
                </div>
              )}
            </div>
          </div>
          <div style={{ maxWidth: 1180, margin: "0 auto", padding: "24px 20px 34px" }}>
            <h2 style={{ fontSize: 26, margin: "0 0 4px", color: "white" }}>{t.fleet}</h2>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12 }}>
              {VEHICLES.map(v => (
                <div key={v.id} style={{ flex: 1, minWidth: 240, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
                  <div style={{ background: v.bg, padding: "28px 0", textAlign: "center", fontSize: 72 }}>{v.emoji}</div>
                  <div style={{ padding: 16 }}><b style={{ color: "#111" }}>{v.car}</b><p style={{ color: "#777", fontSize: 13, margin: "6px 0" }}>{v.desc}<br />{v.seats}</p><p style={{ fontSize: 12, fontWeight: 800, color: BG }}>{v.place}</p><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}><b style={{ color: "#C1272D", fontSize: 18 }}>{v.price} MAD</b><button onClick={() => { setVehicle(v.id); setMode("client"); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ padding: "9px 14px", borderRadius: 12, border: 0, background: BG, color: "white", fontWeight: 800, cursor: "pointer" }}>Choose →</button></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <a href={waLink} target="_blank" rel="noreferrer" className="waBtn" style={{ position: "fixed", bottom: 20, right: 20, width: 68, height: 68, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, textDecoration: "none", zIndex: 99 }}>💬</a>
    </div>
  );
}
