/**
 * Consistent section header: small teal eyebrow rule + balanced heading
 * + optional supporting lede.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "light",
  className = "",
}) {
  const centered = align === "center";
  const isDark = tone === "dark";

  return (
    <div className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 text-[13px] font-semibold ${
            centered ? "justify-center" : ""
          } ${isDark ? "text-[#7fe0c6]" : "text-[#0f766e]"}`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-6 ${isDark ? "bg-[#7fe0c6]/70" : "bg-[#0f766e]/50"}`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`mt-4 text-[1.75rem] font-semibold leading-[1.14] tracking-[-0.025em] sm:text-4xl ${
          isDark ? "text-white" : "text-[#172b35]"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 text-[16.5px] leading-[1.7] ${
            isDark ? "text-white/70" : "text-[#52656e]"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
