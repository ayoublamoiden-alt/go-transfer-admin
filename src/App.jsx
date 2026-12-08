import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "./supabase";

const CITIES = [
  "Agadir", "Taghazout", "Tamraght", "Aourir",
  "Imouzzer", "Taroudant", "Tiznit", "Marrakech", "Agadir Airport"
];

const DEFAULT_ROUTES = [
  { from: "Agadir", to: "Taghazout", price: 150 },
  { from: "Agadir", to: "Tamraght", price: 120 },
  { from: "Agadir", to: "Aourir", price: 100 },
  { from: "Agadir", to: "Imouzzer", price: 350 },
  { from: "Agadir", to: "Taroudant", price: 500 },
  { from: "Agadir", to: "Tiznit", price: 450 },
  { from: "Agadir", to: "Marrakech", price: 1200 },
  { from: "Taghazout", to: "Tamraght", price: 50 },
  { from: "Taghazout", to: "Aourir", price: 70 },
  { from: "Taghazout", to: "Agadir", price: 150 },
  { from: "Tamraght", to: "Agadir", price: 120 },
  { from: "Aourir", to: "Agadir", price: 100 },
  { from: "Imouzzer", to: "Agadir", price: 350 },
  { from: "Taroudant", to: "Agadir", price: 500 },
  { from: "Tiznit", to: "Agadir", price: 450 },
  { from: "Marrakech", to: "Agadir", price: 1200 },
  { from: "Tamraght", to: "Taghazout", price: 50 },
  { from: "Aourir", to: "Taghazout", price: 70 },
  { from: "Agadir", to: "Agadir Airport", price: 200 },
  { from: "Taghazout", to: "Agadir Airport", price: 300 },
  { from: "Tamraght", to: "Agadir Airport", price: 280 },
  { from: "Aourir", to: "Agadir Airport", price: 260 },
  { from: "Agadir Airport", to: "Agadir", price: 200 },
  { from: "Agadir Airport", to: "Taghazout", price: 300 },
  { from: "Agadir Airport", to: "Tamraght", price: 280 },
  { from: "Agadir Airport", to: "Aourir", price: 260 }
];
const STORAGE_KEY = "goTransferData";

const today = () => new Date().toISOString().slice(0, 10);
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const money = value =>
  `${Number(value || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} MAD`;

function readStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") {
      const savedCities = Array.isArray(saved.cities) ? saved.cities : [];
      const savedRoutes = Array.isArray(saved.routes) ? saved.routes : [];
      const routeKeys = new Set(savedRoutes.map(r => `${r.from}__${r.to}`));
      return {
        ...saved,
        cities: [...new Set([...CITIES, ...savedCities])],
        routes: [...savedRoutes, ...DEFAULT_ROUTES.filter(r => !routeKeys.has(`${r.from}__${r.to}`))]
      };
    }
  } catch {}

  const readLegacy = key => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  };

  return {
    trips: readLegacy("goTransferTrips"),
    cities: readLegacy("goTransferCities").length
      ? readLegacy("goTransferCities")
      : CITIES,
    routes: readLegacy("goTransferPrices").length
      ? readLegacy("goTransferPrices")
      : DEFAULT_ROUTES,
    customers: readLegacy("goTransferCustomers"),
    expenses: [],
    drivers: [],
    settings: { companyName: "GO TRANSFER", currency: "MAD" }
  };
}

const initialData = readStorage();

const initialTrip = {
  customer: "",
  phone: "",
  pickup: "Agadir",
  destination: "Taghazout",
  date: today(),
  time: "10:00",
  price: 150,
  fuelCost: 0,
  otherCosts: 0,
  vehicle: "Private Car",
  passengers: 1,
  driverId: "",
  status: "Pending",
  notes: ""
};

const initialExpense = {
  date: today(),
  category: "Fuel",
  description: "",
  amount: "",
  notes: ""
};

const initialDriver = {
  name: "",
  phone: "",
  vehicle: "",
  plate: "",
  notes: ""
};

