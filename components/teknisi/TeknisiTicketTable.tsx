export type TicketStatus = "Waiting" | "Work" | "Antri" | "Selesai";

export interface TeknisiTicketRow {
  id: string;
  problem: string;
  category: string;
  status: TicketStatus;
  timer: string;
  date: string;
}

const statusConfig: Record<
  TicketStatus,
  { bg: string; text: string; dotColor: string; label: string; icon?: string }
> = {
  Waiting: {
    bg: "#FDE68A",
    text: "#78350F",
    dotColor: "#D97706",
    label: "Waiting",
    icon: "⏸",
  },
  Work: {
    bg: "#3B82F6",
    text: "#FFFFFF",
    dotColor: "#93C5FD",
    label: "Work",
    icon: "●",
  },
  Antri: {
    bg: "#EF4444",
    text: "#FFFFFF",
    dotColor: "#FCA5A5",
    label: "Antri",
    icon: "⏸",
  },
  Selesai: {
    bg: "#22C55E",
    text: "#FFFFFF",
    dotColor: "#86EFAC",
    label: "Selesai",
    icon: "✓",
  },
};

export default function TeknisiTicketTable({ rows }: { rows: TeknisiTicketRow[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <p className="px-6 py-4 text-sm font-bold text-gray-900 border-b border-gray-100">
        Customer Complaints
      </p>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/60">
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Ticket
            </th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Problem
            </th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Status
            </th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Timer
            </th>
            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const cfg = statusConfig[row.status];
            const isLast = i === rows.length - 1;
            return (
              <tr
                key={`${row.id}-${i}`}
                className={`transition-colors hover:bg-gray-50/70 ${
                  !isLast ? "border-b border-gray-100" : ""
                }`}
              >
                {/* Ticket ID */}
                <td className="px-6 py-3.5 font-bold text-gray-900 whitespace-nowrap">
                  {row.id}
                </td>

                {/* Problem */}
                <td className="px-6 py-3.5 max-w-xs">
                  <p className="text-gray-800 font-medium leading-snug">{row.problem}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Kategori: <span className="font-semibold">{row.category}</span>
                  </p>
                </td>

                {/* Status badge */}
                <td className="px-6 py-3.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap"
                    style={{ backgroundColor: cfg.bg, color: cfg.text }}
                  >
                    <span className="text-[10px] leading-none">{cfg.icon}</span>
                    {cfg.label}
                  </span>
                </td>

                {/* Timer */}
                <td className="px-6 py-3.5 text-gray-500 whitespace-nowrap text-sm">
                  {row.timer}
                </td>

                {/* Date */}
                <td className="px-6 py-3.5 text-gray-500 whitespace-nowrap text-sm">
                  {row.date}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
