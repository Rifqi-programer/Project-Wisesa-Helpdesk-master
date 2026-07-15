"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

const BRAND      = "#9c1c47";
const BRAND_DARK = "#7a1538";

export default function EscalateTicketsPage() {
  const router = useRouter();
  const [ready, setReady]           = useState(false);
  const [userName, setUserName]     = useState("Teknisi");
  const [department, setDepartment] = useState("");
  const [reason, setReason]         = useState("");
  const [submitted, setSubmitted]   = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) { router.replace("/login"); return; }
    try { const u = JSON.parse(localStorage.getItem("user") || "{}"); if (u?.name) setUserName(u.name); } catch { /**/ }
    setReady(true);
  }, [router]);

  function handleSubmit() {
    if (!department.trim() || !reason.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  if (!ready) return (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, borderRadius: "50%", border: `4px solid ${BRAND}`, borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
    </div>
  );

  const labelStyle: React.CSSProperties = {
    fontSize: 13, fontWeight: 700, color: "white",
    marginBottom: 8, display: "block",
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", boxSizing: "border-box",
    borderRadius: 8, border: "none",
    padding: "12px 16px", fontSize: 14,
    color: "#111827", outline: "none",
    fontFamily: "inherit", backgroundColor: "white",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", backgroundColor: "white", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Escalate Tickets</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{userName}</span>
          <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${BRAND}`, backgroundColor: "#fdf2f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={17} color={BRAND} />
          </div>
        </div>
      </header>

      {/* Body */}
      <main style={{ flex: 1, padding: "28px 32px", backgroundColor: "#f9fafb" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Escalate Tickets</h2>

        {/* Card */}
        <div style={{ backgroundColor: "white", borderRadius: 14, border: "1px solid #e5e7eb", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>

          {/* Form title */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "22px 24px 16px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BRAND} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 11 21 7 17 3"/><line x1="21" y1="7" x2="9" y2="7"/>
              <polyline points="7 21 3 17 7 13"/><line x1="15" y1="17" x2="3" y2="17"/>
            </svg>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#111827" }}>Ticket Escalation Form</span>
          </div>

          {/* ── Form section (maroon bg) ── */}
          <div style={{ backgroundColor: BRAND, margin: "0 16px 14px", borderRadius: 12, padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Escalating Goals */}
            <div>
              <label style={labelStyle}>Escalating Goals</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Select Department"
                style={inputStyle}
              />
            </div>

            {/* Reason For Escalation */}
            <div>
              <label style={labelStyle}>Reason For Escalation</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="explain why this issue needs to be escalated and what you have tried...."
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
          </div>

          {/* ── Info section (maroon bg) ── */}
          <div style={{ backgroundColor: BRAND, margin: "0 16px 22px", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Rapid Decision Making</p>
            <p style={{ fontSize: 13, color: "white", margin: 0, lineHeight: 1.65 }}>
              Technicians don&apos;t just &quot;throw&quot; issues, but provide full context through escalation forms.
            </p>
            <p style={{ fontSize: 13, color: "white", margin: 0, lineHeight: 1.65, textDecoration: "underline", cursor: "pointer" }}>
              Key Input: Descriptions of technical findings help subsequent experts continue the work without starting from scratch.
            </p>
          </div>

          {/* Submit */}
          <div style={{ display: "flex", justifyContent: "center", padding: "0 16px 28px" }}>
            {submitted ? (
              <div style={{ backgroundColor: "#dcfce7", color: "#16a34a", borderRadius: 999, padding: "12px 32px", fontSize: 14, fontWeight: 700 }}>
                ✓ Sent to admin for reassignment!
              </div>
            ) : (
              <button
                onClick={handleSubmit}
                style={{ backgroundColor: BRAND, color: "white", border: "none", borderRadius: 999, padding: "12px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND_DARK; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = BRAND; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="17 11 21 7 17 3"/><line x1="21" y1="7" x2="9" y2="7"/>
                  <polyline points="7 21 3 17 7 13"/><line x1="15" y1="17" x2="3" y2="17"/>
                </svg>
                send to admin for reassignment
              </button>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