const styles = `
* { box-sizing: border-box; }
body {
  margin: 0;
  background: #f5f3ed;
  color: #173d3b;
  font-family: Arial, sans-serif;
}
button, input, select, textarea { font: inherit; }
button { cursor: pointer; }
.app { min-height: 100vh; display: flex; }
.sidebar {
  width: 245px; background: #123f3d; color: white;
  padding: 25px 16px; position: fixed; inset: 0 auto 0 0;
  overflow-y: auto; z-index: 5;
}
.logo { font-size: 25px; font-weight: 800; letter-spacing: 1px; }
.logo span { color: #e0ad59; }
.tagline { color: #c7d7d2; font-size: 12px; margin: 7px 0 30px; }
.nav-title {
  color: #9fbab2; font-size: 10px; letter-spacing: 1.5px;
  margin: 22px 10px 9px; text-transform: uppercase;
}
.nav-btn {
  width: 100%; display: flex; align-items: center; gap: 12px;
  border: 0; background: transparent; color: #dce9e4;
  padding: 12px 13px; border-radius: 9px; text-align: left;
  margin: 3px 0; font-size: 14px;
}
.nav-btn:hover, .nav-btn.active { background: #245b55; color: white; }
.nav-btn.active { border-left: 3px solid #e0ad59; }
.main { margin-left: 245px; width: calc(100% - 245px); padding: 30px; }
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  gap: 15px; margin-bottom: 25px; flex-wrap: wrap;
}
h1 { margin: 0; font-size: 26px; }
.subtitle { color: #81918b; font-size: 13px; margin-top: 7px; }
.date-pill {
  background: white; border: 1px solid #e9e5da; border-radius: 30px;
  padding: 10px 15px; font-size: 12px; color: #61736d;
}
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.card {
  background: white; border: 1px solid #ebe8df; border-radius: 13px;
  padding: 19px; box-shadow: 0 3px 12px rgba(25,55,45,.035);
}
.stat-label { color: #84928c; font-size: 12px; }
.stat-value { font-size: 25px; font-weight: 800; margin-top: 12px; }
.stat-icon { float: right; font-size: 22px; }
.panel { margin-top: 20px; }
.panel-title {
  font-size: 16px; font-weight: 700; margin: 0 0 17px;
  display: flex; justify-content: space-between; align-items: center; gap: 10px;
}
.row { display: flex; gap: 12px; flex-wrap: wrap; align-items: end; }
.field { flex: 1; min-width: 160px; margin-bottom: 14px; }
.field label {
  display: block; font-size: 12px; color: #687b74;
  margin-bottom: 7px; font-weight: 600;
}
.field input, .field select, .field textarea, .search {
  width: 100%; padding: 11px 12px; border: 1px solid #e3e6df;
  background: #fff; border-radius: 8px; outline: none; color: #173d3b;
}
.field textarea { min-height: 75px; resize: vertical; }
.field input:focus, .field select:focus, .field textarea:focus, .search:focus {
  border-color: #4c8a7d; box-shadow: 0 0 0 2px #4c8a7d18;
}
.btn {
  border: 0; border-radius: 8px; padding: 11px 16px;
  font-weight: 700; font-size: 12px;
}
.primary { background: #174b45; color: white; }
.primary:hover { background: #24665d; }
.gold { background: #e0ad59; color: #173d3b; }
.light { background: #edf2ee; color: #24564e; }
.danger { background: #fff0ed; color: #b54d3d; }
.small { padding: 7px 10px; font-size: 11px; }
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; min-width: 650px; }
th {
  color: #82918a; font-size: 11px; font-weight: 700;
  text-align: left; padding: 12px 10px; background: #fafbf9;
}
td { border-top: 1px solid #f0f0eb; padding: 13px 10px; font-size: 12px; }
.badge {
  display: inline-block; border-radius: 20px; padding: 5px 9px;
  font-size: 10px; font-weight: 700; background: #edf2ee; color: #42685e;
}
.badge.Completed { background: #e4f5e9; color: #287444; }
.badge.Cancelled { background: #fff0ed; color: #b54d3d; }
.badge.Confirmed { background: #e8f1ff; color: #3765a1; }
.badge.Pending { background: #fff4df; color: #a16c19; }
.notice {
  background: #e6f4eb; color: #286746; border-radius: 9px;
  padding: 12px 15px; margin-bottom: 16px; font-size: 13px;
}
.empty { padding: 30px; text-align: center; color: #91a099; font-size: 13px; }
.actions { display: flex; gap: 6px; }
.profit { color: #258052; font-weight: 700; }
.loss { color: #b54d3d; font-weight: 700; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.menu-toggle { display: none; }
.footer-note { color: #9aa59f; font-size: 11px; margin-top: 25px; }
@media(max-width: 1000px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media(max-width: 700px) {
  .sidebar { width: 220px; transform: translateX(-100%); transition: .2s; }
  .sidebar.open { transform: translateX(0); }
  .main { margin-left: 0; width: 100%; padding: 18px 13px; }
  .menu-toggle { display: inline-block; }
  .grid { grid-template-columns: 1fr 1fr; gap: 9px; }
  .stat-value { font-size: 19px; }
  .card { padding: 13px; }
  .two-col { grid-template-columns: 1fr; }
  h1 { font-size: 22px; }
}
`;

