import { useState } from "react";

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, from: "Agadir Airport", to: "Agadir", name: "Test User", phone: "0695205007", date: "2026-12-10", passengers: 2, price: 200, status: "New" },
    { id: 2, from: "Agadir Airport", to: "Taghazout", name: "Ahmed", phone: "0612345678", date: "2026-12-11", passengers: 3, price: 300, status: "Confirmed" },
  ]);
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? bookings : bookings.filter(b => b.status === filter);
  const total = bookings.reduce((s,b)=>s+b.price,0);
  const changeStatus = (id, status) => setBookings(bookings.map(b=> b.id===id ? {...b, status} : b));
  const openWhatsApp = (b) => {
    const phone = b.phone.replace(/^0/, "212");
    window.open(`https://wa.me/${phone}?text=Salam ${b.name}, your transfer ${b.from} -> ${b.to} is ${b.status}`, "_blank");
  };
  return (
    <div style={{minHeight:"100vh",background:"#0A0A0A",color:"white",fontFamily:"sans-serif"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",maxWidth:"1000px",margin:"0 auto",padding:"16px"}}>
        <div style={{fontSize:"24px",fontWeight:"900"}}>GO<span style={{color:"#f97316"}}>TRANSFER</span> <span style={{fontSize:"12px",background:"#f97316",padding:"4px 8px",borderRadius:"20px",marginLeft:"8px"}}>ADMIN</span></div>
        <div style={{background:"white",color:"black",padding:"8px 16px",borderRadius:"20px",fontWeight:"700",fontSize:"14px"}}>0695205007</div>
      </div>
      <div style={{maxWidth:"1000px",margin:"0 auto",padding:"16px"}}>
        <h1 style={{fontSize:"32px",fontWeight:"900",margin:0}}>Dashboard</h1>
        <p style={{color:"#9ca3af"}}>All bookings in one place</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"12px",marginTop:"20px"}}>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>Total Bookings</div><div style={{fontSize:"28px",fontWeight:"900"}}>{bookings.length}</div></div>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>Revenue</div><div style={{fontSize:"28px",fontWeight:"900",color:"#f97316"}}>{total} MAD</div></div>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>New</div><div style={{fontSize:"28px",fontWeight:"900"}}>{bookings.filter(b=>b.status==="New").length}</div></div>
        </div>
        <div style={{display:"flex",gap:"8px",marginTop:"20px"}}>
          {["All","New","Confirmed","Done"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"8px 18px",borderRadius:"20px",fontWeight:"700",border:"none",cursor:"pointer",background:filter===f?"#f97316":"#262626",color:"white"}}>{f}</button>
          ))}
        </div>
        <div style={{display:"grid",gap:"12px",marginTop:"14px"}}>
          {filtered.map(b=>(
            <div key={b.id} style={{background:"white",color:"black",borderRadius:"20px",padding:"18px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"12px"}}>
              <div>
                <div style={{fontWeight:"900",fontSize:"18px"}}>{b.from} → {b.to}</div>
                <div style={{color:"#666",fontSize:"14px"}}>{b.name} • {b.phone} • {b.date} • {b.passengers} Persons</div>
                <div style={{marginTop:"8px"}}><span style={{background:"#ffedd5",color:"#ea580c",padding:"4px 10px",borderRadius:"20px",fontWeight:"700",fontSize:"12px"}}>{b.status}</span> <span style={{fontWeight:"900",marginLeft:"8px"}}>{b.price} MAD</span></div>
              </div>
              <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
                <button onClick={()=>changeStatus(b.id,"Confirmed")} style={{background:"black",color:"white",padding:"8px 14px",borderRadius:"20px",fontWeight:"700",border:"none",cursor:"pointer"}}>Confirm</button>
                <button onClick={()=>changeStatus(b.id,"Done")} style={{background:"#22c55e",color:"white",padding:"8px 14px",borderRadius:"20px",fontWeight:"700",border:"none",cursor:"pointer"}}>Done</button>
                <button onClick={()=>openWhatsApp(b)} style={{background:"#f97316",color:"white",padding:"8px 14px",borderRadius:"20px",fontWeight:"700",border:"none",cursor:"pointer"}}>WhatsApp</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}