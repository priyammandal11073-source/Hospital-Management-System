import { Link } from "react-router-dom";
import { LifeBuoy, LogIn, UserPlus } from "lucide-react";
import HospitalLogo from "../../components/HospitalLogo.jsx";
import { FEATURES } from "../data.js";
import { scrollToId } from "../utils.js";

const SECTION_LINKS = [
  { label: "Home", id: "home" },
  { label: "Platform overview", id: "about" },
  { label: "Features", id: "features" },
  { label: "Departments", id: "departments" },
  { label: "Roles", id: "roles" },
  { label: "Workflow", id: "workflow" },
  { label: "Security", id: "security" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-24 bg-[#172b35] text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <HospitalLogo to="/" isDark />
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.7] text-white/65">
              Nivora Care is a hospital management platform that connects patient management,
              clinical work, diagnostics, pharmacy, emergency care and hospital administration in
              one system.
            </p>
          </div>

          {/* Navigation */}
          <nav className="md:col-span-2" aria-label="Footer navigation">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/50">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-[14px] text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Platform features */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/50">
              Platform features
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FEATURES.map((feature) => (
                <li key={feature.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId("features")}
                    className="text-left text-[14px] text-white/70 transition-colors hover:text-white"
                  >
                    {feature.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Access & contact */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/50">
              Access & contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <LogIn className="h-4 w-4" />
                  Staff sign in
                </Link>
              </li>
              <li>
                <Link
                  to="/patient/login"
                  className="inline-flex items-center gap-2 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <UserPlus className="h-4 w-4" />
                  Patient portal
                </Link>
              </li>
              <li>
                <Link
                  to="/patient/help-support"
                  className="inline-flex items-center gap-2 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <LifeBuoy className="h-4 w-4" />
                  Hospital helpdesk
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-[13px] leading-relaxed text-white/55">
              Nivora Care Hospital Healthcare Systems. Direct contact details are shared with
              your implementation team during onboarding.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/55">
            © {year} Nivora Care Hospital. All rights reserved.
          </p>
          <p className="text-[13px] text-white/55">A hospital management platform for connected care operations.</p>
        </div>
      </div>
    </footer>
  );
}
