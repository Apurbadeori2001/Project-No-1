"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingCart, Lock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-saki-dark)] border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 h-16">
        {/* Left: Logo */}
        <Link href="/" className="text-xl font-bold tracking-tighter text-white hover:text-[var(--color-saki-cream)] transition-colors">
          SAKI<span className="text-[var(--color-saki-accent)]">.</span>
        </Link>

        {/* Middle: Pill Nav with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="pill-nav px-6 py-2 flex items-center gap-2 transition-colors hover:bg-white/10"
          >
            <span className="text-sm font-medium text-white">Menu</span>
            {isOpen ? <X className="w-4 h-4 text-white opacity-60" /> : <Menu className="w-4 h-4 text-white opacity-60" />}
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-14 left-1/2 -translate-x-1/2 w-48 bg-[var(--color-saki-dark)] border border-white/10 rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="flex flex-col py-2">
                  <NavLink href="/" label="Home" onClick={() => setIsOpen(false)} />
                  <NavLink href="#products" label="Products" onClick={() => setIsOpen(false)} />
                  <NavLink href="#meet-saki" label="Meet Saki" onClick={() => setIsOpen(false)} />
                  <NavLink href="#admin" label="Dashboard" onClick={() => setIsOpen(false)} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer">
            <Lock className="w-5 h-5 text-white" />
          </button>
          <button className="p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer">
            <ShoppingCart className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-4 py-3 text-sm text-[var(--color-saki-cream)] hover:bg-white/10 hover:text-white transition-colors"
    >
      {label}
    </Link>
  );
}
