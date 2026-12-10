import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    const { data, error } = await supabase
      .from("customer_bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setBookings(data || []);
    setLoading(false);
  }

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", direction: "ltr" }}>
      <h1>Admin Dashboard</h1>
      <p>Total bookings: {bookings.length}</p>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      {bookings.map((b) => (
        <div key={b.id} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 15, marginBottom: 15 }}>
          <p><b>Name:</b> {b.full_name || b.name}</p>
          <p><b>Phone:</b> {b.phone}</p>
          <p><b>Service:</b> {b.service || b.package_name}</p>
          <p><b>Date:</b> {b.date || b.booking_date}</p>
          <p><b>Payment:</b> {b.payment_method}</p>
          <p><b>RIB:</b> {b.rib || "—"}</p>
          <p><b>Status:</b> {b.status}</p>
          <p style={{ fontSize: 12, color: "#666" }}>{b.created_at}</p>
        </div>
      ))}
    </div>
  );
}