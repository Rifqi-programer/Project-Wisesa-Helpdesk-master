"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

const BRAND      = "#9c1c47";
const BRAND_DARK = "#7a1538";

function pad(n: number) { return String(n).padStart(2, "0"); }

function formatTimer(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

export default function StartWorkingPage() {
  const router = useRouter();
  const [ready, setReady]       = useState(false);
  const [userName, setUserName] = useState("Teknisi");
  const [running, setRunning]   = useState(false);
  const [elapsed, setElapsed]   = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try { const u = JSON.parse(localStorage.getItem("user") || "{}"); if (u?.name) setUserName(u.name); } catch { /**/ }
    setReady(true);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [router]);

  function handleStart() {
    if (running) return;
    setRunning(true);
    intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
  }

  function handleStop() {
    if (!running) return;
    setRunning(false);
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  }

  if (!ready) return (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", border: `4px solid ${BRAND}`, borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
    </div>
  );

  const infoBox: React.CSSProperties = {
    flex: 1, border: `1.5px solid ${BRAND}`, borderRadius: 8, padding: "14px 20px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
  };

  const btnStyle = (isStop: boolean): React.CSSProperties => ({
    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
    backgroundColor: isStop ? "transparent" : BRAND,
    color: isStop ? BRAND : "white",
    border: `2px solid ${BRAND}`,
    borderRadius: 999, padding: "11px 40px", fontSize: 14, fontWeight: 700,
    cursor: "pointer", minWidth: 200, transition: "background-color 0.15s",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Start Working</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{userName}</span>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${BRAND}`, backgroundColor: "#fdf2f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={17} color={BRAND} />
          </div>
        </div>
      </header>

      {/* Body */}
      <main style={{ flex: 1, padding: "28px 32px", backgroundColor: "#f9fafb" }}>

        {/* Section title */}
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 6 }}>Start Working</h2>

        {/* Ticket meta + Pending badge */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", margin: 0 }}>Ticket #WSC-2024-0518</p>
            <p style={{ fontSize: 12, color: "#6b7280", margin: "2px 0 0" }}>Real-time Timer</p>
          </div>
          <span style={{ backgroundColor: "#fce7f3", color: BRAND, fontWeight: 700, fontSize: 12, padding: "4px 14px", borderRadius: 999, border: `1px solid ${BRAND}` }}>
            Pending
          </span>
        </div>

        {/* Info boxes: Reporter | Priority | SLA Time */}
        <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
          <div style={infoBox}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>Reporter</span>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>Rafa' Assidqi</span>
          </div>
          <div style={infoBox}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>Priority</span>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>High</span>
          </div>
          <div style={infoBox}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>SLA Time</span>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#111827", fontFamily: "monospace" }}>04:00:00</span>
          </div>
        </div>

        {/* Timer box */}
        <div style={{ backgroundColor: "white", border: "1.5px solid #e5e7eb", borderRadius: 12, padding: "48px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          {/* Clock display */}
          <div style={{ fontSize: 52, fontWeight: 900, fontFamily: "monospace", letterSpacing: "0.05em", color: "#111827" }}>
            {formatTimer(elapsed)}
          </div>

          {/* Instruction */}
          <p style={{ fontSize: 16, fontWeight: 700, color: "#111827", textAlign: "center", lineHeight: 1.6, maxWidth: 420, margin: 0 }}>
            Click the button below to<br />
            start working on your<br />
            ticket and record your work time.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
            <button onClick={handleStart} style={btnStyle(false)}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND_DARK; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND; }}
            >
              {/* Play icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Start Working
            </button>
            <button onClick={handleStop} style={btnStyle(true)}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#fdf2f6"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
            >
              {/* Pause icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              Stop Working
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
