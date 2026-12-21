"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Logo from "@/app/_components/ui/Logo";
import SectionLink from "@/app/_components/ui/SectionLink";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#techstack" },
];

const drawerVariants = {
  closed: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
    transition: {
      duration: 0.28,
      ease: [0.32, 0.72, 0, 1],
      when: "afterChildren",
    },
  },
  open: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.055,
      delayChildren: 0.06,
    },
  },
};

const itemVariants = {
  closed: {
    opacity: 0,
    y: -12,
    filter: "blur(4px)",
    transition: { duration: 0.18, ease: "easeIn" },
  },
  open: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 420, damping: 30 },
  },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 border-b-2 border-neutral-900 bg-neutral-50/90 backdrop-blur-sm">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          <Logo />

          <div className="hidden items-center gap-2.5 lg:flex">
            {navLinks.map((item) => (
              <SectionLink key={item.href} href={item.href}>
                {item.label}
              </SectionLink>
            ))}
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((prev) => !prev)}
            className="relative flex h-10 w-10 items-center justify-center border-2 border-neutral-900 bg-neutral-50 text-neutral-900 shadow-[2px_2px_0px_0px_#171717] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <span className="flex w-5 flex-col items-center justify-center gap-[4px]">
              <motion.span
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="block h-[2px] w-5 origin-center bg-current"
              />
              <motion.span
                animate={
                  open ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.16 }}
                className="block h-[2px] w-5 bg-current"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="block h-[2px] w-5 origin-center bg-current"
              />
            </span>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                key="nav-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setOpen(false)}
                className="fixed inset-x-0 top-[66px] z-30 h-[calc(100vh-66px)] bg-neutral-950/45 backdrop-blur-[2px] lg:hidden"
                aria-hidden="true"
              />

              <motion.div
                key="mobile-nav-drawer"
                id="mobile-nav-drawer"
                variants={drawerVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed inset-x-0 top-[66px] z-40 border-b-2 border-neutral-900 bg-neutral-50 shadow-[0_8px_0px_0px_#171717] lg:hidden"
              >
                <ul className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 sm:px-6">
                  {navLinks.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      variants={itemVariants}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between"
                    >
                      <SectionLink
                        href={item.href}
                        className="w-full justify-between"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs opacity-60">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                      </SectionLink>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
