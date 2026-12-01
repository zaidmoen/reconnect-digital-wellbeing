import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Menu, X, Globe2, Leaf, ShieldCheck } from "lucide-react";
import Lenis from "lenis";
import { motion, useReducedMotion } from "motion/react";
import { Brand } from "../ui";
import { useI18n } from "../../locales/i18n";
import { useAppStore } from "../../stores/useAppStore";

const links = [
  ["/", "home"],
  ["/study-together", "study"],
  ["/language-hub", "language"],
  ["/learning-hub", "learning"],
  ["/focus-room", "focus"],
  ["/challenge", "challenge"],
  ["/about", "about"],
];
export default function Shell() {
  const reducedMotion = useReducedMotion();
  const { t, b, ar } = useI18n();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    const main = document.getElementById("main");
    if (main && window.history.state?.idx > 0)
      main.focus({ preventScroll: true });
  }, [pathname]);
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      pathname === "/focus-room"
    )
      return;
    const lenis = new Lenis({ autoRaf: true, duration: 0.8, anchors: true });
    return () => lenis.destroy();
  }, [pathname]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <div
      className={
        pathname === "/focus-room" ? "app-shell focus-shell" : "app-shell"
      }
    >
      <a className="skip-link" href="#main">
        {b("Skip to content", "انتقل للمحتوى")}
      </a>
      <header className="site-header">
        <div className="nav-wrap">
          <Brand />
          <nav
            className={`main-nav ${open ? "is-open" : ""}`}
            aria-label={b("Main navigation", "التنقل الرئيسي")}
          >
            {links.map(([to, key]) => (
              <NavLink
                key={key}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
              >
                {t(key)}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="language-button"
              onClick={() => setLanguage(ar ? "en" : "ar")}
              aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Globe2 size={16} />
              <span>{ar ? "EN" : "عربي"}</span>
            </button>
            <button
              ref={toggle}
              className="icon-button menu-toggle"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={b(
                open ? "Close menu" : "Open menu",
                open ? "إغلاق القائمة" : "فتح القائمة",
              )}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <motion.main
        id="main"
        tabIndex={-1}
        key={pathname}
        initial={reducedMotion ? false : { opacity: 0.98, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <Outlet />
      </motion.main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <Brand />
              <p>
                {b(
                  "A calmer corner of the internet.\nA little more room for life.",
                  "مساحة أهدأ على الإنترنت.\nومتسع أكبر للحياة.",
                )}
              </p>
            </div>
            <div>
              <h3>{b("Find your intention", "اختر خطوتك")}</h3>
              <Link to="/study-together">{t("study")}</Link>
              <Link to="/language-hub">{t("language")}</Link>
              <Link to="/learning-hub">{t("learning")}</Link>
            </div>
            <div>
              <h3>{b("Make room for you", "خصص وقتًا لنفسك")}</h3>
              <Link to="/focus-room">{t("focus")}</Link>
              <Link to="/digital-balance">{t("balance")}</Link>
              <Link to="/offline-life">{t("offline")}</Link>
            </div>
            <div className="footer-note">
              <Leaf size={26} />
              <p>{t("mission")}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} RECONNECT</span>
            <span>
              <ShieldCheck size={15} />
              {b(
                "No accounts. No tracking. Just you.",
                "دون حسابات أو تتبع. مساحة لك.",
              )}
            </span>
            <Link to="/about">{t("about")}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
