"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const BRAND = "#9c1c47";
const BRAND_DARK = "#7a1538";

// ── Icons ─────────────────────────────────────────────────────────────────
function IconDashboard() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}
function IconTicket() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 3v4M8 3v4M2 11h20"/>
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
function IconBell() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  );
}
function IconNote() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  );
}
function IconEscalate() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 11 21 7 17 3"/>
      <line x1="21" y1="7" x2="9" y2="7"/>
      <polyline points="7 21 3 17 7 13"/>
      <line x1="15" y1="17" x2="3" y2="17"/>
    </svg>
  );
}
function IconHistory() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10"/>
      <path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
    </svg>
  );
}
function IconLogout() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  );
}

// ── Nav items ─────────────────────────────────────────────────────────────
const NAV = [
  { href: "/dashboard-teknisi",                  label: "Dashboard",        Icon: IconDashboard, badge: null },
  { href: "/dashboard-teknisi/ticket-queue",      label: "Tickets Queue",    Icon: IconTicket,    badge: 23   },
  { href: "/dashboard-teknisi/start-working",     label: "Start Working",    Icon: IconClock,     badge: null },
  { href: "/dashboard-teknisi/notification",      label: "Notification",     Icon: IconBell,      badge: 23   },
  { href: "/dashboard-teknisi/internal-note",     label: "Internal Note",    Icon: IconNote,      badge: null },
  { href: "/dashboard-teknisi/escalate-tickets",  label: "Escalate Tickets", Icon: IconEscalate,  badge: null },
  { href: "/dashboard-teknisi/history",           label: "History",          Icon: IconHistory,   badge: null },
];

const linkBase: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "11px 14px",
  borderRadius: 8,
  textDecoration: "none",
  fontSize: 14,
  transition: "background-color 0.15s, color 0.15s",
  cursor: "pointer",
  border: "none",
  width: "100%",
  boxSizing: "border-box",
  background: "transparent",
};

// ── Component ─────────────────────────────────────────────────────────────
export default function TeknisiSidebar() {
  const pathname = usePathname();
  const router   = useRouter();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    router.replace("/login");
  }

  return (
    <aside style={{ width: 260, minWidth: 260, backgroundColor: BRAND, display: "flex", flexDirection: "column", minHeight: "100vh" }}>

      {/* ── Logo ── */}
      <div style={{ padding: "28px 24px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M4 24 L9 8 L14 24 L17 12 L20 24 L27 6" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <div style={{ color: "white", fontSize: 18, fontWeight: 700, letterSpacing: "-0.3px", lineHeight: 1.2 }}>wisecon</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", lineHeight: 1.4 }}>
              HELPDESK &amp; TICKETING
            </div>
          </div>
        </div>
      </div>

      {/* ── Nav ── */}
      <nav style={{ flex: 1, padding: "4px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map(({ href, label, Icon, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              style={{
                ...linkBase,
                backgroundColor: active ? "rgba(255,255,255,0.18)" : "transparent",
                color: active ? "white" : "rgba(255,255,255,0.72)",
                fontWeight: active ? 700 : 500,
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.color = "white";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)";
                }
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Icon />
                {label}
              </span>
              {badge !== null && (
                <span style={{ backgroundColor: "white", color: BRAND, fontSize: 10, fontWeight: 700, borderRadius: 999, minWidth: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Logout ── */}
      <div style={{ padding: "12px 12px 24px" }}>
        <button
          onClick={handleLogout}
          style={{ ...linkBase, color: "rgba(255,255,255,0.72)", fontWeight: 500 }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
            (e.currentTarget as HTMLElement).style.color = "white";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)";
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <IconLogout />
            Logout
          </span>
        </button>
      </div>

    </aside>
  );
}
