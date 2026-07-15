"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

const BRAND      = "#9c1c47";
const BRAND_DARK = "#7a1538";

interface NoteItem {
  author?: string;
  message: string;
  time: string;
}

const DUMMY_NOTES: NoteItem[] = [
  {
    message: "Sudah mencoba reset cache pada browser user, tapi masalah masih berlanjut. Kemungkinan bug di API middleware.",
    time: "10:30 AM",
  },
  {
    author: "Technisian : Rafa",
    message: "Investigasi database menunjukkan adanya duplicate entry pada tabel users_session.  Perlu koordinasi dengan tim backend.",
    time: "10:30 AM",
  },
  {
    author: "Technisian : Rafa",
    message: "Investigasi database menunjukkan adanya duplicate entry pada tabel users_session.  Perlu koordinasi dengan tim backend.",
    time: "10:30 AM",
  },
];

export default function InternalNotePage() {
  const router = useRouter();
  const [ready, setReady]       = useState(false);
  const [userName, setUserName] = useState("Teknisi");
  const [notes, setNotes]       = useState<NoteItem[]>(DUMMY_NOTES);
  const [input, setInput]       = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try { const u = JSON.parse(localStorage.getItem("user") || "{}"); if (u?.name) setUserName(u.name); } catch { /**/ }
    setReady(true);
  }, [router]);

  function handleAdd() {
    if (!input.trim()) return;
    const now = new Date();
    const hh  = String(now.getHours()).padStart(2, "0");
    const mm  = String(now.getMinutes()).padStart(2, "0");
    setNotes((prev) => [...prev, { author: `Technisian : ${userName}`, message: input.trim(), time: `${hh}:${mm}` }]);
    setInput("");
  }

  if (!ready) return (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", border: `4px solid ${BRAND}`, borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Internal Note</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{userName}</span>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${BRAND}`, backgroundColor: "#fdf2f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={17} color={BRAND} />
          </div>
        </div>
      </header>

      {/* Body */}
      <main style={{ flex: 1, padding: "28px 32px", backgroundColor: "#f9fafb" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Internal Note</h2>

        {/* Inner title */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
          {/* Person + note icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BRAND} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span style={{ fontSize: 17, fontWeight: 700, color: BRAND }}>Internal Note</span>
        </div>

        {/* Maroon note container */}
        <div style={{ backgroundColor: BRAND, borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
          {notes.map((n, i) => (
            <div key={i} style={{ backgroundColor: "white", borderRadius: 10, padding: "12px 16px" }}>
              {n.author && (
                <p style={{ fontSize: 11, fontWeight: 700, color: "#374151", margin: "0 0 4px" }}>{n.author}</p>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <p style={{ fontSize: 13, color: "#111827", margin: 0, lineHeight: 1.6, flex: 1 }}>{n.message}</p>
                <span style={{ fontSize: 11, color: "#6b7280", whiteSpace: "nowrap", fontWeight: 600 }}>{n.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={"Write the results of the investigation and\ninternal notes here"}
          rows={4}
          style={{
            width: "100%", boxSizing: "border-box", borderRadius: 10,
            border: "1.5px solid #e5e7eb", padding: "16px 20px", fontSize: 15,
            color: "#6b7280", resize: "vertical", fontFamily: "inherit",
            outline: "none", marginBottom: 16, textAlign: "center",
          }}
        />

        {/* Add button */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            onClick={handleAdd}
            style={{ backgroundColor: BRAND, color: "white", border: "none", borderRadius: 999, padding: "12px 32px", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND_DARK; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND; }}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
            Add Internal Note
          </button>
        </div>
      </main>
    </div>
  );
}
