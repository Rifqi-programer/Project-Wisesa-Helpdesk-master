import { TrendingUp, TrendingDown, CheckCheck, ArrowLeftRight } from "lucide-react";

const stats = [
  {
    label: "Incoming Ticket",
    value: 20,
    change: "+5 (42%)",
    up: true,
    Icon: ArrowLeftRight,
  },
  {
    label: "Exit Ticket",
    value: 25,
    change: "-5 (40%)",
    up: false,
    Icon: ArrowLeftRight,
  },
  {
    label: "Resolved Today",
    value: 25,
    change: "+5 (40%)",
    up: true,
    Icon: CheckCheck,
  },
];

export default function TeknisiStatCards() {
  return (
    <div
      className="grid grid-cols-3 bg-white rounded-xl overflow-hidden"
      style={{ border: "1px solid #e5e7eb" }}
    >
      {stats.map((s, i) => {
        const Trend = s.up ? TrendingUp : TrendingDown;
        const trendColor = s.up ? "#16a34a" : "#dc2626";
        const isLast = i === stats.length - 1;
        return (
          <div
            key={s.label}
            className="px-6 py-5 flex flex-col gap-1"
            style={{
              borderRight: !isLast ? "1px solid #e5e7eb" : undefined,
              borderTop: "3px solid #9c1c47",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{s.label}</span>
              <s.Icon size={17} className="text-gray-400" />
            </div>
            <p className="text-[38px] font-bold text-gray-900 leading-tight">{s.value}</p>
            <div className="flex items-center gap-1.5">
              <Trend size={13} style={{ color: trendColor }} />
              <span className="text-xs font-semibold" style={{ color: trendColor }}>
                {s.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
