"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

interface TicketQueueRow {
  id: string;
  subject: string;
  requester: string;
  priority: "Very High" | "High" | "Medium" | "Low";
  slaDeadline: string;
}

const DUMMY: TicketQueueRow[] = Array.from({ length: 8 }, () => ({
  id: "#WSC-102",
  subject: "Server Down- Main Office",
  requester: "Budi santoso",
  priority: "Very High",
  slaDeadline: "28M Left",
}));

const PRIORITY_STYLE: Record<string, React.CSSProperties> = {
  "Very High": { backgroundColor: "#fecdd3", color: "#be123c", fontWeight: 600 },
  "High":      { backgroundColor: "#fed7aa", color: "#c2410c", fontWeight: 600 },
  "Medium":    { backgroundColor: "#fef08a", color: "#a16207", fontWeight: 600 },
  "Low":       { backgroundColor: "#bbf7d0", color: "#15803d", fontWeight: 600 },
};

const SLA_STYLE: React.CSSProperties = {
  backgroundColor: "#fed7aa",
  color: "#c2410c",
  fontWeight: 600,
};

const BRAND      = "#9c1c47";
const BRAND_DARK = "#7a1538";

const TH: React.CSSProperties = {
  padding: "14px 20px",
  color: "white",
  fontWeight: 600,
  fontSize: 14,
  textAlign: "left",
  backgroundColor: BRAND,
};

const TD: React.CSSProperties = {
  padding: "16px 20px",
  fontSize: 14,
  color: "#111827",
  verticalAlign: "middle",
};

export default function TicketQueuePage() {
  const router = useRouter();
  const [ready, setReady]       = useState(false);
  const [userName, setUserName] = useState("Teknisi");

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try {
      const u = JSON.parse(localStorage.getItem("user") || "{}");
      if (u?.name) setUserName(u.name);
    } catch { /**/ }
    setReady(true);
  }, [router]);

  if (!ready) return (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", border: `4px solid ${BRAND}`, borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>

      {/* ── Header ── */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Tickets Queue Teknisi</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{userName}</span>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${BRAND}`, backgroundColor: "#fdf2f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={17} color={BRAND} />
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <main style={{ flex: 1, padding: "28px 32px" }}>

        {/* Page title */}
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginBottom: 20, textDecoration: "underline" }}>
          Tickets Queue Teknisi
        </h2>

        {/* Table */}
        <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #e5e7eb", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr>
                <th style={TH}>Ticket Id</th>
                <th style={TH}>Subject</th>
                <th style={{ ...TH, textAlign: "center" }}>Requester</th>
                <th style={{ ...TH, textAlign: "center" }}>Priority</th>
                <th style={{ ...TH, textAlign: "center" }}>Sla Deadline</th>
                <th style={{ ...TH, textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY.map((row, i) => (
                <tr key={i} style={{ backgroundColor: "white", borderBottom: "1px solid #f3f4f6" }}>
                  <td style={TD}>
                    <span style={{ fontWeight: 600, color: "#111827" }}>{row.id}</span>
                  </td>
                  <td style={TD}>{row.subject}</td>
                  <td style={{ ...TD, textAlign: "center" }}>{row.requester}</td>
                  <td style={{ ...TD, textAlign: "center" }}>
                    <span style={{ ...PRIORITY_STYLE[row.priority], padding: "4px 14px", borderRadius: 999, fontSize: 12, display: "inline-block" }}>
                      {row.priority}
                    </span>
                  </td>
                  <td style={{ ...TD, textAlign: "center" }}>
                    <span style={{ ...SLA_STYLE, padding: "4px 14px", borderRadius: 999, fontSize: 12, display: "inline-block" }}>
                      {row.slaDeadline}
                    </span>
                  </td>
                  <td style={{ ...TD, textAlign: "center" }}>
                    <button
                      style={{ backgroundColor: BRAND_DARK, color: "white", border: "none", borderRadius: 999, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND_DARK; }}
                    >
                      Pick Tickets
                    </button>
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
