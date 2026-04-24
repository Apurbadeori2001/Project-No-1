"use client";

import { useStore } from "@/lib/store";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";

export function SplitSection() {
  const { getShuffledByTag } = useStore();
  const [splitPost, setSplitPost] = useState<any>(null);

  useEffect(() => {
    const fetchSplit = () => {
      const posts = getShuffledByTag("SplitSection", 1);
      if (posts.length > 0) setSplitPost(posts[0]);
    };
    fetchSplit();
  }, [getShuffledByTag]);

  return (
    <section className="bg-[var(--color-saki-cream)] text-[var(--color-saki-dark)] py-20 px-10 border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[600px] w-[500px] mx-auto rounded-[40px] overflow-hidden shadow-2xl"
        >
          {splitPost && (
            <motion.div
              key={splitPost.id}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full relative"
            >
              <Image 
                src={splitPost.image_url} 
                alt={splitPost.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}
        </motion.div>

        {/* Right Side: Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-6 justify-center"
        >
          <div className="flex items-center gap-4">
            <span className="admin-tag" style={{ background: "rgba(0,0,0,0.05)", color: "#111" }}>
              Tag: SplitSection
            </span>
          </div>
          
          <h2 className="text-3xl font-bold mb-2 leading-tight">
            {splitPost?.title || "Redefining the\nCoffee Experience"}
          </h2>
          
          <p className="text-black/60 text-sm leading-relaxed">
            Our journey began in the mist-covered mountains, where every bean tells a story of patience and perfection. We treat coffee as an art form.
          </p>

          <p className="text-black/60 text-sm leading-relaxed">
            Our approach is simple: source ethically, roast meticulously, and brew with intention. We invite you to slow down and savor the complexity in every drop.
          </p>

          <div className="mt-4">
            <button className="border border-black px-6 py-2 rounded-full text-xs font-bold uppercase hover:bg-black hover:text-[var(--color-saki-cream)] transition-all">
              Learn More
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
