import { OperationsSettingsCard } from "@/components/admin/settings/OperationsSettingsCard";
import { SecurityPasswordCard } from "@/components/admin/settings/SecurityPasswordCard";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#855D19]">
          System
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
          System Settings
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage reservation availability, concierge contact details, and admin account security.
        </p>
      </div>

      <OperationsSettingsCard />
      <SecurityPasswordCard />
    </div>
  );
}
