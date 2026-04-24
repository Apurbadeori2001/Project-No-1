import { ArrowRight, Instagram, Twitter, Facebook } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[var(--color-saki-dark)] pt-24 pb-12 border-t border-white/5 text-[var(--color-saki-cream)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <h2 className="text-4xl lg:text-6xl font-light mb-6 tracking-tighter">Stay Inspired.</h2>
            <p className="text-white/60 mb-8 max-w-sm">Join our newsletter to receive updates on new origins, seasonal blends, and exclusive events.</p>
            <div className="flex bg-white/5 rounded-full p-1 border border-white/10 max-w-md">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent px-6 py-3 w-full outline-none text-white placeholder-white/30"
              />
              <button className="bg-[var(--color-saki-accent)] hover:bg-[var(--color-saki-accent-hover)] text-white px-8 rounded-full transition-colors font-medium text-sm flex items-center justify-center">
                Subscribe
              </button>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="uppercase text-xs font-bold tracking-widest text-white/40 mb-2">Explore</h4>
            <FooterLink href="#shop">Shop Coffee</FooterLink>
            <FooterLink href="#about">Our Story</FooterLink>
            <FooterLink href="#locations">Cafes</FooterLink>
            <FooterLink href="#wholesale">Wholesale</FooterLink>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="uppercase text-xs font-bold tracking-widest text-white/40 mb-2">Connect</h4>
            <FooterLink href="#contact">Contact Us</FooterLink>
            <FooterLink href="#faq">FAQ</FooterLink>
            <div className="flex items-center gap-4 mt-4">
              <SocialIcon Icon={Instagram} />
              <SocialIcon Icon={Twitter} />
              <SocialIcon Icon={Facebook} />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/40 font-mono gap-4">
          <p>&copy; {new Date().getFullYear()} SAKI COFFEE INC.</p>
          <div className="flex items-center gap-6">
            <Link href="#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Decorative large logo glow */}
      <div className="absolute inset-x-0 -bottom-64 left-1/2 -translate-x-1/2 w-full max-w-[1000px] aspect-square rounded-full bg-[var(--color-saki-glow)] blur-[120px] opacity-30 pointer-events-none" />
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[#F7F5F0]/80 hover:text-white transition-colors flex items-center group">
      {children}
      <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
    </Link>
  );
}

function SocialIcon({ Icon }: { Icon: React.ElementType }) {
  return (
    <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 text-white transition-all">
      <Icon className="w-4 h-4" />
    </button>
  );
}
