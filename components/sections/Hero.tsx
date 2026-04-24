"use client";

import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";

export function Hero() {
  const { getShuffledByTag } = useStore();
  const [heroPost, setHeroPost] = useState<any>(null);

  useEffect(() => {
    const fetchHero = () => {
      const posts = getShuffledByTag("Hero", 1);
      if (posts.length > 0) setHeroPost(posts[0]);
    };
    fetchHero();
  }, [getShuffledByTag]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--color-saki-dark)] glow-red border-b border-white/5">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-24 text-[var(--color-saki-cream)]">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <span className="admin-tag self-start">
            Tag: Hero
          </span>
          <h1 className="text-6xl md:text-8xl font-light leading-[1.1]">
            {heroPost?.title || "Inspired by Tradition"}
          </h1>
          <p className="text-sm leading-relaxed text-white/60 max-w-xs mb-2">
            Experience coffee reimagined. We bridge the gap between ancient rituals and modern aesthetics, bringing you extraordinary flavors from the worlds finest origins.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <button className="bg-[var(--color-saki-accent)] text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[var(--color-saki-accent-hover)] transition-colors">
              Explore Collection
            </button>
          </div>
        </motion.div>

        <div className="relative h-[600px] w-full flex justify-center lg:justify-end">
          <AnimatePresence mode="wait">
            {heroPost && (
              <motion.div
                key={heroPost.id}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-[500px] h-full"
              >
                <div className="absolute inset-0 rounded-t-[200px] rounded-b-[40px] overflow-hidden border border-white/10 relative z-10">
                  <Image 
                    src={heroPost.image_url} 
                    alt={heroPost.title} 
                    fill 
                    className="object-cover" 
                    referrerPolicy="no-referrer"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