export default function App() {
  const [data, setData] = useState(initialData);
  const [session, setSession] = useState(null);
  const [cloudReady, setCloudReady] = useState(false);
  useEffect(() => {
  setCloudReady(false);
}, [session?.user?.id]);
useEffect(() => {
  if (!session?.user?.id || !cloudReady) return;

  const saveCloudData = async () => {
    const { error } = await supabase
      .from("user_data")
      .update({ data })
      .eq("user_id", session.user.id);

    if (error) {
      console.error("Cloud save error:", error.message);
    }
  };

  saveCloudData();
}, [data, session?.user?.id, cloudReady]);
useEffect(() => {
  let active = true;

  const loadCloudData = async () => {
    if (!session?.user?.id) return;

    const userId = session.user.id;

    const { data: cloudRow, error } = await supabase
      .from("user_data")
      .select("id, data")
      .eq("user_id", userId)
      .maybeSingle();

    if (!active) return;

    if (error) {
      console.error("Cloud load error:", error.message);
      return;
    }

    if (cloudRow) {
      if (
        cloudRow.data &&
        typeof cloudRow.data === "object" &&
        !Array.isArray(cloudRow.data)
      ) {
        const cloudData = cloudRow.data;
        const savedCities = Array.isArray(cloudData.cities) ? cloudData.cities : [];
        const savedRoutes = Array.isArray(cloudData.routes) ? cloudData.routes : [];
        const routeKeys = new Set(savedRoutes.map(r => `${r.from}__${r.to}`));
        setData({
          ...initialData,
          ...cloudData,
          cities: [...new Set([...CITIES, ...savedCities])],
          routes: [...savedRoutes, ...DEFAULT_ROUTES.filter(r => !routeKeys.has(`${r.from}__${r.to}`))]
        });
        setCloudReady(true);
      }
      return;
    }

    const { error: insertError } = await supabase
      .from("user_data")
      .insert({
        user_id: userId,
        data: initialData
      });

    if (!active) return;

    if (insertError) {
      console.error("Cloud insert error:", insertError.message);
      return;
    }

    setCloudReady(true);
  };

  loadCloudData();

  return () => {
    active = false;
  };
}, [session?.user?.id]);
const [authLoading, setAuthLoading] = useState(true);
const [authEmail, setAuthEmail] = useState("");
const [authPassword, setAuthPassword] = useState("");
const [authMode, setAuthMode] = useState("login");
  const [tab, setTab] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [tripForm, setTripForm] = useState(initialTrip);
  const [editingTrip, setEditingTrip] = useState("");
  const [expenseForm, setExpenseForm] = useState(initialExpense);
  const [editingExpense, setEditingExpense] = useState("");
  const [driverForm, setDriverForm] = useState(initialDriver);
  const [editingDriver, setEditingDriver] = useState("");
  const [customerForm, setCustomerForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [editingCustomer, setEditingCustomer] = useState("");
  const [routeForm, setRouteForm] = useState({ from: "Agadir", to: "Taghazout", price: "" });
  const [editingRoute, setEditingRoute] = useState(-1);
  const [cityForm, setCityForm] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [reportPeriod, setReportPeriod] = useState("month");
  const [reportDate, setReportDate] = useState(today());
  const [settingsForm, setSettingsForm] = useState(
    data.settings || { companyName: "GO TRANSFER", currency: "MAD" }
  );

  const trips = data.trips || [];
  const expenses = data.expenses || [];
  const drivers = data.drivers || [];
  const customers = data.customers || [];
  const routes = data.routes || DEFAULT_ROUTES;
  const cities = data.cities || CITIES;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const update = changes => setData(old => ({ ...old, ...changes }));
  const notify = message => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const routePrice = (from, to) => {
    const route = routes.find(r => r.from === from && r.to === to);
    return route ? Number(route.price) : "";
  };

  const tripProfit = trip =>
    Number(trip.price || 0) -
    Number(trip.fuelCost || 0) -
    Number(trip.otherCosts || 0);

  const totalRevenue = trips
    .filter(t => t.status !== "Cancelled")
    .reduce((sum, t) => sum + Number(t.price || 0), 0);

  const tripCosts = trips
    .filter(t => t.status !== "Cancelled")
    .reduce((sum, t) => sum + Number(t.fuelCost || 0) + Number(t.otherCosts || 0), 0);

  const independentExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const totalExpenses = tripCosts + independentExpenses;
  const netProfit = totalRevenue - totalExpenses;

  const filteredTrips = trips.filter(t => {
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      [t.customer, t.phone, t.pickup, t.destination, t.vehicle]
        .some(v => String(v || "").toLowerCase().includes(term));
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const saveTrip = event => {
    event.preventDefault();
    const trip = {
      ...tripForm,
      id: editingTrip || uid(),
      price: Number(tripForm.price || 0),
      fuelCost: Number(tripForm.fuelCost || 0),
      otherCosts: Number(tripForm.otherCosts || 0),
      passengers: Number(tripForm.passengers || 1),
      updatedAt: new Date().toISOString()
    };

    update({
      trips: editingTrip
        ? trips.map(t => t.id === editingTrip ? trip : t)
        : [{ ...trip, createdAt: new Date().toISOString() }, ...trips]
    });

    setTripForm(initialTrip);
    setEditingTrip("");
    setTab("history");
    notify(editingTrip ? "Trip updated successfully" : "Trip saved successfully");
  };

  const editTrip = trip => {
    setTripForm({ ...initialTrip, ...trip });
    setEditingTrip(trip.id);
    setTab("booking");
  };

  const deleteTrip = id => {
    if (!window.confirm("Delete this trip?")) return;
    update({ trips: trips.filter(t => t.id !== id) });
    notify("Trip deleted");
  };

  const saveExpense = event => {
    event.preventDefault();
    const item = {
      ...expenseForm,
      id: editingExpense || uid(),
      amount: Number(expenseForm.amount || 0)
    };
    update({
      expenses: editingExpense
        ? expenses.map(e => e.id === editingExpense ? item : e)
        : [item, ...expenses]
    });
    setExpenseForm(initialExpense);
    setEditingExpense("");
    notify("Expense saved");
  };

  const editExpense = item => {
    setExpenseForm({ ...item });
    setEditingExpense(item.id);
  };

  const deleteExpense = id => {
    if (!window.confirm("Delete this expense?")) return;
    update({ expenses: expenses.filter(e => e.id !== id) });
  };

  const saveDriver = event => {
    event.preventDefault();
    const item = { ...driverForm, id: editingDriver || uid() };
    update({
      drivers: editingDriver
        ? drivers.map(d => d.id === editingDriver ? item : d)
        : [item, ...drivers]
    });
    setDriverForm(initialDriver);
    setEditingDriver("");
    notify("Driver saved");
  };

  const editDriver = item => {
    setDriverForm({ ...item });
    setEditingDriver(item.id);
  };

  const deleteDriver = id => {
    if (!window.confirm("Delete this driver?")) return;
    update({
      drivers: drivers.filter(d => d.id !== id),
      trips: trips.map(t => t.driverId === id ? { ...t, driverId: "" } : t)
    });
  };

  const saveCustomer = event => {
    event.preventDefault();
    const item = { ...customerForm, id: editingCustomer || uid() };
    update({
      customers: editingCustomer
        ? customers.map(c => c.id === editingCustomer ? item : c)
        : [item, ...customers],
      trips: trips.map(t =>
        t.customerId === item.id
          ? { ...t, customer: item.name, phone: item.phone }
          : t
      )
    });
    setCustomerForm({ name: "", phone: "", email: "", notes: "" });
    setEditingCustomer("");
    notify("Customer saved");
  };

  const editCustomer = item => {
    setCustomerForm({ ...item });
    setEditingCustomer(item.id);
  };

  const deleteCustomer = id => {
    if (!window.confirm("Delete this customer?")) return;
    update({ customers: customers.filter(c => c.id !== id) });
  };

  const saveRoute = event => {
    event.preventDefault();
    const item = {
      from: routeForm.from,
      to: routeForm.to,
      price: Number(routeForm.price || 0)
    };
    if (item.from === item.to) {
      notify("Pickup and destination must be different");
      return;
    }
    const next = [...routes];
    if (editingRoute >= 0) next[editingRoute] = item;
    else next.push(item);
    update({ routes: next });
    setRouteForm({ from: cities[0] || "Agadir", to: cities[1] || "Taghazout", price: "" });
    setEditingRoute(-1);
    notify("Route saved");
  };

  const deleteRoute = index => {
    if (!window.confirm("Delete this route?")) return;
    update({ routes: routes.filter((_, i) => i !== index) });
  };

  const addCity = event => {
    event.preventDefault();
    const name = cityForm.trim();
    if (!name || cities.includes(name)) {
      notify("Enter a new city name");
      return;
    }
    update({ cities: [...cities, name] });
    setCityForm("");
    notify("City added");
  };

  const deleteCity = city => {
    const used = trips.some(t => t.pickup === city || t.destination === city);
    if (used) {
      notify("This city is used in saved trips");
      return;
    }
    if (!window.confirm(`Delete ${city}?`)) return;
    update({ cities: cities.filter(c => c !== city), routes: routes.filter(r => r.from !== city && r.to !== city) });
  };

  const exportCSV = (rows, filename) => {
    if (!rows.length) {
      notify("No data to export");
      return;
    }
    const headers = Object.keys(rows[0]);
    const escape = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [
      headers.map(escape).join(","),
      ...rows.map(row => headers.map(h => escape(row[h])).join(","))
    ].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportTrips = () => exportCSV(
    trips.map(t => ({
      Date: t.date,
      Time: t.time,
      Customer: t.customer,
      Phone: t.phone,
      Pickup: t.pickup,
      Destination: t.destination,
      Driver: drivers.find(d => d.id === t.driverId)?.name || "",
      Vehicle: t.vehicle,
      Passengers: t.passengers,
      Status: t.status,
      Price: t.price,
      Fuel: t.fuelCost,
      OtherCosts: t.otherCosts,
      Profit: tripProfit(t)
    })),
    "GO-TRANSFER-TRIPS.csv"
  );

  const exportExpenses = () => exportCSV(
    expenses.map(e => ({
      Date: e.date,
      Category: e.category,
      Description: e.description,
      Amount: e.amount,
      Notes: e.notes
    })),
    "GO-TRANSFER-EXPENSES.csv"
  );

  const printInvoice = trip => {
    const driver = drivers.find(d => d.id === trip.driverId);
    const safe = value => String(value || "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
    const win = window.open("", "_blank");
    if (!win) {
      notify("Please allow pop-ups to print the invoice");
      return;
    }
    win.document.write(`
      <html><head><title>GO TRANSFER Invoice</title>
      <style>
      body{font-family:Arial;padding:40px;color:#173d3b}
      h1{color:#174b45} .box{border:1px solid #ddd;padding:18px;margin:20px 0}
      .total{font-size:24px;font-weight:bold;margin-top:20px}
      </style></head><body>
      <h1>${safe(settingsForm.companyName || "GO TRANSFER")}</h1>
      <p>Transfer Invoice</p>
      <div class="box">
      <p><b>Date:</b> ${safe(trip.date)} &nbsp; <b>Time:</b> ${safe(trip.time)}</p>
      <p><b>Customer:</b> ${safe(trip.customer)}</p>
      <p><b>Phone:</b> ${safe(trip.phone)}</p>
      <p><b>Pickup:</b> ${safe(trip.pickup)}</p>
      <p><b>Destination:</b> ${safe(trip.destination)}</p>
      <p><b>Driver:</b> ${safe(driver?.name || "Not assigned")}</p>
      <p><b>Vehicle:</b> ${safe(trip.vehicle)}</p>
      <p><b>Passengers:</b> ${safe(trip.passengers)}</p>
      <p><b>Status:</b> ${safe(trip.status)}</p>
      </div>
      <div class="total">Total: ${money(trip.price)}</div>
      <p>Thank you for choosing us.</p>
      <script>window.onload=()=>window.print();<\/script>
      </body></html>
    `);
    win.document.close();
  };

  const backupData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `GO-TRANSFER-BACKUP-${today()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Backup downloaded");
  };

  const restoreData = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const restored = JSON.parse(reader.result);
        if (!restored || typeof restored !== "object" || !Array.isArray(restored.trips)) {
          throw new Error("Invalid backup");
        }
        if (!window.confirm("Restore this backup? Current data will be replaced.")) return;
        setData({
          trips: restored.trips || [],
          customers: restored.customers || [],
          cities: restored.cities || CITIES,
          routes: restored.routes || DEFAULT_ROUTES,
          expenses: restored.expenses || [],
          drivers: restored.drivers || [],
          settings: restored.settings || { companyName: "GO TRANSFER", currency: "MAD" }
        });
        notify("Backup restored");
      } catch {
        notify("Invalid backup file");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const saveSettings = event => {
    event.preventDefault();
    update({ settings: settingsForm });
    notify("Settings saved");
  };

  const periodTrips = trips.filter(t => {
    if (t.status === "Cancelled") return false;
    if (reportPeriod === "day") return t.date === reportDate;
    if (reportPeriod === "month") return String(t.date || "").slice(0, 7) === reportDate.slice(0, 7);
    return String(t.date || "").slice(0, 4) === reportDate.slice(0, 4);
  });

  const reportRevenue = periodTrips.reduce((s, t) => s + Number(t.price || 0), 0);
  const reportTripCosts = periodTrips.reduce((s, t) => s + Number(t.fuelCost || 0) + Number(t.otherCosts || 0), 0);
  const periodExpenses = expenses.filter(e => {
    if (reportPeriod === "day") return e.date === reportDate;
    if (reportPeriod === "month") return String(e.date || "").slice(0, 7) === reportDate.slice(0, 7);
    return String(e.date || "").slice(0, 4) === reportDate.slice(0, 4);
  });
  const reportOtherExpenses = periodExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  const navGroups = [
    {
      title: "Overview",
      items: [["dashboard", "▦", "Dashboard"]]
    },
    {
      title: "Operations",
      items: [
        ["booking", "＋", "New Trip / Booking"],
        ["history", "▤", "Trip History"],
        ["expenses", "↘", "Expenses"],
        ["drivers", "♙", "Drivers"]
      ]
    },
    {
      title: "Management",
      items: [
        ["customers", "♧", "Customers"],
        ["routes", "⌖", "Routes & Prices"],
        ["reports", "▥", "Reports"]
      ]
    },
    {
      title: "System",
      items: [
        ["settings", "⚙", "Settings"],
        ["backup", "⇧", "Backup & Restore"]
      ]
    }
  ];

  const pageTitles = {
    dashboard: "Dashboard",
    booking: editingTrip ? "Edit Trip" : "New Trip / Booking",
    history: "Trip History",
    expenses: "Expenses Management",
    drivers: "Drivers Management",
    customers: "Customers",
    routes: "Routes & Prices",
    reports: "Reports",
    settings: "Settings",
    backup: "Backup & Restore"
  };

  
  const changeTab = value => {
    setTab(value);
    setMenuOpen(false);
    setNotice("");
  };
  const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Logout error:", error.message);
  }
};

  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          console.error("Session error:", error.message);
        }

        setSession(data?.session ?? null);
      } catch (error) {
        console.error("Authentication error:", error);
        if (mounted) setSession(null);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    };

    loadSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (mounted) {
        setSession(newSession);
        setAuthLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (authLoading) {
    return (
      <div style={{ padding: 40 }}>
        Loading GO TRANSFER...
      </div>
    );
  }

  if (!session) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f3ed",
        fontFamily: "Arial"
      }}>
        <div style={{
          background: "white",
          padding: 35,
          borderRadius: 16,
          width: 340,
          maxWidth: "90%"
        }}>
          <h1 style={{ color: "#123f3d" }}>GO TRANSFER</h1>
          <h3>{authMode === "login" ? "Login" : "Create Account"}</h3>

          <input
            type="email"
            placeholder="Email"
            value={authEmail}
            onChange={e => setAuthEmail(e.target.value)}
            style={{ width: "100%", padding: 12, marginBottom: 12 }}
          />

          <input
            type="password"
            placeholder="Password"
            value={authPassword}
            onChange={e => setAuthPassword(e.target.value)}
            style={{ width: "100%", padding: 12, marginBottom: 12 }}
          />

          <button
            onClick={async () => {
              const result = authMode === "login"
                ? await supabase.auth.signInWithPassword({
                    email: authEmail,
                    password: authPassword
                  })
                : await supabase.auth.signUp({
                    email: authEmail,
                    password: authPassword
                  });

              if (result.error) {
                alert(result.error.message);
              } else if (authMode === "signup" && !result.data.session) {
                alert("Account created. Please check your email to confirm it.");
              } else {
                alert("Success!");
              }
            }}
            style={{
              width: "100%",
              padding: 13,
              background: "#123f3d",
              color: "white",
              border: 0,
              borderRadius: 8,
              cursor: "pointer"
            }}
          >
            {authMode === "login" ? "LOGIN" : "SIGN UP"}
          </button>

          <p
            onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
            style={{ cursor: "pointer", color: "#123f3d", marginTop: 18 }}
          >
            {authMode === "login"
              ? "Create a new account"
              : "Already have an account? Login"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="logo">GO <span>TRANSFER</span></div>
          <div className="tagline">TRANSPORT MANAGEMENT SYSTEM</div>
          {navGroups.map(group => (
            <div key={group.title}>
              <div className="nav-title">{group.title}</div>
              {group.items.map(([key, icon, label]) => (
                <button
                  key={key}
                  className={`nav-btn ${tab === key ? "active" : ""}`}
                  onClick={() => changeTab(key)}
                >
                  <span>{icon}</span>{label}
                </button>
              ))}
            </div>
          ))}
          <button
  className="nav-btn"
  onClick={handleLogout}
  style={{ marginTop: 15, color: "#ff6b6b" }}
>
  Logout
</button>
          <div className="footer-note">GO TRANSFER · Management</div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button className="btn light menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
              <div>
                <h1>{pageTitles[tab]}</h1>
                <div className="subtitle">Manage your transport business</div>
              </div>
            </div>
            <div className="date-pill">{new Date().toLocaleDateString()}</div>
          </div>

          {notice && <div className="notice">{notice}</div>}

          {tab === "dashboard" && (
            <>
              <div className="grid">
                <div className="card">
                  <div className="stat-icon">🚐</div>
                  <div className="stat-label">Total Trips</div>
                  <div className="stat-value">{trips.length}</div>
                </div>
                <div className="card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-label">Total Revenue</div>
                  <div className="stat-value">{money(totalRevenue)}</div>
                </div>
                <div className="card">
                  <div className="stat-icon">📉</div>
                  <div className="stat-label">Total Expenses</div>
                  <div className="stat-value">{money(totalExpenses)}</div>
                </div>
                <div className="card">
                  <div className="stat-icon">📈</div>
                  <div className="stat-label">Net Profit</div>
                  <div className={`stat-value ${netProfit < 0 ? "loss" : "profit"}`}>{money(netProfit)}</div>
                </div>
              </div>

              <div className="grid panel">
                <div className="card">
                  <div className="stat-label">Customers</div>
                  <div className="stat-value">{customers.length}</div>
                </div>
                <div className="card">
                  <div className="stat-label">Drivers</div>
                  <div className="stat-value">{drivers.length}</div>
                </div>
                <div className="card">
                  <div className="stat-label">Pending Trips</div>
                  <div className="stat-value">{trips.filter(t => t.status === "Pending").length}</div>
                </div>
                <div className="card">
                  <div className="stat-label">Completed Trips</div>
                  <div className="stat-value">{trips.filter(t => t.status === "Completed").length}</div>
                </div>
              </div>

              <section className="card panel">
                <div className="panel-title">
                  Recent Trips
                  <button className="btn light small" onClick={() => changeTab("history")}>View All</button>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th>Date</th><th>Customer</th><th>Route</th><th>Price</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {trips.slice(0, 6).map(t => (
                        <tr key={t.id}>
                          <td>{t.date}</td>
                          <td>{t.customer}</td>
                          <td>{t.pickup} → {t.destination}</td>
                          <td>{money(t.price)}</td>
                          <td><span className={`badge ${t.status}`}>{t.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!trips.length && <div className="empty">No trips recorded yet.</div>}
                </div>
              </section>
            </>
          )}

          {tab === "booking" && (
            <section className="card">
              <div className="panel-title">
                {editingTrip ? "Update Trip Information" : "Create a New Trip"}
                {editingTrip && <button className="btn light small" onClick={() => { setTripForm(initialTrip); setEditingTrip(""); }}>Cancel Edit</button>}
              </div>
              <form onSubmit={saveTrip}>
                <div className="row">
                  <div className="field">
                    <label>Customer Name *</label>
                    <input required value={tripForm.customer} onChange={e => setTripForm({ ...tripForm, customer: e.target.value })} list="customer-list" />
                    <datalist id="customer-list">
                      {customers.map(c => <option key={c.id} value={c.name} />)}
                    </datalist>
                  </div>
                  <div className="field">
                    <label>Phone Number</label>
                    <input value={tripForm.phone} onChange={e => setTripForm({ ...tripForm, phone: e.target.value })} />
                  </div>
                </div>
                <div className="row">
                  <div className="field">
                    <label>Pickup *</label>
                    <select required value={tripForm.pickup} onChange={e => {
                      const pickup = e.target.value;
                      const price = routePrice(pickup, tripForm.destination);
                      setTripForm({ ...tripForm, pickup, ...(price !== "" ? { price } : {}) });
                    }}>
                      {cities.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Destination *</label>
                    <select required value={tripForm.destination} onChange={e => {
                      const destination = e.target.value;
                      const price = routePrice(tripForm.pickup, destination);
                      setTripForm({ ...tripForm, destination, ...(price !== "" ? { price } : {}) });
                    }}>
                      {cities.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="row">
                  <div className="field">
                    <label>Travel Date *</label>
                    <input type="date" required value={tripForm.date} onChange={e => setTripForm({ ...tripForm, date: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Departure Time</label>
                    <input type="time" value={tripForm.time} onChange={e => setTripForm({ ...tripForm, time: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Passengers</label>
                    <input type="number" min="1" value={tripForm.passengers} onChange={e => setTripForm({ ...tripForm, passengers: e.target.value })} />
                  </div>
                </div>
                <div className="row">
                  <div className="field">
                    <label>Vehicle</label>
                    <select value={tripForm.vehicle} onChange={e => setTripForm({ ...tripForm, vehicle: e.target.value })}>
                      <option>Private Car</option>
                      <option>Van</option>
                      <option>Minibus</option>
                      <option>Bus</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Assign Driver</label>
                    <select value={tripForm.driverId} onChange={e => setTripForm({ ...tripForm, driverId: e.target.value })}>
                      <option value="">Not assigned</option>
                      {drivers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Booking Status</label>
                    <select value={tripForm.status} onChange={e => setTripForm({ ...tripForm, status: e.target.value })}>
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                    </select>
                  </div>
                </div>
                <div className="row">
                  <div className="field">
                    <label>Customer Price (MAD) *</label>
                    <input type="number" min="0" required value={tripForm.price} onChange={e => setTripForm({ ...tripForm, price: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Fuel Cost (MAD)</label>
                    <input type="number" min="0" value={tripForm.fuelCost} onChange={e => setTripForm({ ...tripForm, fuelCost: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Other Trip Costs (MAD)</label>
                    <input type="number" min="0" value={tripForm.otherCosts} onChange={e => setTripForm({ ...tripForm, otherCosts: e.target.value })} />
                  </div>
                </div>
                <div className="card" style={{ background: "#f6f8f4", marginBottom: 15 }}>
                  <div className="stat-label">Estimated Trip Profit</div>
                  <div className={`stat-value ${tripProfit(tripForm) < 0 ? "loss" : "profit"}`}>{money(tripProfit(tripForm))}</div>
                </div>
                <div className="field">
                  <label>Notes</label>
                  <textarea value={tripForm.notes} onChange={e => setTripForm({ ...tripForm, notes: e.target.value })} />
                </div>
                <button className="btn primary" type="submit">{editingTrip ? "UPDATE TRIP" : "SAVE TRIP"}</button>
              </form>
            </section>
          )}

          {tab === "history" && (
            <section className="card">
              <div className="panel-title">
                All Trips
                <button className="btn gold small" onClick={exportTrips}>Export to Excel</button>
              </div>
              <div className="row" style={{ marginBottom: 12 }}>
                <div className="field">
                  <label>Search trips</label>
                  <input className="search" placeholder="Customer, phone or city..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="field">
                  <label>Filter by status</label>
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                    <option>All</option>
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Date</th><th>Customer</th><th>Route</th><th>Driver</th><th>Price</th><th>Profit</th><th>Status</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {filteredTrips.map(t => (
                      <tr key={t.id}>
                        <td>{t.date}<br />{t.time}</td>
                        <td>{t.customer}<br /><span style={{ color: "#98a49e" }}>{t.phone}</span></td>
                        <td>{t.pickup} → {t.destination}</td>
                        <td>{drivers.find(d => d.id === t.driverId)?.name || "—"}</td>
                        <td>{money(t.price)}</td>
                        <td className={tripProfit(t) < 0 ? "loss" : "profit"}>{money(tripProfit(t))}</td>
                        <td><span className={`badge ${t.status}`}>{t.status}</span></td>
                        <td>
                          <div className="actions">
                            <button className="btn light small" onClick={() => editTrip(t)}>Edit</button>
                            <button className="btn light small" onClick={() => printInvoice(t)}>PDF</button>
                            <button className="btn danger small" onClick={() => deleteTrip(t.id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!filteredTrips.length && <div className="empty">No trips found.</div>}
              </div>
            </section>
          )}

          {tab === "expenses" && (
            <div className="two-col">
              <section className="card">
                <div className="panel-title">{editingExpense ? "Edit Expense" : "Add New Expense"}</div>
                <form onSubmit={saveExpense}>
                  <div className="field">
                    <label>Date</label>
                    <input type="date" required value={expenseForm.date} onChange={e => setExpenseForm({ ...expenseForm, date: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Category</label>
                    <select value={expenseForm.category} onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })}>
                      <option>Fuel</option>
                      <option>Maintenance</option>
                      <option>Insurance</option>
                      <option>Parking</option>
                      <option>Salary</option>
                      <option>Vehicle Rental</option>
                      <option>Office</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Description</label>
                    <input required value={expenseForm.description} onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Amount (MAD)</label>
                    <input type="number" min="0" required value={expenseForm.amount} onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })} />
                  </div>
                  <div className="field">
                    <label>Notes</label>
                    <textarea value={expenseForm.notes} onChange={e => setExpenseForm({ ...expenseForm, notes: e.target.value })} />
                  </div>
                  <button className="btn primary">{editingExpense ? "UPDATE EXPENSE" : "SAVE EXPENSE"}</button>
                  {editingExpense && <button type="button" className="btn light" style={{ marginLeft: 8 }} onClick={() => { setEditingExpense(""); setExpenseForm(initialExpense); }}>Cancel</button>}
                </form>
              </section>
              <section className="card">
                <div className="panel-title">
                  Expenses List
                  <button className="btn gold small" onClick={exportExpenses}>Export Excel</button>
                </div>
                <h2>{money(independentExpenses)}</h2>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th>Actions</th></tr></thead>
                    <tbody>
                      {expenses.map(e => (
                        <tr key={e.id}>
                          <td>{e.date}</td><td>{e.category}</td><td>{e.description}</td><td>{money(e.amount)}</td>
                          <td><div className="actions">
                            <button className="btn light small" onClick={() => editExpense(e)}>Edit</button>
                            <button className="btn danger small" onClick={() => deleteExpense(e.id)}>Delete</button>
                          </div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!expenses.length && <div className="empty">No expenses recorded.</div>}
                </div>
              </section>
            </div>
          )}

          {tab === "drivers" && (
            <div className="two-col">
              <section className="card">
                <div className="panel-title">{editingDriver ? "Edit Driver" : "Add Driver"}</div>
                <form onSubmit={saveDriver}>
                  <div className="field"><label>Driver Name *</label><input required value={driverForm.name} onChange={e => setDriverForm({ ...driverForm, name: e.target.value })} /></div>
                  <div className="field"><label>Phone</label><input value={driverForm.phone} onChange={e => setDriverForm({ ...driverForm, phone: e.target.value })} /></div>
                  <div className="field"><label>Vehicle</label><input value={driverForm.vehicle} onChange={e => setDriverForm({ ...driverForm, vehicle: e.target.value })} /></div>
                  <div className="field"><label>Plate Number</label><input value={driverForm.plate} onChange={e => setDriverForm({ ...driverForm, plate: e.target.value })} /></div>
                  <div className="field"><label>Notes</label><textarea value={driverForm.notes} onChange={e => setDriverForm({ ...driverForm, notes: e.target.value })} /></div>
                  <button className="btn primary">{editingDriver ? "UPDATE DRIVER" : "SAVE DRIVER"}</button>
                  {editingDriver && <button type="button" className="btn light" style={{ marginLeft: 8 }} onClick={() => { setEditingDriver(""); setDriverForm(initialDriver); }}>Cancel</button>}
                </form>
              </section>
              <section className="card">
                <div className="panel-title">Drivers List</div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Name</th><th>Phone</th><th>Vehicle</th><th>Plate</th><th>Actions</th></tr></thead>
                    <tbody>
                      {drivers.map(d => (
                        <tr key={d.id}>
                          <td>{d.name}</td><td>{d.phone}</td><td>{d.vehicle}</td><td>{d.plate}</td>
                          <td><div className="actions">
                            <button className="btn light small" onClick={() => editDriver(d)}>Edit</button>
                            <button className="btn danger small" onClick={() => deleteDriver(d.id)}>Delete</button>
                          </div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!drivers.length && <div className="empty">No drivers added.</div>}
                </div>
              </section>
            </div>
          )}

          {tab === "customers" && (
            <div className="two-col">
              <section className="card">
                <div className="panel-title">{editingCustomer ? "Edit Customer" : "Add Customer"}</div>
                <form onSubmit={saveCustomer}>
                  <div className="field"><label>Customer Name *</label><input required value={customerForm.name} onChange={e => setCustomerForm({ ...customerForm, name: e.target.value })} /></div>
                  <div className="field"><label>Phone</label><input value={customerForm.phone} onChange={e => setCustomerForm({ ...customerForm, phone: e.target.value })} /></div>
                  <div className="field"><label>Email</label><input type="email" value={customerForm.email} onChange={e => setCustomerForm({ ...customerForm, email: e.target.value })} /></div>
                  <div className="field"><label>Notes</label><textarea value={customerForm.notes} onChange={e => setCustomerForm({ ...customerForm, notes: e.target.value })} /></div>
                  <button className="btn primary">{editingCustomer ? "UPDATE CUSTOMER" : "SAVE CUSTOMER"}</button>
                  {editingCustomer && <button type="button" className="btn light" style={{ marginLeft: 8 }} onClick={() => { setEditingCustomer(""); setCustomerForm({ name: "", phone: "", email: "", notes: "" }); }}>Cancel</button>}
                </form>
              </section>
              <section className="card">
                <div className="panel-title">Customers List</div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Actions</th></tr></thead>
                    <tbody>
                      {customers.map(c => (
                        <tr key={c.id}>
                          <td>{c.name}</td><td>{c.phone}</td><td>{c.email}</td>
                          <td><div className="actions">
                            <button className="btn light small" onClick={() => editCustomer(c)}>Edit</button>
                            <button className="btn danger small" onClick={() => deleteCustomer(c.id)}>Delete</button>
                          </div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!customers.length && <div className="empty">No customers added.</div>}
                </div>
              </section>
            </div>
          )}

          {tab === "routes" && (
            <>
              <div className="two-col">
                <section className="card">
                  <div className="panel-title">{editingRoute >= 0 ? "Edit Route" : "Add Route & Price"}</div>
                  <form onSubmit={saveRoute}>
                    <div className="field">
                      <label>From</label>
                      <select value={routeForm.from} onChange={e => setRouteForm({ ...routeForm, from: e.target.value })}>
                        {cities.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>To</label>
                      <select value={routeForm.to} onChange={e => setRouteForm({ ...routeForm, to: e.target.value })}>
                        {cities.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>Price (MAD)</label>
                      <input type="number" min="0" required value={routeForm.price} onChange={e => setRouteForm({ ...routeForm, price: e.target.value })} />
                    </div>
                    <button className="btn primary">{editingRoute >= 0 ? "UPDATE ROUTE" : "SAVE ROUTE"}</button>
                    {editingRoute >= 0 && <button type="button" className="btn light" style={{ marginLeft: 8 }} onClick={() => { setEditingRoute(-1); setRouteForm({ from: cities[0], to: cities[1], price: "" }); }}>Cancel</button>}
                  </form>
                </section>
                <section className="card">
                  <div className="panel-title">Manage Cities</div>
                  <form onSubmit={addCity} className="row">
                    <div className="field"><label>New City</label><input value={cityForm} onChange={e => setCityForm(e.target.value)} placeholder="Enter city name" /></div>
                    <button className="btn primary" style={{ marginBottom: 14 }}>ADD CITY</button>
                  </form>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    {cities.map(city => (
                      <span key={city} className="badge" style={{ padding: 8 }}>
                        {city} <button onClick={() => deleteCity(city)} style={{ border: 0, background: "transparent", color: "#b54d3d" }}>×</button>
                      </span>
                    ))}
                  </div>
                </section>
              </div>
              <section className="card panel">
                <div className="panel-title">Available Routes & Prices</div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Pickup</th><th>Destination</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody>
                      {routes.map((r, index) => (
                        <tr key={`${r.from}-${r.to}-${index}`}>
                          <td>{r.from}</td><td>{r.to}</td><td>{money(r.price)}</td>
                          <td><div className="actions">
                            <button className="btn light small" onClick={() => { setRouteForm({ ...r }); setEditingRoute(index); }}>Edit</button>
                            <button className="btn danger small" onClick={() => deleteRoute(index)}>Delete</button>
                          </div></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!routes.length && <div className="empty">No routes configured.</div>}
                </div>
              </section>
            </>
          )}

          {tab === "reports" && (
            <>
              <section className="card">
                <div className="panel-title">Financial Reports</div>
                <div className="row">
                  <div className="field">
                    <label>Report Period</label>
                    <select value={reportPeriod} onChange={e => setReportPeriod(e.target.value)}>
                      <option value="day">Daily</option>
                      <option value="month">Monthly</option>
                      <option value="year">Yearly</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Select Date</label>
                    <input type="date" value={reportDate} onChange={e => setReportDate(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>&nbsp;</label>
                    <button className="btn gold" onClick={() => exportCSV(
                      periodTrips.map(t => ({
                        Date: t.date,
                        Customer: t.customer,
                        Route: `${t.pickup} - ${t.destination}`,
                        Revenue: t.price,
                        TripCosts: Number(t.fuelCost || 0) + Number(t.otherCosts || 0),
                        Profit: tripProfit(t)
                      })),
                      "GO-TRANSFER-PERIOD-REPORT.csv"
                    )}>Export Report</button>
                  </div>
                </div>
                <div className="grid">
                  <div className="card"><div className="stat-label">Trips</div><div className="stat-value">{periodTrips.length}</div></div>
                  <div className="card"><div className="stat-label">Revenue</div><div className="stat-value">{money(reportRevenue)}</div></div>
                  <div className="card"><div className="stat-label">Expenses</div><div className="stat-value">{money(reportTripCosts + reportOtherExpenses)}</div></div>
                  <div className="card"><div className="stat-label">Net Profit</div><div className={`stat-value ${reportRevenue - reportTripCosts - reportOtherExpenses < 0 ? "loss" : "profit"}`}>{money(reportRevenue - reportTripCosts - reportOtherExpenses)}</div></div>
                </div>
              </section>
              <section className="card panel">
                <div className="panel-title">Trip Details for Selected Period</div>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Date</th><th>Customer</th><th>Route</th><th>Revenue</th><th>Trip Costs</th><th>Profit</th></tr></thead>
                    <tbody>
                      {periodTrips.map(t => (
                        <tr key={t.id}>
                          <td>{t.date}</td><td>{t.customer}</td><td>{t.pickup} → {t.destination}</td>
                          <td>{money(t.price)}</td>
                          <td>{money(Number(t.fuelCost || 0) + Number(t.otherCosts || 0))}</td>
                          <td className={tripProfit(t) < 0 ? "loss" : "profit"}>{money(tripProfit(t))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!periodTrips.length && <div className="empty">No trips in this period.</div>}
                </div>
                <div style={{ marginTop: 18 }}>
                  <b>Independent expenses in this period: </b>{money(reportOtherExpenses)}
                </div>
              </section>
            </>
          )}

          {tab === "settings" && (
            <section className="card" style={{ maxWidth: 650 }}>
              <div className="panel-title">Business Settings</div>
              <form onSubmit={saveSettings}>
                <div className="field">
                  <label>Company Name</label>
                  <input value={settingsForm.companyName || ""} onChange={e => setSettingsForm({ ...settingsForm, companyName: e.target.value })} />
                </div>
                <div className="field">
                  <label>Currency</label>
                  <select value={settingsForm.currency || "MAD"} onChange={e => setSettingsForm({ ...settingsForm, currency: e.target.value })}>
                    <option value="MAD">MAD - Moroccan Dirham</option>
                  </select>
                </div>
                <button className="btn primary">SAVE SETTINGS</button>
              </form>
              <div className="footer-note">Your information is stored in this browser on this device.</div>
            </section>
          )}

          {tab === "backup" && (
            <section className="card" style={{ maxWidth: 700 }}>
              <div className="panel-title">Backup & Restore</div>
              <p style={{ color: "#788981", fontSize: 13, lineHeight: 1.7 }}>
                Download a backup copy of your trips, customers, drivers, expenses, routes and settings.
                You can restore this file later.
              </p>
              <div className="row" style={{ marginTop: 20 }}>
                <button className="btn primary" onClick={backupData}>DOWNLOAD BACKUP</button>
                <label className="btn gold">
                  RESTORE BACKUP
                  <input type="file" accept=".json,application/json" onChange={restoreData} style={{ display: "none" }} />
                </label>
              </div>
              <div className="notice" style={{ marginTop: 20 }}>
                Important: Keep your backup file somewhere safe. Restoring a backup replaces the current application data.
              </div>
            </section>
          )}
        </main>
      </div>
    </>
  );
  }