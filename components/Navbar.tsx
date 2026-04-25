"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // We add the class to the html element to toggle the CSS filter logic in globals.css
    if (isLight) {
        document.documentElement.classList.add("light-theme");
    } else {
        document.documentElement.classList.remove("light-theme");
    }
  }, [isLight]);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 px-4 pointer-events-none flex justify-center w-full">
      <div className="flex items-center gap-2 md:gap-3 overflow-x-auto no-scrollbar pointer-events-auto px-2 py-2 w-full max-w-5xl justify-start md:justify-center">
        
        {/* Left: Logo Pill */}
        <Link href="/" className="flex items-center justify-center bg-[var(--nav-backdrop)] backdrop-blur-xl border border-[var(--nav-border)] rounded-full px-6 py-3 shadow-[var(--nav-shadow)] text-xl font-bold tracking-tighter text-white hover:scale-105 transition-all duration-300 flex-shrink-0">
          APURBA<span className="text-[var(--color-saki-accent)]">.</span>
        </Link>

        {/* Separated Links Pills */}
        <NavLink href="#home" label="Home" />
        <NavLink href="#products" label="Products" />
        <NavLink href="#meet-saki" label="Meet Saki" />
        
        {/* Dashboard Pill */}
        <button 
          onClick={() => {
              window.dispatchEvent(new CustomEvent('open-admin-panel'));
          }} 
          className="flex items-center justify-center bg-[var(--nav-backdrop)] backdrop-blur-xl border border-[var(--nav-border)] rounded-full px-5 py-3 shadow-[var(--nav-shadow)] text-xs font-semibold text-white/80 hover:text-white hover:scale-105 hover:bg-white/10 transition-all duration-300 tracking-wide whitespace-nowrap flex-shrink-0"
        >
          Dashboard
        </button>

        {/* Right: Theme Actions Pill */}
        <button 
          onClick={() => setIsLight(!isLight)}
          className="flex items-center justify-center bg-[var(--nav-backdrop)] backdrop-blur-xl border border-[var(--nav-border)] rounded-full w-12 h-12 shadow-[var(--nav-shadow)] text-white/80 hover:text-white hover:scale-105 hover:bg-white/10 transition-all duration-300 flex-shrink-0 relative overflow-hidden"
          aria-label="Toggle Theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isLight ? (
              <motion.div
                key="moon"
                initial={{ opacity: 0, y: -20, rotate: -90 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 20, rotate: 90 }}
                transition={{ duration: 0.3 }}
                className="absolute"
              >
                <Moon className="w-[18px] h-[18px]" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ opacity: 0, y: -20, rotate: -90 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 20, rotate: 90 }}
                transition={{ duration: 0.3 }}
                className="absolute"
              >
                <Sun className="w-[18px] h-[18px]" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-center bg-[var(--nav-backdrop)] backdrop-blur-xl border border-[var(--nav-border)] rounded-full px-5 py-3 shadow-[var(--nav-shadow)] text-xs font-semibold text-white/80 hover:text-white hover:scale-105 hover:bg-white/10 transition-all duration-300 tracking-wide whitespace-nowrap flex-shrink-0"
    >
      {label}
    </Link>
  );
}
