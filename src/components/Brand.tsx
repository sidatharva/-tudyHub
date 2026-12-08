/** $tudyHub brand: animated logo, wordmark and launch splash screen. */
import { useEffect, useState } from "react";

/** Logo: a hand-drawn "$" (the S of $tudy) over a gradient tile, with a spark. */
export function Logo({ size = 36, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg className={`logo ${animate ? "logo-draw" : ""}`} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect className="logo-tile" x="2" y="2" width="60" height="60" rx="17" fill="url(#logo-g)" />
      <path className="logo-ring" d="M10 46 A26 26 0 0 1 46 10" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2.5" strokeLinecap="round" />
      <path className="logo-s" d="M42 20.5c-3-4-9.5-5-14-3.4-4.4 1.6-6 6.2-3.3 9.2 3.2 3.6 11.2 3.4 14.6 7.2 3 3.4 1.2 8.6-3.4 10.2-5 1.8-11.6.4-14.6-3.8" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path className="logo-bar" d="M32 10v44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path className="logo-spark" d="M50 11l1.6 3.9 3.9 1.6-3.9 1.6L50 22l-1.6-3.9-3.9-1.6 3.9-1.6z" fill="#fde68a" />
    </svg>
  );
}

/** Wordmark: "$tudy" in ink + "Hub" in a gradient pill. */
export function Wordmark({ big = false }: { big?: boolean }) {
  return (
    <span className={`wordmark ${big ? "wordmark-big" : ""}`} aria-label="$tudyHub">
      <span className="wm-dollar">$</span>
      <span className="wm-tudy">tudy</span>
      <span className="wm-hub">Hub</span>
    </span>
  );
}

const SEEN_KEY = "studyhub-splash-seen";

/** Launch screen: logo draws itself, letters rise in, then the screen lifts away.
 *  Shown once per browser session; click or press any key to skip. */
export function Splash() {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState<"in" | "out" | "done">(() => (sessionStorage.getItem(SEEN_KEY) || reduced ? "done" : "in"));

  useEffect(() => {
    if (phase !== "in") return;
    sessionStorage.setItem(SEEN_KEY, "1");
    const t1 = setTimeout(() => setPhase("out"), 2300);
    const skip = () => setPhase("out");
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(t1);
      window.removeEventListener("keydown", skip);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "out") return;
    const t = setTimeout(() => setPhase("done"), 700);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;
  const letters = ["$", "t", "u", "d", "y", "H", "u", "b"];
  return (
    <div className={`splash ${phase === "out" ? "splash-out" : ""}`} onClick={() => setPhase("out")} role="presentation">
      <div className="splash-glow" />
      <div className="splash-inner">
        <Logo size={104} animate />
        <h1 className="splash-word" aria-label="$tudyHub">
          {letters.map((l, i) => (
            <span key={i} className={i === 0 ? "wm-dollar" : i >= 5 ? "splash-hub" : ""} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>
              {l}
            </span>
          ))}
        </h1>
        <p className="splash-tag">Learn it. Draw it. Ace it.</p>
        <div className="splash-bar">
          <i />
        </div>
      </div>
    </div>
  );
}

/** Site owner details shown in the footer. Edit here. Leave email empty to hide it. */
export const OWNER = {
  instagramHandle: "sid_atharva",
  instagramUrl: "https://www.instagram.com/sid_atharva",
  email: "",
};

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-brand">
        <Logo size={20} /> <Wordmark />
      </span>
      <span className="footer-links">
        <a href={OWNER.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram @{OWNER.instagramHandle}
        </a>
        {OWNER.email && <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>}
      </span>
    </footer>
  );
}
