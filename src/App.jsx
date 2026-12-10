import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    if (error) alert(error.message);
    else setBookings(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === "All" ? bookings : bookings.filter(b => b.status === filter);
  const total = bookings.reduce((s,b)=>s + Number(b.price||0), 0);

  const changeStatus = async (id, status) => {
    const { error } = await supabase.from("customer_bookings").update({ status }).eq("id", id);
    if (error) alert(error.message);
    else setBookings(bookings.map(b=> b.id===id ? {...b, status} : b));
  };

  const openWhatsApp = (b) => {
    const phone = (b.phone || "").replace(/[^0-9]/g, "").replace(/^0/, "212");
    window.open(`https://wa.me/${phone}?text=Salam ${encodeURIComponent(b.customer_name)}, your transfer ${encodeURIComponent(b.pickup)} -> ${encodeURIComponent(b.destination)} on ${b.travel_date} is ${b.status}`, "_blank");
  };

  return (
    <div style={{minHeight:"100vh",background:"#0A0A0A",color:"white",fontFamily:"sans-serif"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",maxWidth:"1000px",margin:"0 auto",padding:"16px"}}>
        <div style={{fontSize:"24px",fontWeight:"900"}}>GO<span style={{color:"#f97316"}}>TRANSFER</span> <span style={{fontSize:"12px",background:"#f97316",padding:"4px 8px",borderRadius:"20px",marginLeft:"8px"}}>ADMIN</span></div>
        <div style={{display:"flex",gap:"8px"}}>
          <button onClick={load} style={{background:"white",color:"black",padding:"8px 16px",borderRadius:"20px",fontWeight:"700",fontSize:"14px",border:"none",cursor:"pointer"}}>Refresh ↻</button>
          <div style={{background:"white",color:"black",padding:"8px 16px",borderRadius:"20px",fontWeight:"700",fontSize:"14px"}}>0695205007</div>
        </div>
      </div>
      <div style={{maxWidth:"1000px",margin:"0 auto",padding:"16px"}}>
        <h1 style={{fontSize:"32px",fontWeight:"900",margin:0}}>Dashboard</h1>
        <p style={{color:"#9ca3af"}}>All bookings in one place</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"12px",marginTop:"20px"}}>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>Total Bookings</div><div style={{fontSize:"28px",fontWeight:"900"}}>{bookings.length}</div></div>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>Revenue</div><div style={{fontSize:"28px",fontWeight:"900",color:"#f97316"}}>{total} MAD</div></div>
          <div style={{background:"#1A1A1A",border:"1px solid #333",borderRadius:"20px",padding:"18px"}}><div style={{color:"#9ca3af",fontSize:"14px"}}>Pending</div><div style={{fontSize:"28px",fontWeight:"900"}}>{bookings.filter(b=>b.status==="Pending").length}</div></div>
        </div>
        <div style={{display:"flex",gap:"8px",marginTop:"20px",flexWrap:"wrap"}}>
          {["All","Pending","Confirmed","Done"].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{padding:"8px 18px",borderRadius:"20px",fontWeight:"700",border:"none",cursor:"pointer",background:filter===f?"#f97316":"#262626",color:"white"}}>{f}</button>
          ))}
        </div>
        {loading ? <p style={{marginTop:"20px"}}>Loading...</p> : null}
        {!loading && filtered.length===0 ? <p style={{marginTop:"20px",color:"#9ca3af"}}>No bookings yet.</p> : null}
        <div style={{display:"grid",gap:"12px",marginTop:"14px"}}>
          {filtered.map(b=>(
            <div key={b.id} style={{background:"white",color:"black",borderRadius:"20px",padding:"18px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"12px"}}>
              <div>
                <div style={{fontWeight:"900",fontSize:"18px"}}>{b.pickup} → {b.destination}</div>
                <div style={{color:"#666",fontSize:"14px"}}>{b.customer_name} • {b.phone} • {b.email} • {b.travel_date} {b.pickup_time ? `at ${b.pickup_time}` : ""}</div>
                <div style={{color:"#666",fontSize:"13px",marginTop:"4px"}}>💳 {b.payment_method || "Cash"} {b.flight_number ? `• ✈️ ${b.flight_number}` : ""} {b.passengers ? `• 👥 ${b.passengers}` : ""}</div>
                <div style={{marginTop:"8px"}}><span style={{background:"#ffedd5",color:"#ea580c",padding:"4px 10px",borderRadius:"20px",fontWeight:"700",fontSize:"12px"}}>{b.status}</span> <span style={{fontWeight:"900",marginLeft:"8px"}}>{b.price} MAD</span></div>
              </div>
              <div style={{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"}}>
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