import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { ROLES } from "../data.js";

/**
 * Role-based access: pick a role to see the portal it opens.
 * Role names and taglines mirror the live sign-in page.
 */
export default function Roles() {
  const [activeId, setActiveId] = useState(ROLES[0].id);
  const reduceMotion = useReducedMotion();
  const active = ROLES.find((role) => role.id === activeId) ?? ROLES[0];
  const ActiveIcon = active.icon;

  const duration = reduceMotion ? 0 : 0.2;

  return (
    <section id="roles" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Role-based access"
            title="Every team sees exactly its own workspace."
            lede="Nivora Care is organised around hospital roles. Select a role to see what it opens — the same names, permissions and portals that exist in the application."
            className="max-w-3xl"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Role selector */}
          <Reveal className="lg:col-span-5">
            <div role="tablist" aria-label="Hospital roles" className="space-y-1.5">
              {ROLES.map((role) => {
                const Icon = role.icon;
                const isActive = role.id === activeId;
                return (
                  <motion.button
                    key={role.id}
                    type="button"
                    role="tab"
                    id={`role-tab-${role.id}`}
                    aria-selected={isActive}
                    aria-controls="role-panel"
                    onClick={() => setActiveId(role.id)}
                    whileHover={reduceMotion ? undefined : { x: 3 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className={`flex w-full items-center gap-3.5 rounded-xl px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e] ${
                      isActive
                        ? "bg-[#0f766e] text-white shadow-[0_12px_28px_-16px_rgba(15,118,110,0.8)]"
                        : "bg-white text-[#172b35] hover:bg-[#f0f4f3]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isActive ? "bg-white/15 text-white" : "bg-[#eef4f3] text-[#0f766e]"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold leading-tight">
                        {role.name}
                      </span>
                      <span
                        className={`block truncate text-[13px] leading-tight ${
                          isActive ? "text-white/75" : "text-[#52656e]"
                        }`}
                      >
                        {role.tagline}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </Reveal>

          {/* Role detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id="role-panel"
                role="tabpanel"
                aria-labelledby={`role-tab-${active.id}`}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                transition={{ duration, ease: "easeOut" }}
                className="h-full rounded-2xl bg-white p-6 shadow-[0_1px_3px_0_rgba(15,23,42,0.04),0_4px_14px_-2px_rgba(15,23,42,0.05)] md:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0f766e] text-white">
                    <ActiveIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#172b35]">
                      {active.name}
                    </h3>
                    <p className="text-[14px] font-medium text-[#0f766e]">{active.tagline}</p>
                  </div>
                </div>

                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#52656e]">
                  {active.description}
                </p>

                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#8b9aa0]">
                  Works with
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {active.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg bg-[#f7f6f3] px-3.5 py-2.5 text-[14px] text-[#172b35]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#0f766e]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#eef1f1] pt-6">
                  <Link
                    to={active.loginPath}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0f766e] px-5 text-[14.5px] font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-[#115e59] active:translate-y-0"
                  >
                    Sign in as {active.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className="text-[13px] text-[#52656e]">
                    {active.id === "patient"
                      ? "Patients create their own account in the patient portal."
                      : "Staff accounts are provisioned by your hospital administrator."}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
