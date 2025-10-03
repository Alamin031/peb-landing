"use client";
import { PropsWithChildren, useEffect, useRef } from "react";

export default function ScrollReveal({ children, delay = 0 }: PropsWithChildren<{ delay?: number }>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: 0, transform: "translateY(12px)", transition: `all .6s cubic-bezier(.2,.7,.1,1) ${delay}ms` }}>{children}</div>;
}
