  import TeknisiSidebar from "@/components/teknisi/TeknisiSidebar";

export default function DashboardTeknisiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* ── SIDEBAR — always left, fixed width ── */}
      <TeknisiSidebar />

      {/* ── CONTENT — fills remaining width ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          backgroundColor: "#f9fafb",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
