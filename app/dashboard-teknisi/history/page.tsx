"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

const BRAND = "#9c1c47";

interface HistoryRow {
  ticketId: string;
  subject: string;
  reporter: string;
  completionDate: string;
  statusSla: "On Time" | "Late";
}

const DUMMY: HistoryRow[] = Array.from({ length: 6 }, () => ({
  ticketId:       "#WSC-102",
  subject:        "Login Error",
  reporter:       "Rafa'\nAssidqi",
  completionDate: "18 May 2026",
  statusSla:      "On Time",
}));

const TH: React.CSSProperties = {
  padding: "13px 20px",
  color: "white",
  fontWeight: 600,
  fontSize: 14,
  backgroundColor: BRAND,
  textAlign: "left",
};

const TD: React.CSSProperties = {
  padding: "16px 20px",
  fontSize: 14,
  color: "#111827",
  verticalAlign: "middle",
  borderBottom: "1px solid #f3f4f6",
};

export default function HistoryPage() {
  const router = useRouter();
  const [ready, setReady]       = useState(false);
  const [userName, setUserName] = useState("Teknisi");

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try { const u = JSON.parse(localStorage.getItem("user") || "{}"); if (u?.name) setUserName(u.name); } catch { /**/ }
    setReady(true);
  }, [router]);

  if (!ready) return (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", border: `4px solid ${BRAND}`, borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>History</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{userName}</span>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${BRAND}`, backgroundColor: "#fdf2f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={17} color={BRAND} />
          </div>
        </div>
      </header>

      {/* Body */}
      <main style={{ flex: 1, padding: "28px 32px", backgroundColor: "#f9fafb" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 8 }}>History</h2>

        {/* Subtitle with history icon */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
          </svg>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Ticket Escalation Form</span>
        </div>

        {/* Table */}
        <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #e5e7eb", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", backgroundColor: "white" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={TH}>Ticket Id</th>
                <th style={TH}>Subject</th>
                <th style={TH}>Reporter</th>
                <th style={{ ...TH, textAlign: "center" }}>completion date</th>
                <th style={{ ...TH, textAlign: "center" }}>Status SLA</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY.map((row, i) => (
                <tr key={i} style={{ backgroundColor: "white" }}>
                  <td style={{ ...TD, fontWeight: 700 }}>{row.ticketId}</td>
                  <td style={TD}>{row.subject}</td>
                  <td style={TD}>{row.reporter.split("\n").map((l, j) => <span key={j}>{l}<br/></span>)}</td>
                  <td style={{ ...TD, textAlign: "center" }}>{row.completionDate}</td>
                  <td style={{ ...TD, textAlign: "center" }}>
                    <span style={{
                      backgroundColor: "#dcfce7",
                      color: "#16a34a",
                      fontSize: 13,
                      fontWeight: 600,
                      padding: "5px 18px",
                      borderRadius: 999,
                      display: "inline-block",
                    }}>
                      {row.statusSla}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
