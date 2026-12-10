import { useState } from "react";

const cities = ["Agadir","Agadir Airport","Taghazout","Tamraght","Aourir","Imouzzer","Taroudant","Tiznit","Marrakech","Essaouira"];

const routes = [
  { from: "Agadir Airport", to: "Agadir", price: 200, time: "25 min", popular: true },
  { from: "Agadir", to: "Agadir Airport", price: 200, time: "25 min", popular: true },
  { from: "Agadir Airport", to: "Taghazout", price: 300, time: "45 min", popular: true },
  { from: "Taghazout", to: "Agadir Airport", price: 300, time: "45 min", popular: true },
  { from: "Agadir", to: "Taghazout", price: 250, time: "30 min", popular: true },
  { from: "Taghazout", to: "Agadir", price: 250, time: "30 min", popular: true },
  { from: "Agadir", to: "Marrakech", price: 800, time: "3h" },
  { from: "Marrakech", to: "Agadir", price: 800, time: "3h" },
  { from: "Agadir", to: "Essaouira", price: 700, time: "2h30" },
  { from: "Essaouira", to: "Agadir", price: 700, time: "2h30" },
  { from: "Agadir", to: "Taroudant", price: 350, time: "1h15" },
  { from: "Taroudant", to: "Agadir", price: 350, time: "1h15" },
];

export default function App() {
  const [from, setFrom] = useState("Agadir Airport");
  const [to, setTo] = useState("Agadir");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(2);
  const [done, setDone] = useState(false);

  const route = routes.find(r => r.from === from && r.to === to);

  const book = () => {
    if (!name || !phone || !date) return alert("عمر كولشي عافاك");
    if (!route) return alert("This route is not available yet");
    const msg = `New Booking - GO TRANSFER%0AFrom: ${from}%0ATo: ${to}%0AName: ${name}%0APhone: ${phone}%0ADate: ${date}%0APassengers: ${passengers}%0APrice: ${route.price} MAD`;
    window.open(`https://wa.me/212695205007?text=${msg}`, "_blank");
    setDone(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="text-2xl font-black">GO<span className="text-orange-500">TRANSFER</span></div>
        <div className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm">Agadir • 24/7</div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-10 pb-8 text-center">
        <h1 className="text-[42px] md:text-[64px] leading-[1.05] font-black">
          Your Ride in Agadir,<br/>
          <span className="text-orange-500">Ready When You Land.</span>
        </h1>
        <p className="text-gray-400 mt-4 text-lg">Airport • Taghazout • Marrakech • Private & Comfortable</p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white text-black rounded-[28px] p-5 md:p-7 shadow-2xl shadow-orange-500/20">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500">FROM</label>
              <select value={from} onChange={e=>setFrom(e.target.value)} className="w-full mt-1 p-3 rounded-xl bg-gray-100 font-bold outline-none">
                {cities.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500">TO</label>
              <select value={to} onChange={e=>setTo(e.target.value)} className="w-full mt-1 p-3 rounded-xl bg-gray-100 font-bold outline-none">
                {cities.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your Name" className="p-3 rounded-xl bg-gray-100 outline-none" />
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="WhatsApp / Phone" className="p-3 rounded-xl bg-gray-100 outline-none" />
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="p-3 rounded-xl bg-gray-100 outline-none" />
            <select value={passengers} onChange={e=>setPassengers(e.target.value)} className="p-3 rounded-xl bg-gray-100 font-bold outline-none">
              {[1,2,3,4,5,6,7,8].map(n=><option key={n}>{n} Passengers</option>)}
            </select>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">
            <div>
              <div className="text-xs text-gray-500">FIXED PRICE</div>
              <div className="text-3xl font-black">{route ? `${route.price} MAD` : "Unavailable"} <span className="text-sm font-normal text-gray-500">{route ? `• ${route.time}` : ""}</span></div>
            </div>
            <button onClick={book} className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white font-black px-10 py-4 rounded-full text-lg">
              REQUEST TRANSFER →
            </button>
          </div>
          {done && <div className="mt-4 bg-green-100 text-green-700 p-3 rounded-xl text-center font-bold">✅ Request Sent! We will confirm on WhatsApp.</div>}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-4">
        {routes.filter(r=>r.popular).slice(0,3).map((r,i)=>(
          <div key={i} onClick={()=>{setFrom(r.from); setTo(r.to); window.scrollTo({top:0, behavior:'smooth'})}} className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-5 cursor-pointer hover:border-orange-500">
            <div className="text-gray-400 text-sm">{r.from} → {r.to}</div>
            <div className="text-2xl font-black mt-2">{r.price} MAD <span className="text-sm font-normal text-gray-400">• {r.time}</span></div>
            <div className="text-orange-500 font-bold mt-2 text-sm">Book Now →</div>
          </div>
        ))}
      </div>

      <div className="text-center text-gray-500 pb-8 text-sm">© GO TRANSFER - Agadir Airport Transfers - 0695205007</div>
    </div>
  );
}