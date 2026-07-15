"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Calendar, User } from "lucide-react";
import TeknisiStatCards from "@/components/teknisi/TeknisiStatCards";
import TeknisiTicketTable, { TeknisiTicketRow } from "@/components/teknisi/TeknisiTicketTable";

const DUMMY: TeknisiTicketRow[] = [
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Work",    timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Antri",   timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Waiting", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
  { id: "#WIS-0076", problem: "Button Pada Navbar Tidak bisa di klik", category: "Bug", status: "Selesai", timer: "2 Hours Ago", date: "18/05/26\n17:17:10" },
];

function formatDateID(d: Date) {
  const days = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export default function DashboardTeknisiPage() {
  const router = useRouter();
  const [ready, setReady]       = useState(false);
  const [search, setSearch]     = useState("");
  const [todayStr, setTodayStr] = useState("");
  const [userName, setUserName] = useState("Teknisi");

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try {
      const u = JSON.parse(localStorage.getItem("user") || "{}");
      if (u?.name) setUserName(u.name);
    } catch { /**/ }
    setTodayStr(formatDateID(new Date()));
    setReady(true);
  }, [router]);

  const filtered = DUMMY.filter((t) =>
    [t.id, t.problem, t.category].some((v) =>
      v.toLowerCase().includes(search.toLowerCase())
    )
  );

  if (!ready) {
    return (
      <div style={{ display:"flex", flex:1, alignItems:"center", justifyContent:"center" }}>
        <div style={{ width:32, height:32, borderRadius:"50%", border:"4px solid #9c1c47", borderTopColor:"transparent", animation:"spin 0.7s linear infinite" }} />
      </div>
    );
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, minHeight:"100vh" }}>

      {/* ── TOP HEADER ── */}
      <header style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"16px 32px", backgroundColor:"white",
        borderBottom:"1px solid #e5e7eb", boxShadow:"0 1px 3px rgba(0,0,0,0.06)",
        position:"sticky", top:0, zIndex:20,
      }}>
        <h1 style={{ fontSize:22, fontWeight:700, color:"#111827", margin:0 }}>Dashboard Teknisi</h1>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:14, fontWeight:500, color:"#374151" }}>{userName}</span>
          <div style={{
            width:36, height:36, borderRadius:"50%", border:"2px solid #9c1c47",
            backgroundColor:"#fdf2f6", display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <User size={17} color="#9c1c47" />
          </div>
        </div>
      </header>

      {/* ── BODY ── */}
      <main style={{ flex:1, padding:"24px 32px", display:"flex", flexDirection:"column", gap:20 }}>

        {/* Search + Date */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:16 }}>
          <div style={{ position:"relative", width:340 }}>
            <Search size={15} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#9ca3af", pointerEvents:"none" }} />
            <input
              id="search-tickets"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width:"100%", paddingLeft:36, paddingRight:14, paddingTop:9, paddingBottom:9,
                borderRadius:8, border:"1px solid #d1d5db", fontSize:13, outline:"none",
                boxSizing:"border-box",
              }}
            />
          </div>
          {todayStr && (
            <div style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, fontWeight:500, color:"#4b5563", backgroundColor:"white", border:"1px solid #e5e7eb", borderRadius:8, padding:"8px 16px" }}>
              <Calendar size={14} color="#9ca3af" />
              {todayStr}
            </div>
          )}
        </div>

        {/* Stat cards */}
        <TeknisiStatCards />

        {/* Ticket table */}
        <TeknisiTicketTable rows={filtered} />

      </main>
    </div>
  );
}
