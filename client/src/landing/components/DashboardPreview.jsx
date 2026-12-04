import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Microscope,
  Pill,
  ReceiptText,
  Search,
  Siren,
  UserRound,
  Users,
} from "lucide-react";

const MODULES = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Users, label: "Patients", active: false },
  { icon: CalendarDays, label: "Appointments", active: false },
  { icon: Pill, label: "Pharmacy", active: false },
  { icon: Microscope, label: "Diagnostics", active: false },
  { icon: ReceiptText, label: "Billing", active: false },
];

const PATHWAY_ROWS = [
  { icon: ClipboardList, title: "Registration", target: "Front desk queue" },
  { icon: Microscope, title: "Lab order", target: "Verified report" },
  { icon: Pill, title: "Prescription", target: "Pharmacy dispensing" },
];

const BAR_HEIGHTS = ["44%", "66%", "52%", "78%", "60%", "88%", "56%"];

/**
 * Illustrative operations console used as the hero visual.
 * Deliberately structural: module labels, workflow stages and abstract
 * chart shapes — no patient information and no numerical claims.
 */
export default function DashboardPreview() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl bg-white shadow-[0_32px_64px_-28px_rgba(15,23,42,0.28),0_8px_24px_-12px_rgba(15,23,42,0.12)] ring-1 ring-[#172b35]/[0.06]"
    >
      {/* Console top bar */}
      <div className="flex h-12 items-center justify-between gap-4 border-b border-[#eef1f1] px-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#0f766e]" />
          <span className="text-[13px] font-semibold text-[#172b35]">Operations Console</span>
          <span className="hidden rounded-full bg-[#eef7f4] px-2 py-0.5 text-[11px] font-medium text-[#0f766e] sm:inline">
            Nivora Care
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden h-8 w-44 items-center gap-2 rounded-lg bg-[#f4f6f6] px-3 text-[12px] text-[#8b9aa0] sm:flex">
            <Search className="h-3.5 w-3.5" />
            <span>Search records</span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef1f1] text-[#52656e]">
            <UserRound className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Module rail — contextual hospital module labels */}
        <nav className="hidden w-44 shrink-0 border-r border-[#eef1f1] px-3 py-4 sm:block">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9aa8ad]">
            Modules
          </p>
          <ul className="space-y-1">
            {MODULES.map(({ icon: Icon, label, active }) => (
              <li
                key={label}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] ${
                  active
                    ? "bg-[#eef7f4] font-semibold text-[#0f766e]"
                    : "font-medium text-[#52656e]"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[#0f766e]" : "text-[#8b9aa0]"}`} />
                {label}
              </li>
            ))}
          </ul>
        </nav>

        {/* Console body */}
        <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#172b35]">Operations overview</h3>
            <span className="flex items-center gap-1.5 rounded-full bg-[#eef7f4] px-2.5 py-1 text-[11px] font-medium text-[#0f766e]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0f766e]" />
              Live
            </span>
          </div>

          {/* Abstract metric tiles — labels only, no numerical claims */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#f7f8f8] p-3">
              <p className="text-[12px] font-medium text-[#52656e]">Appointments</p>
              <div className="mt-3 flex h-10 items-end gap-1.5">
                {BAR_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`w-full rounded-sm ${i % 3 === 1 ? "bg-[#0f766e]" : "bg-[#c9d6d4]"}`}
                    style={{ height: h }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-[#f7f8f8] p-3">
              <p className="text-[12px] font-medium text-[#52656e]">Bed occupancy</p>
              <div className="mt-3 flex h-10 items-center gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-4 w-full rounded-[3px] ${i < 5 ? "bg-[#0f766e]" : "bg-[#dde5e4]"}`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-[#f7f8f8] p-3">
              <p className="text-[12px] font-medium text-[#52656e]">Reports pending</p>
              <div className="mt-3 space-y-2">
                <span className="block h-2.5 w-full rounded-full bg-[#dde5e4]" />
                <span className="block h-2.5 w-4/5 rounded-full bg-[#dde5e4]" />
                <span className="block h-2.5 w-3/5 rounded-full bg-[#c9d6d4]" />
              </div>
            </div>
          </div>

          {/* Care pathway list — workflow stages, not patient records */}
          <div className="rounded-xl border border-[#eef1f1] p-1.5">
            {PATHWAY_ROWS.map(({ icon: Icon, title, target }, i) => (
              <div
                key={title}
                className={`flex items-center gap-3 px-2.5 py-2.5 ${
                  i > 0 ? "border-t border-[#f2f5f5]" : ""
                }`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef7f4] text-[#0f766e]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[13px] font-medium text-[#172b35]">{title}</span>
                <span className="ml-auto flex items-center gap-1.5 text-[12px] text-[#8b9aa0]">
                  {target}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 text-[12px] text-[#8b9aa0]">
            <Siren className="h-3.5 w-3.5 text-[#8b9aa0]" />
            <span>Emergency & ward status connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
