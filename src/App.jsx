{/* ===== الغروب + الخريطة ===== */}
<div style={{ position: "relative", width: "100%", overflow: "hidden", background: "#D8E8E0" }}>

  {/* 1. صورة الغروب - في الفوق */}
  <div style={{ position: "relative", height: 210, width: "100%", overflow: "hidden" }}>
    <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80" alt="Agadir Sunset" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    {/* تدرج الغروب فوق الصورة */}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,15,30,0.15) 0%, rgba(255,107,53,0.15) 55%, rgba(255,248,236,1) 100%)" }}></div>

    {/* هيدر فوق الغروب */}
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "12px 12px", display: "flex", gap: 8, alignItems: "center", zIndex: 10 }}>
      <button onClick={() => setMenuOpen(true)} style={{ width: 42, height: 42, background: "rgba(255,255,255,0.95)", borderRadius: 13, border: 0, color: DARK, fontSize: 20, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", flexShrink: 0 }}>☰</button>
      <div style={{ flex: 1, background: "rgba(255,255,255,0.95)", padding: "11px 14px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
        <span style={{ fontSize: 16 }}>🔍</span><span style={{ fontSize: 13, fontWeight: 700, color: "#888" }}>Where to?</span><span style={{ marginLeft: "auto", fontSize: 11, background: "#E6F7F3", color: TEAL, padding: "4px 8px", borderRadius: 20, fontWeight: 800 }}>🟢 Online</span>
      </div>
    </div>

    {/* نص الغروب */}
    <div style={{ position: "absolute", left: 16, bottom: 18, zIndex: 5, color: "white", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
      <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1 }}>Agadir Sunset 🌅</div>
      <div style={{ fontSize: 12, opacity: 0.95, marginTop: 4 }}>Taghazout • Tamraght • Airport • 8 min away</div>
    </div>
    <div style={{ position: "absolute", right: 16, bottom: 18, zIndex: 5, background: "rgba(255,255,255,0.95)", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, color: DARK }}>⭐ 4.98 • Ayoub</div>
  </div>

  {/* 2. الخريطة - تحت الغروب */}
  <div style={{ position: "relative", height: 230, width: "100%", overflow: "hidden" }}>
    <div style={{ width: "100%", height: "100%", filter: "sepia(0.12) saturate(1.3) hue-rotate(-8deg)" }}>
      <iframe title="GoTransfer Map" style={{ width: "100%", height: "100%", border: 0, display: "block", marginTop: -46 }} loading="lazy" src={mapMode === "live" ? "https://www.google.com/maps?q=" + encodeURIComponent(dropoff + ", Agadir, Morocco") + "&z=13&output=embed" : "https://www.google.com/maps?saddr=" + encodeURIComponent(pickup + ", Agadir") + "&daddr=" + encodeURIComponent(dropoff + ", Agadir") + "&output=embed"} />
    </div>

    {/* كارت الشيفور - بين الغروب و الخريطة */}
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
