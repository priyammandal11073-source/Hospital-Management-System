import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils.js";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered entrance for a single block.
 * Content renders in its natural state first; GSAP only animates when the
 * visitor has not requested reduced motion, and the context is reverted on
 * unmount so StrictMode/remounts never leave elements hidden.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  y = 24,
  delay = 0,
  start = "top 88%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration: 0.7,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [y, delay, start]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Staggered entrance for the direct children of a container
 * (card grids, rails, lists).
 */
export function RevealGroup({
  as: Tag = "div",
  children,
  className = "",
  y = 20,
  stagger = 0.08,
  start = "top 85%",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !el.children.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el.children, {
        y,
        opacity: 0,
        duration: 0.6,
        stagger,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [y, stagger, start]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export default Reveal;
