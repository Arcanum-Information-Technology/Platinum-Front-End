import { Shield, UserCheck, Users, UserX } from "lucide-react";

interface UsersOverviewCardsProps {
  stats: { total: number; active: number; suspended: number; rolesCount: number };
}

export function UsersOverviewCards({ stats }: UsersOverviewCardsProps) {
  const cards = [
    { label: "Total Staff", value: stats.total, icon: Users, tone: "text-gray-900" },
    { label: "Active Staff", value: stats.active, icon: UserCheck, tone: "text-emerald-700" },
    { label: "Suspended Staff", value: stats.suspended, icon: UserX, tone: "text-rose-700" },
    { label: "Available Roles", value: stats.rolesCount, icon: Shield, tone: "text-[#855D19]" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-2xs flex items-center justify-between"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-gray-500">
                {c.label}
              </p>
              <p className={`mt-2 text-2xl font-bold ${c.tone}`}>{c.value}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF2E1] text-[#855D19]">
              <Icon className="h-5 w-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
