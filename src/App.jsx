import { useState, useEffect } from "react";

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, from: "Agadir Airport", to: "Agadir", name: "Test User", phone: "0695205007", date: "2026-12-10", passengers: 2, price: 200, status: "New" },
    { id: 2, from: "Agadir Airport", to: "Taghazout", name: "Ahmed", phone: "0612345678", date: "2026-12-11", passengers: 3, price: 300, status: "Confirmed" },
  ]);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? bookings : bookings.filter(b => b.status === filter);
  const total = bookings.reduce((s,b)=>s+b.price,0);

  const changeStatus = (id, status) => {
    setBookings(bookings.map(b=> b.id===id ? {...b, status} : b));
  };

  const openWhatsApp = (b) => {
    const phone = b.phone.replace(/^0/, "212");
    window.open(`https://wa.me/${phone}?text=Salam ${b.name}, your transfer ${b.from} -> ${b.to} is ${b.status}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="text-2xl font-black">GO<span className="text-orange-500">TRANSFER</span> <span className="text-sm bg-orange-500 px-2 py-1 rounded-full ml-2">ADMIN</span></div>
        <div className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm">0695205007</div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6">
        <h1 className="text-3xl font-black">Dashboard</h1>
        <p className="text-gray-400">All bookings in one place</p>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-5"><div className="text-gray-400 text-sm">Total Bookings</div><div className="text-3xl font-black mt-1">{bookings.length}</div></div>
          <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-5"><div className="text-gray-400 text-sm">Revenue</div><div className="text-3xl font-black mt-1 text-orange-500">{total} MAD</div></div>
          <div className="bg-[#1A1A1A] border border-white/10 rounded-3xl p-5"><div className="text-gray-400 text-sm">New</div><div className="text-3xl font-black mt-1">{bookings.filter(b=>b.status==="New").length}</div></div>
        </div>

        <div className="flex gap-2 mt-6">
          {["All","New","Confirmed","Done"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} className={`px-5 py-2 rounded-full font-bold text-sm ${filter===f ? "bg-orange-500 text-white" : "bg-white/10"}`}>{f}</button>
          ))}
        </div>

        <div className="grid gap-4 mt-4">
          {filtered.map(b=>(
            <div key={b.id} className="bg-white text-black rounded-[24px] p-5 flex flex-col md:flex-row justify-between gap-4">
              <div>
                <div className="font-black text-lg">{b.from} → {b.to}</div>
                <div className="text-gray-500 text-sm">{b.name} • {b.phone} • {b.date} • {b.passengers} Persons</div>
                <div className="mt-2"><span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold text-xs">{b.status}</span> <span className="font-black ml-2">{b.price} MAD</span></div>
              </div>
              <div className="flex gap-2 items-center">
                <button onClick={()=>changeStatus(b.id,"Confirmed")} className="bg-black text-white px-4 py-2 rounded-full font-bold text-sm">Confirm</button>
                <button onClick={()=>changeStatus(b.id,"Done")} className="bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm">Done</button>
                <button onClick={()=>openWhatsApp(b)} className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm">WhatsApp</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}