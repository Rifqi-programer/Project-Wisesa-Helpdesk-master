"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

const BRAND = "#9c1c47";

interface NotifItem {
  type: "sla" | "priority";
  title: string;
  message: string;
  isLink?: boolean;
  time?: string;
}

const DUMMY_NOTIFS: NotifItem[] = [
  {
    type: "sla",
    title: "SLA critical Warning",
    message: "Ticket #WSC-102 (Server Down) will soon exceed the SLA limit in 5 minutes.",
    isLink: true,
  },
  {
    type: "priority",
    title: "New Priority Tickets",
    message: `A new 'High' category ticket has entered your queue: "Login Error Apps".`,
    time: "12 Mins Ago",
  },
];

export default function NotificationPage() {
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
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Notification Teknisi</h1>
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
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Notification</h2>

        {/* Notification container */}
        <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden", backgroundColor: "white", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>

          {/* Header bar */}
          <div style={{ backgroundColor: BRAND, padding: "14px 24px", textAlign: "center" }}>
            <span style={{ color: "white", fontWeight: 700, fontSize: 15 }}>
              Notification({DUMMY_NOTIFS.length} new)
            </span>
          </div>

          {/* Notification cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {DUMMY_NOTIFS.map((n, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#fce8e8",
                  margin: "16px 16px",
                  borderRadius: 10,
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  textAlign: "center",
                }}
              >
                {/* Card title */}
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111827", margin: 0 }}>{n.title}</p>

                {/* Main message */}
                <p
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#111827",
                    margin: 0,
                    lineHeight: 1.5,
                    textDecoration: n.isLink ? "underline" : "none",
                    cursor: n.isLink ? "pointer" : "default",
                  }}
                >
                  {n.message}
                </p>

                {/* Timestamp */}
                {n.time && (
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#6b7280", margin: 0 }}>{n.time}</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
