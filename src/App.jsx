// 1. زيد هاد الـ CSS
const ANIM = `
@keyframes skyMove {
  0% { background: linear-gradient(180deg,#FFE29A,#FFB627); }
  35% { background: linear-gradient(180deg,#FFB627,#FF6B35); }
  70% { background: linear-gradient(180deg,#FF6B35,#E84A8A); }
  100% { background: linear-gradient(180deg,#7A3A8A,#0A0F1E); }
}
@keyframes sunMove {
  0% { transform: translateY(-30px) scale(1); }
  100% { transform: translateY(70px) scale(0.9); }
}
@keyframes waveMove {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes drawG {
  0% { stroke-dashoffset: 650; }
  100% { stroke-dashoffset: 0; }
}
@keyframes letterUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.drawG { stroke-dasharray: 650; animation: drawG 1.4s ease 0.3s forwards; }
.letterUp { animation: letterUp 0.4s ease forwards; }
.fadeIn { animation: fadeIn 0.5s ease; }
`;

// 2. زيد هادو في useState
const [splash, setSplash] = useState(true);
const [step, setStep] = useState(0);

useEffect(() => {
  const t1 = setTimeout(() => setStep(1), 300);   // G كيبدا يتكتب
  const t2 = setTimeout(() => setStep(2), 1800);  // GoTransfer كتبان
  const t3 = setTimeout(() => setSplash(false), 3400);
  return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
}, []);

// 3. الدخلة كاملة - من إبداعي
if (splash) return (
  <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", animation: "skyMove 3.4s ease forwards" }}>
    <style>{ANIM}</style>

    {/* الشمس */}
    <div style={{ position: "absolute", top: "14%", width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle,#FFF3B0,#FFB627,#FF6B35)", boxShadow: "0 0 80px #FFD88A", animation: "sunMove 3.4s ease forwards" }}></div>

    {/* الطيور */}
    <div style={{ position: "absolute", top: "10%", left: "15%", fontSize: 22, opacity: 0.8 }}>🕊️</div>
    <div style={{ position: "absolute", top: "14%", right: "18%", fontSize: 18, opacity: 0.7 }}>🕊️</div>

    {/* النخلات */}
    <div style={{ position: "absolute", bottom: "18%", left: "5%", fontSize: 62 }}>🌴</div>
    <div style={{ position: "absolute", bottom: "18%", right: "5%", fontSize: 62 }}>🌴</div>

    {/* البحر - موجات */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 130, overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "200%", height: 130, background: "linear-gradient(180deg,#00C2A8,#0A0F1E)", animation: "waveMove 3s linear infinite", borderRadius: "50% 50% 0 0 / 30px 30px 0 0" }}></div>
    </div>

    {/* اللوغو G كيتكتب */}
    {step >= 1 && (
      <div style={{ position: "relative", zIndex: 5, textAlign: "center", background: "rgba(255,248,236,0.96)", padding: "24px 28px 18px", borderRadius: 36, boxShadow: "0 25px 60px rgba(0,0,0,0.3)" }}>
        <svg width="170" height="170" viewBox="0 0 200 200" fill="none">
          <defs>
            <linearGradient id="gGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B35" />
              <stop offset="35%" stopColor="#FFB627" />
              <stop offset="60%" stopColor="#00C2A8" />
              <stop offset="100%" stopColor="#0A0F1E" />
            </linearGradient>
          </defs>
          <path className="drawG" d="M 150 55 A 72 72 0 1 0 152 145 L 152 102 L 108 102" stroke="url(#gGrad)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="152" cy="102" r="15" fill="#00C2A8" />
          <circle cx="152" cy="102" r="6" fill="white" />
        </svg>

        {/* GoTransfer كتكتب حرف بحرف */}
        {step >= 2 && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}>
            {"GoTransfer".split("").map((ch, i) => (
              <span key={i} className="letterUp" style={{ fontSize: 36, fontWeight: 900, background: "linear-gradient(90deg,#FF6B35,#FFB627,#00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animationDelay: (i * 0.06) + "s", opacity: 0 }}>{ch}</span>
            ))}
          </div>
        )}

        {step >= 2 && (
          <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 12 }}>
            <div style={{ width: 28, height: 5, borderRadius: 10, background: "#FF6B35" }}></div>
            <div style={{ width: 28, height: 5, borderRadius: 10, background: "#FFB627" }}></div>
            <div style={{ width: 28, height: 5, borderRadius: 10, background: "#00C2A8" }}></div>
            <div style={{ width: 28, height: 5, borderRadius: 10, background: "#0A0F1E" }}></div>
          </div>
        )}
      </div>
    )}
  </div>
);
