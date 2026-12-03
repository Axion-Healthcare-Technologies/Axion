import { useEffect, type ReactNode } from "react";
import { stagger, useAnimate, useInView, useReducedMotion } from "motion/react";

// Small island: eases every [data-reveal-item] inside it into place once, when scrolled into view.
// Animates only opacity + a short transform.
export default function Reveal({ children, className = "" }: { children?: ReactNode; className?: string }) {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || reduce) return;
    animate("[data-reveal-item]", { opacity: [0, 1], y: [14, 0] }, { duration: 0.7, ease: [0.2, 0.7, 0.1, 1], delay: stagger(0.06) });
  }, [inView, reduce]);

  return <div ref={scope} className={className}>{children}</div>;
}
