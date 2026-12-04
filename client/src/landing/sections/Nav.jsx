import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import HospitalLogo from "../../components/HospitalLogo.jsx";
import { NAV_LINKS } from "../data.js";
import { scrollToId } from "../utils.js";

/**
 * Sticky public navigation. Transparent over the hero, gains a blurred white
 * surface and soft shadow as soon as the page scrolls.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-200 ${
        scrolled
          ? "bg-[#f7f6f3]/85 shadow-[0_1px_0_rgba(23,43,53,0.06),0_10px_30px_-20px_rgba(23,43,53,0.35)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 md:h-[72px]">
        <HospitalLogo to="/" />

        {/* Desktop links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className="text-[14.5px] font-medium text-[#3f5158] transition-colors hover:text-[#0f766e] focus-visible:outline-none focus-visible:text-[#0f766e]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden h-9 items-center rounded-lg bg-[#0f766e] px-4 text-[14px] font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-px hover:bg-[#115e59] active:translate-y-0 sm:inline-flex"
          >
            Sign In
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#172b35] transition-colors hover:bg-white/70 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className="border-t border-[#e4e9e9] bg-[#f7f6f3]/95 px-5 pb-5 pt-3 backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="rounded-lg px-2 py-3 text-left text-[15px] font-medium text-[#3f5158] transition-colors hover:bg-white hover:text-[#0f766e]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex h-10 items-center justify-center rounded-lg bg-[#0f766e] text-[15px] font-semibold text-white transition-colors hover:bg-[#115e59]"
            >
              Sign In
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
