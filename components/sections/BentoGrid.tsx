"use client";

import { useStore, Post } from "@/lib/store";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";

export function BentoGrid() {
  const { getShuffledByTag } = useStore();
  const [bentoPosts, setBentoPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchBento = () => {
      const posts = getShuffledByTag("BentoGrid", 3);
      setBentoPosts(posts);
    };
    fetchBento();
  }, [getShuffledByTag]);

  return (
    <section className="bg-[var(--color-saki-cream)] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Top Card (Full Width on Mobile/Tablet, 2/3 on Desktop) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 bg-[var(--color-saki-dark)] rounded-[24px] p-6 flex flex-col justify-between overflow-hidden relative group"
          >
            {/* Background texture/glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-[var(--color-saki-glow)] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            
            <div className="relative z-10">
              <span className="admin-tag">Tag: BentoGrid</span>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-saki-cream)] mt-4 leading-tight">
                Our Complaint Free <br />Philosophy
              </h3>
            </div>
            
            <div className="relative z-10 flex justify-between items-end">
              <p className="text-white/40 max-w-sm text-xs font-light leading-relaxed">
                Meticulous attention to every detail ensures a seamless morning ritual.
              </p>
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[var(--color-saki-cream)] hover:bg-white/10 transition-colors">
                <ArrowRight className="w-4 h-4 -rotate-45" />
              </button>
            </div>
          </motion.div>

          {/* Top Right Card (Image) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-1 row-span-2 rounded-[24px] overflow-hidden relative"
          >
            {bentoPosts[0] && (
              <>
                <Image 
                  src={bentoPosts[0].image_url} 
                  alt={bentoPosts[0].title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-8 left-8 right-8 text-[var(--color-saki-cream)]">
                   <h4 className="text-2xl font-light tracking-tight">{bentoPosts[0].title}</h4>
                </div>
              </>
            )}
          </motion.div>

          {/* Bottom Left Card (Orange) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-1 bg-[var(--color-saki-accent)] rounded-[24px] p-6 text-[var(--color-saki-cream)] flex flex-col justify-between"
          >
            <div>
              <span className="admin-tag" style={{ background: "rgba(0,0,0,0.1)", color: "#fff" }}>Tag: BentoGrid</span>
              <h3 className="text-2xl font-bold mt-4 leading-tight">Reimagined<br/>Tradition</h3>
            </div>
            <div className="text-sm italic opacity-80 mb-2">"The best brew is the one shared with others."</div>
          </motion.div>

          {/* Bottom Right Card (Dark with Avatars) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-1 bg-[#181818] rounded-[24px] p-6 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="relative z-10">
              <span className="admin-tag">Tag: BentoGrid</span>
              <h3 className="text-xl font-bold leading-tight mt-4 text-[var(--color-saki-cream)]">Your Voice,<br/>Our Impact</h3>
            </div>

            {/* Floating Avatars */}
            <div className="relative h-14 mt-4 z-10 flex items-center">
               <div className="flex -space-x-3">
                 {bentoPosts.slice(1).map((post, i) => (
                    <motion.div
                      key={`float-${post.id}`}
                      animate={{ y: [0, -2, 0] }}
                      transition={{ repeat: Infinity, duration: 4, delay: i * 1.5, ease: "easeInOut" }}
                      className="relative w-10 h-10 rounded-full border-2 border-[#181818] overflow-hidden"
                    >
                      <Image src={post.image_url} alt="User" fill className="object-cover" referrerPolicy="no-referrer" />
                    </motion.div>
                 ))}
               </div>
               <span className="text-[10px] text-white/40 font-bold ml-2">+12.4k joined</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
