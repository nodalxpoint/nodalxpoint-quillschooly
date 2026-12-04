"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Progressive enhancement: content is fully visible without JS.
// With JS and motion allowed, [data-reveal] fades up and [data-count] counts up.
export default function ScrollFx() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.75, ease: "power3.out", delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count), o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 95%", once: true } });
      });
      gsap.utils.toArray(".bars").forEach((b) =>
        gsap.from(b.children, { scaleY: 0, stagger: 0.06, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 95%", once: true } }));
      if (document.querySelector(".hero__copy")) {
        gsap.from(".hero__copy > *", { y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.7, ease: "power3.out" });
        gsap.from(".hmock .laptop", { y: 30, autoAlpha: 0, duration: 0.9, delay: 0.2, ease: "power3.out" });
        gsap.from(".hmock .phone", { x: 40, autoAlpha: 0, duration: 0.9, delay: 0.5, ease: "power3.out" });
        gsap.from(".hmock .float-tag", { y: 20, autoAlpha: 0, duration: 0.7, delay: 0.8, ease: "power3.out" });
      }
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [path]);
  return null;
}
