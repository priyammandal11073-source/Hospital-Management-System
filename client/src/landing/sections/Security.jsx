import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, RevealGroup } from "../components/Reveal.jsx";
import { SECURITY_POINTS } from "../data.js";

const SPANS = ["md:col-span-2", "", "", "", ""];

/**
 * Security & data management. Every statement maps to a control that exists
 * in this codebase — no certification or compliance claims.
 */
export default function Security() {
  return (
    <section id="security" className="scroll-mt-24 bg-[#0d302e] py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              tone="dark"
              eyebrow="Security & data management"
              title="Hospital data deserves hospital-grade care."
              lede="Nivora Care restricts who can see what at every layer of the application. The controls below are implemented in the product — not aspirational."
            />
            <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4">
              <p className="text-[13.5px] leading-relaxed text-white/70">
                <span className="font-semibold text-white">Plainly stated:</span> these are the
                access and authentication controls present in this codebase. This page makes no
                claim of regulatory certification, accreditation or compliance status.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <RevealGroup className="grid gap-4 md:grid-cols-2" stagger={0.07}>
              {SECURITY_POINTS.map(({ icon: Icon, title, body }, index) => (
                <article
                  key={title}
                  className={`${SPANS[index]} rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-150 hover:border-white/20`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7fe0c6]/15 text-[#7fe0c6]">
                    <Icon className="h-[19px] w-[19px]" />
                  </span>
                  <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.01em] text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-white/70">{body}</p>
                </article>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
