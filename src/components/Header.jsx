import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

const LINKS = [["#letter", "A letter"], ["#answers", "Your questions"], ["#story", "Our story"], ["#gallery", "Photos"], ["#soundtrack", "Our songs"], ["#wishes", "Birthday wishes"]];
const dateLabel = new Intl.DateTimeFormat("en", { month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${CONFIG.birthday}T12:00:00Z`));

export default function Header({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Back to the beginning"><span className="brand-mark">♡</span><span>for my love</span></a>
        <button ref={toggleRef} className="menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
        <nav id="site-nav" className={open ? "open" : undefined} aria-label="Main navigation" onClick={(e) => { if (e.target.closest("a")) setOpen(false); }}>
          {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button className="theme-toggle" type="button" aria-pressed={dark} aria-label={dark ? "Switch to light theme" : "Switch to evening theme"} onClick={onToggleTheme}>{dark ? "☀" : "☾"}</button>
        <span className="header-date">{dateLabel}</span>
      </header>
    </>
  );
}
