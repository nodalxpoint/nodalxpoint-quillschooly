"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/data/site";
import { Logo } from "@/components/svg/Illustrations";
import Icon from "@/components/ui/Icon";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="QuillSchool home">
      <Logo size={40} />
      <span className="brand__txt"><b>QuillSchool</b><small>School ERP</small></span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const ref = useRef(null);
  const mouse = useRef(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Close menus on route change, outside click and Escape.
  useEffect(() => { setOpen(false); setDd(null); }, [path]);
  useEffect(() => {
    const click = (e) => { if (ref.current && !ref.current.contains(e.target)) setDd(null); };
    const key = (e) => { if (e.key === "Escape") { setDd(null); setOpen(false); } };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); };
  }, []);

  const isActive = (href) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  return (
    <header ref={ref} className={"nav" + (scrolled ? " nav--solid" : "")}>
      <div className="container nav__row">
        <Brand />
        <nav id="main-nav" className={"nav__links" + (open ? " is-open" : "")} aria-label="Main">
          {NAV.map((n) => n.children ? (
            <div key={n.label} className={"dd" + (dd === n.label ? " is-open" : "")}
              onMouseEnter={() => window.matchMedia("(min-width: 961px)").matches && setDd(n.label)}
              onMouseLeave={() => window.matchMedia("(min-width: 961px)").matches && setDd(null)}>
              <button type="button" className={"dd__btn" + (n.children.some((c) => isActive(c.href)) || (n.href && isActive(n.href)) ? " is-active" : "")}
                aria-expanded={dd === n.label} aria-controls={"dd-" + n.label}
                onPointerDown={(e) => { mouse.current = e.pointerType === "mouse"; }}
                onClick={() => {
                  // Desktop mouse: hover already opened it, so a click keeps it open. Keyboard and touch: toggle.
                  const hoverOpen = mouse.current && window.matchMedia("(min-width: 961px)").matches;
                  mouse.current = false;
                  setDd(hoverOpen ? n.label : dd === n.label ? null : n.label);
                }}>
                {n.label} <Icon name="chevron" size={16} />
              </button>
              <div id={"dd-" + n.label} className={"dd__menu" + (n.children.length > 4 ? " dd__menu--wide" : "")}>
                {n.children.map((c) => (
                  <Link key={c.href} href={c.href} className={isActive(c.href) ? "is-active" : ""}><b>{c.label}</b>{c.note && <small>{c.note}</small>}</Link>
                ))}
                {n.href && <Link href={n.href} className="dd__all"><b>View all {n.label.toLowerCase()} →</b></Link>}
              </div>
            </div>
          ) : (
            <Link key={n.label} href={n.href} className={isActive(n.href) ? "is-active" : ""} aria-current={isActive(n.href) ? "page" : undefined}>{n.label}</Link>
          ))}
          <div className="nav__m">
            <Link href="/contact" className="btn btn--solid">Book a Demo</Link>
            <a href={SITE.loginUrl} className="btn btn--line">School ERP Login</a>
          </div>
        </nav>
        <div className="nav__cta">
          <a href={SITE.loginUrl} className="nav__login">Login</a>
          <Link href="/contact" className="btn btn--solid">Book a Demo</Link>
        </div>
        <button type="button" className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
