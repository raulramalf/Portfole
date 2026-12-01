import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

function LangSwitch({ className = "" }) {
  const { lang, setLang, ui } = useLang();
  return (
    <div role="group" aria-label={ui.nav.language} className={`inline-flex items-center rounded-full border border-line p-0.5 mono text-xs ${className}`}>
      {["es", "en"].map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === "es" ? "Español" : "English"}
          className={`px-3 py-2 rounded-full uppercase transition-colors ${lang === l ? "bg-accent text-base" : "text-muted hover:text-ink"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { ui } = useLang();
  const links = ui.nav.links;
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-50 bg-base/80 backdrop-blur-md border-b border-line"
      >
        <div className="max-w-7xl mx-auto h-16 px-5 sm:px-6 flex items-center justify-between">
          <a href="#" aria-label={ui.nav.home} className="py-1.5 pr-4"><img src="/logo.svg" alt="" width={36} height={36} className="w-9 h-9" /></a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="u-link py-2.5 hover:text-ink transition-colors">{l.label}</a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <LangSwitch />
            <a href="#contacto" className="btn btn-primary !py-2.5">{ui.nav.contact}</a>
          </div>

          <div className="md:hidden flex items-center gap-1 -mr-3">
            <LangSwitch />
            <button onClick={() => setOpen(true)} className="p-3" aria-label={ui.nav.openMenu}><Menu size={24} /></button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] bg-base flex flex-col"
          >
            <div className="h-16 px-6 flex items-center justify-between">
              <img src="/logo.svg" alt="Raúl Ramírez Alfaro" width={36} height={36} className="w-9 h-9" />
              <button onClick={() => setOpen(false)} className="p-3 -mr-3" aria-label={ui.nav.closeMenu}><X size={24} /></button>
            </div>
            <nav className="flex-1 px-6 flex flex-col justify-center gap-2">
              {[...links, { label: ui.nav.contact, href: "#contacto" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                  className="mega text-[clamp(2.5rem,12vw,3.5rem)] py-2 hover:text-accent transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
